/* ============================================================
   app.js — 화면 렌더링과 상호작용 (대시보드·강의 목록·복습·
   용어장·설정·관리자 화면). 로그인/저장은 firebase.js,
   문구는 i18n.js, 목차는 curriculum.js, 본문은 assets/js/lessons/.
   ============================================================ */
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
var doneSet=store('btc-done')||{},wrongs=store('btc-wrong')||[],quizStat=store('btc-quiz')||{t:0,c:0};
var answerMap=store('btc-answers')||{};
var VIEW='dash';
function show(v,lec){
 if(v==='courses'){VIEW='dash';}
 else VIEW=v;
 if(lec)CUR_LEC=lec;
 ['dash','lec','rev','gloss','set','admin'].forEach(function(x){document.getElementById('view-'+x).classList.toggle('on',x===VIEW);});
 renderMenu();
 if(VIEW==='lec')renderLesson();
 if(VIEW==='admin')renderAdmin();
 window.scrollTo({top:0});
 if(v==='courses'){var el=document.getElementById('courses-anchor');if(el)el.scrollIntoView({behavior:'smooth'});}
}
function setLang(l){LANG=l;document.documentElement.lang=l;gateText();if(CUR_USER&&!AUTHORIZED)handleAuth(CUR_USER);else if(!fbAuth&&!AUTHORIZED)lockApp('err',l==='ko'?'로그인 서비스를 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.':'Could not load the sign-in service. Check your connection and refresh.');render();}
function totalLessons(){var n=0;PARTS.forEach(function(p){n+=p.lessons.length;});return n;}
function doneCount(){return Object.keys(doneSet).filter(function(k){return doneSet[k];}).length;}
function menuItems(){
 var items=T[LANG].menu.slice();
 if(IS_ADMIN)items.push(['admin','🛡',LANG==='ko'?'관리자':'Admin']);
 return items;
}
function renderMenu(){
 var items=menuItems();
 document.getElementById('menu').innerHTML=items.map(function(m){
  var active=(m[0]===VIEW)||(m[0]==='courses'&&VIEW==='lec');
  return '<button class="'+(active?'on':'')+'" onclick="show(\''+m[0]+'\')"><span class="ic">'+m[1]+'</span>'+m[2]+'</button>';}).join('');
 document.getElementById('tabbar').innerHTML=items.map(function(m){
  var active=(m[0]===VIEW)||(m[0]==='courses'&&VIEW==='lec');
  return '<button class="'+(active?'on':'')+'" onclick="show(\''+m[0]+'\')"><span class="ic">'+m[1]+'</span>'+m[2]+'</button>';}).join('');
}
function render(){
 var t=T[LANG];
 document.getElementById('brand').innerHTML=t.brand;
 document.getElementById('cheer-b').innerHTML=t.cheerB;document.getElementById('cheer-s').textContent=t.cheerS;
 document.getElementById('pop-h').textContent=t.popH;document.getElementById('my-h').textContent=t.myH;document.getElementById('my-sub').textContent=mySubText();
 document.getElementById('news-h').textContent=t.newsH;document.getElementById('news-p').textContent=newsText();
 if(CUR_USER&&AUTHORIZED){
  document.getElementById('prof-b').textContent=CUR_USER.displayName||t.profB;
  document.getElementById('prof-s').textContent=(CUR_USER.email||'')+(IS_ADMIN?(LANG==='ko'?' · 관리자':' · Admin'):'');
  document.getElementById('prof-av').innerHTML=CUR_USER.photoURL?'<img src="'+esc(CUR_USER.photoURL)+'" alt="">':'🙂';
 }else{
  document.getElementById('prof-b').textContent=t.profB;document.getElementById('prof-s').textContent=t.profS;
 }
 document.getElementById('admin-h').textContent=LANG==='ko'?'관리자 모드':'Admin mode';
 document.getElementById('learn-h').textContent=t.learnH;
 document.getElementById('rev-h').textContent=t.revH;document.getElementById('rev-sub').textContent=t.revSub;
 document.getElementById('gloss-h').textContent=t.glossH;document.getElementById('gloss-sub').textContent=glossSubText();
 document.getElementById('set-h').textContent=t.setH;
 document.getElementById('disclaimer').textContent=t.disclaimer;
 renderMenu();
 // popular cards: first 3 parts
 var startId=1,popHtml='';
 PARTS.slice(0,3).forEach(function(p,pi){
  var ids=p.lessons.map(function(_,i){return startId+i;});startId+=p.lessons.length;
  var d=ids.filter(function(id){return doneSet[id];}).length,pct=Math.round(d/ids.length*100);
  var openId=ids.filter(function(id){return LESSONS[id];})[0];
  var click=openId?'show(\'lec\','+openId+')':'show(\'courses\')';
  popHtml+='<button class="pop-card" onclick="'+click+'"><div class="thumb"><img src="'+p.img+'" alt=""></div>'
   +'<h3>'+p[LANG][0]+' · '+p[LANG][1]+'</h3><div class="bar"><i style="width:'+pct+'%"></i></div>'
   +'<div class="pop-meta"><span>'+t.completed+': <b>'+pct+'%</b></span><span>'+p.lessons.length+' '+t.lessons+'</span></div></button>';
 });
 document.getElementById('pop').innerHTML=popHtml;
 // course list
 var n=0,html='',colors=['#fde3c2','#d7ecd9','#fbd3d3','#dbe7fb','#e6ddf7','#fff3d1','#fde3c2'];
 PARTS.forEach(function(p,pi){
  html+='<div class="part-label">'+p[LANG][0]+'<span>'+p[LANG][1]+'</span></div>';
  p.lessons.forEach(function(L){n++;var id=n;
   html+='<div class="row'+(doneSet[id]?' done':'')+'"><div class="ic" style="background:'+colors[pi]+'">'+id+'</div>'
    +'<div class="body"><div class="title">'+L[LANG]+'</div><div class="meta">'+p[LANG][0]+' · '+p[LANG][1];
   if(L.rec)html+=' · '+t.recTag+': '+L.rec.map(function(r){return '<a href="'+RECS[r].url+'" target="_blank" rel="noopener">'+RECS[r].name+' ↗</a>';}).join(', ');
   html+='</div></div>';
   if(LESSONS[id])html+='<button class="view-btn" onclick="show(\'lec\','+id+')">'+t.view+'</button>';
   else html+='<button class="view-btn" disabled>'+t.soon+'</button>';
   html+='<label class="check"><input type="checkbox" '+(doneSet[id]?'checked':'')+' onchange="toggleDone('+id+',this.checked)">'+t.done+'</label></div>';
  });
 });
 document.getElementById('toc').innerHTML=html;
 // stats
 var acc=quizStat.t?Math.round(quizStat.c/quizStat.t*100)+'%':'—';
 var vals=[doneCount(),totalLessons(),acc,wrongs.filter(function(w){return w.lang===LANG;}).length];
 document.getElementById('stats').innerHTML=vals.map(function(v,i){return '<div class="stat"><span class="n">'+v+'</span><span class="l">'+t.stats[i]+'</span></div>';}).join('');
 // learn more
 document.getElementById('learn-list').innerHTML=Object.keys(RECS).map(function(k){var r=RECS[k];
  return '<a href="'+r.url+'" target="_blank" rel="noopener"><span class="thumb" style="background:'+r.c+'">'+r.name[0]+'</span><span><b>'+r.name+'</b><span>'+r.sub[LANG]+'</span></span></a>';}).join('');
 renderReview();renderGloss();renderSettings();
 if(VIEW==='lec')renderLesson();
 if(VIEW==='admin')renderAdmin();
}
function toggleDone(id,v){doneSet[id]=v;saveProgress();render();}
function renderReview(){
 var t=T[LANG],list=wrongs.filter(function(w){return w.lang===LANG;});
 document.getElementById('wrong-list').innerHTML=list.length?list.map(function(w){
  return '<div class="wrong-item"><b>'+w.q+'</b><div class="w">'+t.yourPick+': '+w.picked+'</div><div class="a">'+t.correctAns+': '+w.answer+'</div><div>'+w.exp+'</div></div>';}).join('')
  :'<div class="empty">'+t.wrongEmpty+'</div>';
}
function renderGloss(){
 document.getElementById('gloss').innerHTML=GLOSS.map(function(g){
  return '<div class="term"><b>'+g[LANG]+'</b><span>'+(LANG==='ko'?g.en:g.ko)+'</span><p>'+(LANG==='ko'?g.dko:g.den)+'</p></div>';}).join('');
}
function renderSettings(){
 var ko=LANG==='ko';
 document.getElementById('set-body').innerHTML=
  '<div class="set-row"><div><b>'+(ko?'언어':'Language')+'</b><div style="color:var(--muted);font-size:13px">'+(ko?'강의 전체가 한국어/영어로 바뀝니다.':'Switches the whole course between Korean and English.')+'</div></div>'
  +'<div class="lang" style="margin:0;min-width:170px"><button class="'+(!ko?'on':'')+'" onclick="setLang(\'en\')">English</button><button class="'+(ko?'on':'')+'" onclick="setLang(\'ko\')">한국어</button></div></div>'
  +'<div class="set-row"><div><b>'+(ko?'진도 초기화':'Reset progress')+'</b><div style="color:var(--muted);font-size:13px">'+(ko?'완료 체크를 모두 지웁니다.':'Clears all completion checks.')+'</div></div><button class="ghost-btn" onclick="resetProgress()">'+(ko?'초기화':'Reset')+'</button></div>'
  +'<div class="set-row"><div><b>'+(ko?'오답 노트 비우기':'Clear wrong answers')+'</b><div style="color:var(--muted);font-size:13px">'+(ko?'오답 노트와 퀴즈 기록을 지웁니다.':'Clears the notebook and quiz record.')+'</div></div><button class="ghost-btn" onclick="resetQuiz()">'+(ko?'비우기':'Clear')+'</button></div>'
  +'<div class="set-row"><div><b>'+(ko?'내 계정':'My account')+'</b><div style="color:var(--muted);font-size:13px;word-break:break-all">'+esc(CUR_USER?(CUR_USER.email||''):'')+(IS_ADMIN?(ko?' · 관리자':' · Admin'):'')+'<br>'+(ko?'진도와 퀴즈 점수는 계정에 저장돼서 다른 기기에서도 이어져요.':'Progress and quiz scores are saved to your account and follow you across devices.')+'</div></div><button class="ghost-btn" onclick="signOutUser()">'+(ko?'로그아웃':'Log out')+'</button></div>';
}
function resetProgress(){doneSet={};saveProgress();render();}
function resetQuiz(){wrongs=[];answerMap={};quizStat={t:0,c:0};saveProgress();render();}
function quizHtml(set){
 return QUIZZES[set][LANG].map(function(item,qi){
  return '<div class="quiz-q"><div class="qt">Q'+(qi+1)+'. '+item.q+'</div>'
   +item.opts.map(function(o,oi){return '<button class="opt" onclick="answer(\''+set+'\','+qi+','+oi+',this)">'+'ABCD'[oi]+'. '+o+'</button>';}).join('')
   +'<div class="feedback"></div></div>';}).join('');
}
function answer(set,qi,oi,btn){
 var item=QUIZZES[set][LANG][qi],box=btn.parentElement;
 box.querySelectorAll('.opt').forEach(function(b,i){b.disabled=true;if(i===item.a)b.classList.add('correct');});
 answerMap[set+'_'+qi]=(oi===item.a)?1:0;recomputeQuizStat();
 var fb=box.querySelector('.feedback');
 if(oi===item.a){fb.className='feedback show ok';fb.innerHTML='<b>'+(LANG==='ko'?'정답이에요. ':'Correct. ')+'</b>'+item.exp;}
 else{btn.classList.add('wrong');fb.className='feedback show no';fb.innerHTML='<b>'+(LANG==='ko'?'아쉬워요. ':'Not quite. ')+'</b>'+item.exp;
  wrongs=wrongs.filter(function(w){return !(w.lang===LANG&&w.q===item.q);});
  wrongs.push({lang:LANG,q:item.q,picked:item.opts[oi],answer:item.opts[item.a],exp:item.exp});}
 if(oi===item.a)wrongs=wrongs.filter(function(w){return !(w.lang===LANG&&w.q===item.q);});
 saveProgress();
 renderStatsOnly();
}
function renderStatsOnly(){var t=T[LANG];var acc=quizStat.t?Math.round(quizStat.c/quizStat.t*100)+'%':'—';
 var vals=[doneCount(),totalLessons(),acc,wrongs.filter(function(w){return w.lang===LANG;}).length];
 document.getElementById('stats').innerHTML=vals.map(function(v,i){return '<div class="stat"><span class="n">'+v+'</span><span class="l">'+t.stats[i]+'</span></div>';}).join('');}
