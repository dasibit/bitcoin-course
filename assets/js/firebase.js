/* ============================================================
   firebase.js — Firebase 연동: Google 로그인, 허용 목록(allowlist),
   진도·퀴즈 점수 저장/불러오기, 관리자 데이터(허용 이메일·수강자).
   화면 렌더링은 app.js, 강의 내용은 assets/js/lessons/에 있습니다.
   ============================================================ */
/* ---- Firebase: Google 로그인 + 허용 목록(allowlist) ---- */
var ADMIN_EMAIL='hanblues@gmail.com';
var firebaseConfig={apiKey:"AIzaSyD8yDmuicSHg_Bpo3548TqT8RdGJxBViUM",authDomain:"bitcoin-course-1.firebaseapp.com",projectId:"bitcoin-course-1",storageBucket:"bitcoin-course-1.firebasestorage.app",messagingSenderId:"1088037333412",appId:"1:1088037333412:web:0192036a89f0332bddb931"};
var fbAuth=null,fbDb=null,CUR_USER=null,IS_ADMIN=false,AUTHORIZED=false,SYNC_OK=false,saveTimer=null;
var ADMIN_DATA={allow:[],users:[],loaded:false,error:'',selUid:null};
try{
 if(window.firebase){firebase.initializeApp(firebaseConfig);fbAuth=firebase.auth();fbDb=firebase.firestore();}
}catch(e){console.warn('Firebase init failed',e);}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function gateText(){
 var ko=LANG==='ko';
 document.getElementById('gate-h').innerHTML=ko?'비트코인 크립토<br>기초 강의':'Bitcoin &amp; Crypto<br>Basics';
 document.getElementById('gate-p').textContent=ko?'초대받은 수강자만 볼 수 있는 강의예요. 회원가입은 따로 없어요. 허용된 이메일의 구글 계정으로 로그인해 주세요.':'This course is for invited learners only. There is no separate sign-up — just sign in with the Google account whose email was approved.';
 document.getElementById('google-btn-t').textContent=ko?'Google 계정으로 로그인':'Sign in with Google';
 document.getElementById('gate-note').textContent=ko?'로그인하면 진도와 퀴즈 점수가 저장돼서 다른 기기에서도 이어서 공부할 수 있어요.':'Your progress and quiz scores are saved, so you can continue on another device.';
 document.getElementById('gate-lang-ko').classList.toggle('on',ko);
 document.getElementById('gate-lang-en').classList.toggle('on',!ko);
 document.title=ko?'비트코인 크립토 기초 강의':'Bitcoin & Crypto Basics';
 var lo=ko?'로그아웃':'Log out';
 document.getElementById('top-logout').textContent=lo;
 document.getElementById('side-logout').textContent=lo;
}
function gateMsg(kind,html){
 var el=document.getElementById('gate-msg');
 if(!html){el.className='gate-msg';el.innerHTML='';return;}
 el.className='gate-msg show '+kind;el.innerHTML=html;
}
function googleLogin(){
 var ko=LANG==='ko';
 if(!fbAuth){gateMsg('err',ko?'로그인 서비스를 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.':'Could not load the sign-in service. Check your connection and refresh.');return;}
 var btn=document.getElementById('google-btn');btn.disabled=true;gateMsg('','');
 var provider=new firebase.auth.GoogleAuthProvider();
 provider.setCustomParameters({prompt:'select_account'});
 fbAuth.signInWithPopup(provider).catch(function(err){
  btn.disabled=false;
  if(err&&err.code==='auth/popup-closed-by-user')return;
  gateMsg('err',(ko?'로그인에 실패했어요. ':'Sign-in failed. ')+esc(err&&err.message?err.message:err)
   +'<br><span style="color:var(--muted)">'+(ko?'팝업이 막혔다면 브라우저에서 팝업을 허용해 주세요. 사이트 주소가 Firebase 승인 도메인에 등록돼 있어야 해요.':'Allow pop-ups if they were blocked. This site’s domain must be registered in Firebase authorized domains.')+'</span>');
 });
}
function signOutUser(){if(fbAuth)fbAuth.signOut();}
function quizBySet(){
 var out={};
 Object.keys(answerMap).forEach(function(k){
  var set=k.split('_')[0];if(!out[set])out[set]={t:0,c:0};
  out[set].t++;if(answerMap[k])out[set].c++;
 });
 return out;
}
function recomputeQuizStat(){
 var by=quizBySet();quizStat={t:0,c:0};
 Object.keys(by).forEach(function(s){quizStat.t+=by[s].t;quizStat.c+=by[s].c;});
 store('btc-quiz',quizStat);store('btc-answers',answerMap);
}
function saveProgress(){
 store('btc-done',doneSet);store('btc-wrong',wrongs);recomputeQuizStat();
 if(!AUTHORIZED||!CUR_USER||!fbDb)return;
 clearTimeout(saveTimer);
 saveTimer=setTimeout(function(){
  fbDb.collection('users').doc(CUR_USER.uid).set({
   email:(CUR_USER.email||'').toLowerCase(),displayName:CUR_USER.displayName||'',photoURL:CUR_USER.photoURL||'',
   done:doneSet,wrongs:wrongs,quizStat:quizStat,quizBySet:quizBySet(),answers:answerMap,
   lastSeenAt:new Date().toISOString(),updatedAt:new Date().toISOString()
  },{merge:true}).then(function(){SYNC_OK=true;}).catch(function(e){SYNC_OK=false;console.warn('save failed',e);});
 },400);
}
function unlockApp(){
 AUTHORIZED=true;
 document.getElementById('gate').classList.add('hide');
 document.getElementById('shell').classList.remove('locked');
 document.getElementById('tabbar').classList.remove('locked');
 document.getElementById('top-logout').classList.remove('hide');
 render();
 if(IS_ADMIN)loadAdminData();
}
function lockApp(msgKind,msgHtml){
 AUTHORIZED=false;IS_ADMIN=false;
 document.getElementById('gate').classList.remove('hide');
 document.getElementById('shell').classList.add('locked');
 document.getElementById('tabbar').classList.add('locked');
 document.getElementById('top-logout').classList.add('hide');
 document.getElementById('google-btn').disabled=false;
 gateText();gateMsg(msgKind||'',msgHtml||'');
}
function handleAuth(user){
 CUR_USER=user;
 var ko=LANG==='ko';
 if(!user){lockApp('','');return;}
 var email=(user.email||'').toLowerCase();
 IS_ADMIN=(email===ADMIN_EMAIL);
 document.getElementById('google-btn').disabled=true;
 gateMsg('warn',ko?'로그인 확인 중이에요…':'Checking your sign-in…');
 function denied(extra){
  lockApp('warn','<b>'+(ko?'아직 승인되지 않은 이메일이에요.':'This email is not approved yet.')+'</b><br>'
   +esc(email)+'<br>'+(ko?'관리자에게 승인을 요청하세요. 승인되면 같은 구글 계정으로 다시 로그인하면 강의가 열려요.':'Please ask the administrator for approval. Once approved, sign in again with the same Google account.')
   +(extra?'<br><span style="color:var(--muted)">'+extra+'</span>':'')
   +'<br><button class="ghost-btn" style="margin-top:10px" onclick="signOutUser()">'+(ko?'다른 계정으로 로그인':'Use a different account')+'</button>');
 }
 function proceed(){
  if(!fbDb){unlockApp();return;}
  var ref=fbDb.collection('users').doc(user.uid);
  ref.get().then(function(snap){
   if(snap.exists){
    var d=snap.data()||{};
    if(d.done)doneSet=d.done;
    if(d.wrongs)wrongs=d.wrongs;
    if(d.answers){answerMap=d.answers;recomputeQuizStat();}
    else if(d.quizStat)quizStat=d.quizStat;
   }
   SYNC_OK=true;unlockApp();saveProgress();
  }).catch(function(e){
   console.warn('load progress failed',e);SYNC_OK=false;unlockApp();
  });
 }
 if(IS_ADMIN){proceed();return;}
 if(!fbDb){denied(ko?'데이터베이스에 연결하지 못했어요.':'Could not connect to the database.');return;}
 fbDb.collection('allowlist').doc(email).get().then(function(snap){
  if(snap.exists)proceed();else denied('');
 }).catch(function(e){
  console.warn('allowlist check failed',e);
  denied(ko?'허용 목록을 확인하지 못했어요. 관리자에게 Firestore 보안 규칙 설정을 확인해 달라고 알려 주세요.':'Could not check the allowlist. Ask the administrator to verify the Firestore security rules.');
 });
}
function loadAdminData(){
 if(!IS_ADMIN||!fbDb)return;
 ADMIN_DATA.error='';
 Promise.all([
  fbDb.collection('allowlist').get(),
  fbDb.collection('users').get()
 ]).then(function(res){
  ADMIN_DATA.allow=res[0].docs.map(function(d){return d.id;}).sort();
  ADMIN_DATA.users=res[1].docs.map(function(d){var u=d.data()||{};u.uid=d.id;return u;})
   .sort(function(a,b){return String(b.lastSeenAt||'').localeCompare(String(a.lastSeenAt||''));});
  ADMIN_DATA.loaded=true;
  if(VIEW==='admin')renderAdmin();
 }).catch(function(e){
  console.warn('admin load failed',e);
  ADMIN_DATA.loaded=true;
  ADMIN_DATA.error=(LANG==='ko'?'데이터를 불러오지 못했어요. Firestore 보안 규칙이 아래 안내대로 설정됐는지 확인해 주세요. (':'Could not load data. Check the Firestore rules below. (')+(e&&e.code?e.code:e)+')';
  if(VIEW==='admin')renderAdmin();
 });
}
function addAllow(){
 var input=document.getElementById('allow-email');
 var email=(input.value||'').trim().toLowerCase();
 var ko=LANG==='ko';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){input.focus();input.style.borderColor='var(--bad)';return;}
 fbDb.collection('allowlist').doc(email).set({email:email,addedAt:new Date().toISOString(),addedBy:ADMIN_EMAIL})
  .then(function(){input.value='';loadAdminData();})
  .catch(function(e){ADMIN_DATA.error=(ko?'추가에 실패했어요. ':'Failed to add. ')+(e&&e.code?e.code:e);renderAdmin();});
}
function removeAllow(email){
 var ko=LANG==='ko';
 fbDb.collection('allowlist').doc(email).delete()
  .then(function(){loadAdminData();})
  .catch(function(e){ADMIN_DATA.error=(ko?'삭제에 실패했어요. ':'Failed to remove. ')+(e&&e.code?e.code:e);renderAdmin();});
}
function selectLearner(uid){ADMIN_DATA.selUid=uid;renderAdmin();
 var el=document.getElementById('learner-detail');if(el)el.scrollIntoView({behavior:'smooth'});}
