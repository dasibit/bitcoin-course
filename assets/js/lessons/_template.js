/* ============================================================
   새 강의 틀 — 이 파일을 복사해 lesson-NN.js로 이름을 바꾸고,
   아래 NN을 강의 번호로, 내용을 새 강의로 교체한 뒤
   index.html의 강의 목록에 <script> 한 줄을 등록하세요.
   이 파일 자체는 index.html에 등록하지 않습니다.
   ============================================================ */
registerLesson({
id:0, /* ← 강의 번호 (예: 3) */
quizSets:['lNNrev','lNN'], /* ← 복습 퀴즈 + 확인 퀴즈 세트 이름 */
quizzes:{
lNNrev:{ko:[
 {q:'[복습] 지난 강의 질문?',opts:['보기1','보기2','보기3','보기4'],a:0,exp:'해설'}],
en:[
 {q:'[Review] Question from last lesson?',opts:['Option 1','Option 2','Option 3','Option 4'],a:0,exp:'Explanation'}]},
lNN:{ko:[
 {q:'확인 질문?',opts:['보기1','보기2','보기3','보기4'],a:0,exp:'해설'}],
en:[
 {q:'Check-up question?',opts:['Option 1','Option 2','Option 3','Option 4'],a:0,exp:'Explanation'}]}
},
glossary:[
 {ko:'용어',en:'Term',dko:'쉬운 말로 풀어 쓴 설명.',den:'Plain-words explanation.'}
],
render:function(){
 var ko=LANG==='ko';
 var head='<div class="lec-head"><div class="k">'+(ko?'마당 이름 · NN강':'Part name · Lesson NN')+'</div><h1>'+(ko?'강의 제목':'Lesson title')+'</h1><p>'+(ko?'약 15분':'About 15 minutes')+'</p></div>';
 if(ko)return head
 +'<div class="card"><h3>지난 시간 복습 퀴즈</h3><p>지난 강의 내용을 가볍게 확인해요.</p>'+quizHtml('lNNrev')+'</div>'
 +'<div class="qbox"><div class="k">오늘의 질문</div><p>오늘 강의의 핵심 질문</p></div>'
 +'<div class="card"><h3>1. 첫 번째 이야기</h3><p>본문. 용어는 나올 때마다 쉬운 말로 풀고, 숫자는 예를 들어 보여 주세요.</p>'
 +'<div class="analogy"><b>비유로 이해하기</b><br>일상 비유 하나.</div></div>'
 /* 이미지가 있으면: +'<figure><img src="assets/파일명.jpg" alt="설명"><figcaption>캡션</figcaption></figure>' */
 /* 영상이 있으면: +'<div class="card"><h3>영상으로 한 번 더</h3><p>소개</p>'+videoHtml('유튜브ID','영상 제목','https://www.youtube.com/watch?v=유튜브ID','assets/yt-lessonNN.jpg')+'</div>' */
 +'<div class="summary"><h3 style="margin:0">핵심 정리 3줄</h3><ol><li>첫째</li><li>둘째</li><li>셋째</li></ol></div>'
 +'<div class="card"><h3>확인 퀴즈</h3><p>답을 눌러 보세요. 틀린 문제는 복습의 오답 노트에 모여요.</p>'+quizHtml('lNN')+'</div>'
 +recCard(['binance']) /* curriculum.js의 RECS 키 중에서 선택 */
 +'<div class="next"><b>다음 시간 예고 — 다음 강의 제목</b><p>예고 문장 (준비 중)</p><button class="view-btn" onclick="show(\'courses\')">강의 목록으로 →</button></div>';
 return head
 +'<div class="card"><h3>Review quiz</h3><p>A quick check on last lesson.</p>'+quizHtml('lNNrev')+'</div>'
 +'<div class="qbox"><div class="k">Today’s question</div><p>The core question of this lesson</p></div>'
 +'<div class="card"><h3>1. First story</h3><p>Body text. Explain every term in plain words and show numbers with examples.</p>'
 +'<div class="analogy"><b>An analogy</b><br>One everyday analogy.</div></div>'
 +'<div class="summary"><h3 style="margin:0">Three-line summary</h3><ol><li>One</li><li>Two</li><li>Three</li></ol></div>'
 +'<div class="card"><h3>Check-up quiz</h3><p>Tap an answer. Missed questions collect in the Review notebook.</p>'+quizHtml('lNN')+'</div>'
 +recCard(['binance'])
 +'<div class="next"><b>Next time — next lesson title</b><p>Preview sentence. (Coming soon)</p><button class="view-btn" onclick="show(\'courses\')">Back to courses →</button></div>';
}
});