function videoHtml(id,title,url,thumb){
 var ko=LANG==='ko';
 return '<div class="video"><button type="button" class="video-facade" data-id="'+id+'" data-title="'+esc(title)+'" onclick="playVideo(this)" aria-label="'+(ko?'영상 재생: ':'Play video: ')+esc(title)+'">'
 +'<img src="'+thumb+'" alt=""><span class="video-shade"></span><span class="play-btn" aria-hidden="true">▶</span>'
 +'<span class="video-cap"><b>'+esc(title)+'</b><small>'+(ko?'눌러서 재생 · YouTube':'Tap to play · YouTube')+'</small></span></button></div>'
 +'<a class="src-link" href="'+url+'" target="_blank" rel="noopener">'+(ko?'YouTube에서 보기':'Watch on YouTube')+' — '+esc(title)+' ↗</a>';
}
function playVideo(btn){
 var id=btn.getAttribute('data-id'),title=btn.getAttribute('data-title')||'YouTube video';
 var box=btn.parentElement;
 var f=document.createElement('iframe');
 f.src='https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0';
 f.title=title;
 f.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
 f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
 f.setAttribute('allowfullscreen','');
 box.innerHTML='';box.appendChild(f);
}
function recCard(keys){
 var ko=LANG==='ko';
 return '<div class="card"><h3>'+(ko?'영어 무료 강의로 이어 보기':'Keep going with free courses')+'</h3>'
 +keys.map(function(k){return '<p><a class="src-link" href="'+RECS[k].url+'" target="_blank" rel="noopener">'+RECS[k].name+' — '+RECS[k].sub[LANG]+' ↗</a><br>'+RECS[k].d[LANG]+'</p>';}).join('')+'</div>';
}
/* ---- 관리자 모드 ---- */
function lessonTitles(){
 var out=[];PARTS.forEach(function(p){p.lessons.forEach(function(L){out.push(L);});});return out;
}
function userDoneCount(u){return u.done?Object.keys(u.done).filter(function(k){return u.done[k];}).length:0;}
function userQuizFor(u,lecId){
 var sets=LESSONS[lecId]?LESSONS[lecId].quizSets:[];
 if(!sets.length||!u.quizBySet)return null;
 var t=0,c=0;sets.forEach(function(s){if(u.quizBySet[s]){t+=u.quizBySet[s].t;c+=u.quizBySet[s].c;}});
 return t?{t:t,c:c,pct:Math.round(c/t*100)}:null;
}
function fmtDate(iso){
 if(!iso)return '—';
 var d=new Date(iso);if(isNaN(d))return iso;
 return d.toLocaleString(LANG==='ko'?'ko-KR':'en-US',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
}
function renderAdmin(){
 var el=document.getElementById('admin-body');if(!el)return;
 var ko=LANG==='ko';
 if(!IS_ADMIN){el.innerHTML='<div class="empty">'+(ko?'관리자만 볼 수 있어요.':'Admins only.')+'</div>';return;}
 var titles=lessonTitles();
 var allowHtml=ADMIN_DATA.allow.length?ADMIN_DATA.allow.map(function(em){
  return '<div class="allow-item"><span class="em">'+esc(em)+'</span>'
   +(em===ADMIN_EMAIL?'<span class="pill">'+(ko?'관리자':'Admin')+'</span>'
     :'<button class="del-btn" onclick="removeAllow(\''+esc(em)+'\')">'+(ko?'삭제':'Remove')+'</button>')+'</div>';
 }).join(''):'<p class="sync-note">'+(ko?'아직 허용된 이메일이 없어요. 아래에서 수강자 이메일을 추가하세요. 관리자('+ADMIN_EMAIL+')는 목록에 없어도 항상 로그인할 수 있어요.':'No approved emails yet. Add learner emails below. The admin ('+ADMIN_EMAIL+') can always sign in.')+'</p>';
 var learnersHtml=ADMIN_DATA.users.length?ADMIN_DATA.users.map(function(u){
  return '<button class="learner-item" onclick="selectLearner(\''+esc(u.uid)+'\')"><span class="who"><b>'+esc(u.displayName||(ko?'이름 없음':'No name'))+'</b><span>'+esc(u.email||'')+' · '+(ko?'마지막 접속 ':'Last seen ')+fmtDate(u.lastSeenAt)+'</span></span>'
   +'<span class="pill">'+(ko?'완료 ':'Done ')+userDoneCount(u)+' / '+titles.length+'</span></button>';
 }).join(''):'<p class="sync-note">'+(ko?'아직 로그인한 수강자가 없어요. 허용된 이메일로 처음 로그인하면 여기에 나타나요.':'No learners have signed in yet. They appear here after their first sign-in.')+'</p>';
 var detailHtml='';
 var sel=ADMIN_DATA.users.filter(function(u){return u.uid===ADMIN_DATA.selUid;})[0];
 if(sel){
  detailHtml='<div class="card" id="learner-detail" style="margin-top:16px"><h3>'+esc(sel.displayName||'')+' · '+esc(sel.email||'')+'</h3>'
   +'<p class="sync-note">'+(ko?'마지막 접속 ':'Last seen ')+fmtDate(sel.lastSeenAt)+' · '+(ko?'완료 ':'Completed ')+userDoneCount(sel)+' / '+titles.length
   +(sel.quizStat&&sel.quizStat.t?' · '+(ko?'퀴즈 정답률 ':'Quiz accuracy ')+Math.round(sel.quizStat.c/sel.quizStat.t*100)+'% ('+sel.quizStat.c+'/'+sel.quizStat.t+')':'')+'</p>'
   +titles.map(function(L,i){
     var id=i+1,q=userQuizFor(sel,id),done=sel.done&&sel.done[id];
     return '<div class="detail-row"><span class="pill">'+id+(ko?'강':'')+'</span><span class="dt">'+esc(L[LANG])+'</span>'
      +'<span>'+(done?'✅ '+(ko?'완료':'Done'):'⬜ '+(ko?'미완료':'Not yet'))+'</span>'
      +'<span class="sync-note">'+(q?(ko?'퀴즈 ':'Quiz ')+q.c+'/'+q.t+' ('+q.pct+'%)':(LESSONS[id]?(ko?'퀴즈 기록 없음':'No quiz yet'):''))+'</span></div>';
    }).join('')+'</div>';
 }
 var statsHtml=titles.map(function(L,i){
  var id=i+1;
  var doneN=ADMIN_DATA.users.filter(function(u){return u.done&&u.done[id];}).length;
  var scores=ADMIN_DATA.users.map(function(u){return userQuizFor(u,id);}).filter(Boolean);
  var avg=scores.length?Math.round(scores.reduce(function(s,q){return s+q.pct;},0)/scores.length)+'%':'—';
  return '<div class="detail-row"><span class="pill">'+id+(ko?'강':'')+'</span><span class="dt">'+esc(L[LANG])+'</span>'
   +'<span>'+(ko?'완료 ':'Completed ')+doneN+(ko?'명':'')+'</span><span class="sync-note">'+(ko?'평균 점수 ':'Avg score ')+avg+'</span></div>';
 }).join('');
 el.innerHTML=
  (ADMIN_DATA.error?'<div class="card" style="background:#fbeae9"><b>'+esc(ADMIN_DATA.error)+'</b></div>':'')
  +(!ADMIN_DATA.loaded?'<div class="empty">'+(ko?'불러오는 중이에요…':'Loading…')+'</div>':'')
  +'<div class="admin-grid">'
  +'<div class="card"><h3>'+(ko?'허용 이메일 관리':'Approved emails')+'</h3>'
  +'<p class="sync-note">'+(ko?'여기에 있는 이메일의 구글 계정만 로그인해서 강의를 볼 수 있어요. 회원가입은 없어요.':'Only Google accounts with these emails can sign in and watch. There is no sign-up.')+'</p>'
  +allowHtml
  +'<div class="add-row" style="margin-top:14px"><input id="allow-email" type="email" inputmode="email" autocomplete="off" placeholder="learner@gmail.com" onkeydown="if(event.key===\'Enter\')addAllow()"><button class="view-btn" style="flex:none" onclick="addAllow()">'+(ko?'추가':'Add')+'</button></div></div>'
  +'<div class="card"><h3>'+(ko?'수강자 목록':'Learners')+' ('+ADMIN_DATA.users.length+')</h3>'
  +'<p class="sync-note">'+(ko?'이름을 누르면 강의별 수강 내역이 아래에 열려요.':'Tap a learner to see their per-lesson record below.')+'</p>'
  +learnersHtml
  +'<button class="ghost-btn" style="margin-top:12px" onclick="loadAdminData()">'+(ko?'새로고침':'Refresh')+'</button></div>'
  +'</div>'
  +detailHtml
  +'<div class="card"><h3>'+(ko?'전체 통계 — 강의별 완료 인원과 평균 점수':'Overall — completions and average score by lesson')+'</h3>'+statsHtml+'</div>'
  +'<div class="card"><h3>'+(ko?'Firebase 설정 안내 (처음 한 번만)':'Firebase setup (one time)')+'</h3>'
  +'<p>'+(ko?'1. Firebase 콘솔 → Authentication → Sign-in method에서 <b>Google</b> 로그인을 켜세요.<br>2. Authentication → Settings → 승인된 도메인에 이 사이트 주소(예: dasibit.github.io)를 추가하세요.<br>3. Firestore Database → 규칙 탭에 아래 규칙을 붙여넣고 게시하세요. 허용 목록은 관리자만 바꾸고, 허용된 수강자만 자기 기록을 쓸 수 있으며, 관리자는 전체를 읽을 수 있어요.<br>참고: 이 사이트는 정적 페이지라 강의 본문이 페이지 소스에 포함돼 있어요. 일반 방문자는 로그인 화면에서 막히지만, 소스를 직접 보는 사람까지 막으려면 서버에서 본문을 내려주는 구조가 필요해요.':'1. In Firebase console → Authentication → Sign-in method, enable <b>Google</b>.<br>2. Authentication → Settings → Authorized domains: add this site’s domain (e.g. dasibit.github.io).<br>3. Firestore Database → Rules: paste the rules below and publish. Only the admin edits the allowlist; only approved learners can write their own record; the admin reads everything.<br>Note: this is a static page, so lesson text ships in the page source. Ordinary visitors are stopped at the sign-in screen, but hiding content from someone who views source would require serving it from a server.')+'</p>'
  +'<pre class="rules">'+esc(FIRESTORE_RULES)+'</pre>'
  +'<button class="ghost-btn" onclick="copyRules(this)">'+(ko?'규칙 복사하기':'Copy rules')+'</button></div>';
}
function renderLesson(){
 var def=LESSONS[CUR_LEC];
 document.getElementById('lec-body').innerHTML=def?def.render():'';
}
gateText();
render();
if(fbAuth){fbAuth.onAuthStateChanged(handleAuth);}
else{lockApp('err',LANG==='ko'?'로그인 서비스를 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.':'Could not load the sign-in service. Check your connection and refresh.');}