var FIRESTORE_RULES=[
"rules_version = '2';",
"service cloud.firestore {",
"  match /databases/{database}/documents {",
"    function isAdmin() {",
"      return request.auth != null",
"        && request.auth.token.email == 'hanblues@gmail.com';",
"    }",
"    function isAllowed() {",
"      return isAdmin() || (request.auth != null",
"        && exists(/databases/$(database)/documents/allowlist/$(request.auth.token.email)));",
"    }",
"    // 허용 목록: 본인 이메일 문서만 확인 가능, 추가/삭제는 관리자만",
"    match /allowlist/{email} {",
"      allow get: if request.auth != null",
"        && (isAdmin() || request.auth.token.email == email);",
"      allow list, write: if isAdmin();",
"    }",
"    // 수강 기록: 허용된 본인만 쓰기, 본인/관리자만 읽기",
"    match /users/{uid} {",
"      allow read: if request.auth != null",
"        && (isAdmin() || request.auth.uid == uid);",
"      allow write: if request.auth != null",
"        && (isAdmin() || (request.auth.uid == uid && isAllowed()));",
"    }",
"  }",
"}"
].join('\n');
function copyRules(btn){
 var done=function(){btn.textContent=LANG==='ko'?'복사됐어요 ✓':'Copied ✓';};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(FIRESTORE_RULES).then(done).catch(done);
 else done();
}
