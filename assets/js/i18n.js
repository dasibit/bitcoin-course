/* ============================================================
   i18n.js — 언어 상태와 화면 문구 (한국어/영어)
   기본 언어는 영어(en)입니다. 오른쪽 상단에서 전환합니다.
   강의 본문 문구는 각 강의 파일(assets/js/lessons/) 안에 있습니다.
   ============================================================ */
var LANG='en',CUR_LEC=1;
var T={
ko:{brand:'비트코인 크립토<br>기초 강의',menu:[['dash','▦','대시보드'],['courses','🎓','내 강의'],['rev','↩','복습'],['gloss','📖','용어장'],['set','⚙','설정']],
 cheerB:'천천히, 그러나<br>끝까지 가요',cheerS:'하루 한 강이면 26일 뒤엔 코인이 보여요',
 popH:'추천 강의',myH:'내 강의',view:'강의 보기',soon:'준비 중',done:'완료',
 completed:'완료',lessons:'강',recTag:'영어 무료 강의',
 newsH:'이번 주 소식', profB:'수강자님',profS:'기초 과정 · 26강',
 stats:['완료한 강의','전체 강의','퀴즈 정답률','오답 노트'],learnH:'추천 무료 영어 강의',
 revH:'복습 — 오답 노트',revSub:'틀린 문제가 여기에 모여요. 다시 읽고 다음 강의로 가세요.',
 wrongEmpty:'아직 틀린 문제가 없어요. 1강 퀴즈부터 풀어 보세요 — 틀려도 괜찮아요, 여기가 복습 자리니까요.',
 glossH:'핵심 용어장', setH:'설정',yourPick:'내가 고른 답',correctAns:'정답',
 disclaimer:'이 강의는 교육 목적의 자료이며 투자 권유가 아닙니다. 가상자산은 가격 변동이 크고 원금 전부를 잃을 수도 있습니다. 투자 결정과 그 결과는 본인의 책임입니다. 세금·규제 내용은 바뀔 수 있으니 실제 거래 전 최신 기준을 확인하세요.'},
en:{brand:'Bitcoin & Crypto<br>Basics',menu:[['dash','▦','Dashboard'],['courses','🎓','My Courses'],['rev','↩','Review'],['gloss','📖','Glossary'],['set','⚙','Settings']],
 cheerB:'Slowly, but<br>all the way',cheerS:'One lesson a day — in 26 days, crypto makes sense',
 popH:'Recommended',myH:'My courses',view:'View Course',soon:'Coming soon',done:'Done',
 completed:'Completed',lessons:'lessons',recTag:'Free English course',
 newsH:'Weekly news', profB:'Learner',profS:'Basics course · 26 lessons',
 stats:['Lessons completed','Total lessons','Quiz accuracy','Wrong answers'],learnH:'Learn more — free in English',
 revH:'Review — Wrong-answer notebook',revSub:'Questions you miss collect here. Re-read them before moving on.',
 wrongEmpty:'No missed questions yet. Start with the Lesson 1 quiz — getting one wrong is fine; this is where review happens.',
 glossH:'Key glossary', setH:'Settings',yourPick:'Your answer',correctAns:'Correct answer',
 disclaimer:'This course is for education only and is not investment advice. Crypto assets are highly volatile and you can lose your entire principal. Investment decisions and their outcomes are your own responsibility. Tax and regulatory rules change — check the current rules before trading.'}
};

/* 공개된 강의에 따라 자동으로 바뀌는 문구들.
   새 강의 파일을 등록하면 아래 문구들이 알아서 갱신됩니다. */
function openRangeText(){
 var ids=openLessonIds();
 if(!ids.length)return '';
 if(ids.length===1)return String(ids[0]);
 var contiguous=ids.every(function(id,i){return id===i+1;});
 if(!contiguous)return ids.join('·');
 if(ids.length===2)return LANG==='ko'?'1·2':'1–2';
 return '1–'+ids[ids.length-1];
}
function mySubText(){
 var parts=PARTS.length,total=totalLessons(),range=openRangeText();
 if(LANG==='ko')return parts+'개 마당 · '+total+'강 · 지금 '+range+'강 공개';
 return parts+' parts · '+total+' lessons · Lessons '+range+' open';
}
function newsText(){
 var ids=openLessonIds(),range=openRangeText();
 var nextId=ids.length?Math.max.apply(null,ids)+1:1;
 var meta=lessonMetaById(nextId);
 if(LANG==='ko'){
  var opened=ids.length===2?'1강과 2강이 열렸어요.':range+'강이 열렸어요.';
  return meta?opened+' 다음은 '+nextId+'강 “'+meta.lesson.ko+'”가 준비 중이에요.':opened+' 모든 강의가 공개됐어요.';
 }
 var openedEn=ids.length===2?'Lessons 1 and 2 are open.':'Lessons '+range+' are open.';
 return meta?openedEn+' Next up: Lesson '+nextId+', “'+meta.lesson.en+'.”':openedEn+' The full course is open.';
}
function glossSubText(){
 var range=openRangeText();
 if(LANG==='ko')return '강의를 들을수록 용어가 쌓여요. 지금은 '+range+'강 용어예요.';
 return 'Terms accumulate as you learn. These are from Lessons '+range+'.';
}
