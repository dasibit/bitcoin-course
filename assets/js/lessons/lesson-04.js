/* ============================================================
   Lesson 4 — Bitcoin's Price Cycles / 비트코인의 가격 사이클
   이 파일 하나가 4강 전체(본문·퀴즈·용어)입니다.
   새 강의를 추가할 때는 이 파일을 복사해 번호와 내용만 바꾸고,
   index.html의 강의 목록에 <script> 한 줄을 등록하세요.
   등록되는 순간 강의가 자동으로 공개됩니다. (자세한 방법은 README.md)
   ============================================================ */
registerLesson({
id:4,
quizSets:['l4rev','l4'],
quizzes:{
l4rev:{ko:[
 {q:'[복습] 비트코인 총 발행량 2,100만 개는 어떻게 정해졌나요?',opts:['정부가 해마다 정한다','처음부터 코드의 발행 규칙으로 정해져 있다','거래소들이 협의한다','채굴자 투표로 늘릴 수 있다'],a:1,exp:'10분마다 나오는 보상이 약 4년마다 절반으로 줄어드는 규칙이 쌓여 2,100만 개에 수렴해요. 누구도 임의로 늘릴 수 없습니다.'},
 {q:'[복습] 반감기가 일어나면 무엇이 절반이 되나요?',opts:['이미 발행된 비트코인','비트코인 가격','새 블록을 만들 때 주는 새 비트코인 보상','내 지갑 잔고'],a:2,exp:'기존 코인은 그대로예요. 새로 생기는 속도가 절반으로 줄어드는 것뿐입니다. 2024년 반감기 이후 보상은 블록당 3.125 BTC예요.'},
 {q:'[복습] 반감기가 가격 상승을 보장하나요?',opts:['네, 법칙처럼 오른다','아니요, 공급이 줄어드는 건 확실하지만 가격은 수요 등 여러 요인으로 정해진다','네, 정확히 두 배가 된다','아니요, 가격은 항상 떨어진다'],a:1,exp:'공급 일정은 코드로 확정돼 있지만, 가격은 사려는 사람과 팔려는 사람의 만남으로 정해져요. 오늘 강의가 바로 이 이야기입니다.'}],
en:[
 {q:'[Review] How was the 21 million cap decided?',opts:['Governments set it yearly','It follows from issuance rules in the code from the start','Exchanges negotiate it','Miners can vote to raise it'],a:1,exp:'A reward every ~10 minutes, halved roughly every four years, adds up toward 21 million. No one can raise it at will.'},
 {q:'[Review] When a halving happens, what is cut in half?',opts:['Bitcoin already issued','The bitcoin price','The new-bitcoin reward for adding a block','Your wallet balance'],a:2,exp:'Existing coins are untouched — only the rate of new issuance halves. Since the 2024 halving the reward is 3.125 BTC per block.'},
 {q:'[Review] Does a halving guarantee the price will rise?',opts:['Yes, it rises like a law of nature','No — shrinking supply is certain, but price also depends on demand and more','Yes, it exactly doubles','No, the price always falls'],a:1,exp:'The supply schedule is fixed in code, but price is set where buyers meet sellers. That is exactly today’s lesson.'}]},
l4:{ko:[
 {q:'과거 사이클에서 고점은 보통 언제 나왔나요?',opts:['반감기 당일','반감기 뒤 약 12~18개월 사이','반감기 3년 전','규칙 없이 아무 때나'],a:1,exp:'2013년, 2017년, 2021년, 2025년 고점 모두 반감기 뒤 약 12~18개월 사이에 나왔어요. 다만 표본이 네 번뿐이라 법칙은 아닙니다.'},
 {q:'고점에서 -80% 떨어지면, 원래 가격으로 돌아오려면 몇 % 올라야 하나요?',opts:['80%','100%','400%','20%'],a:2,exp:'100만 원이 20만 원이 된 뒤 다시 100만 원이 되려면 5배, 즉 +400%가 필요해요. 하락이 깊을수록 회복은 훨씬 힘들어집니다.'},
 {q:'가격 사이클을 어떻게 보는 게 맞나요?',opts:['날짜까지 맞히는 달력','과거 네 번의 패턴이라 참고는 되지만 보장되지 않는 지도','무조건 반복되는 법칙','전혀 쓸모없는 우연'],a:1,exp:'타이밍은 놀랄 만큼 규칙적이었지만 표본이 적고, ETF 같은 새 변수도 생겼어요. 달력이 아니라 날씨 지도처럼 보세요.'}],
en:[
 {q:'In past cycles, when did the price peak usually arrive?',opts:['On halving day','About 12–18 months after the halving','Three years before the halving','At random, with no pattern'],a:1,exp:'The 2013, 2017, 2021, and 2025 peaks all came about 12–18 months after a halving — but four examples do not make a law.'},
 {q:'After an 80% fall from the peak, how much must price rise to get back?',opts:['80%','100%','400%','20%'],a:2,exp:'Going from $200 back to $1,000 takes a 5× rise, or +400%. The deeper the fall, the harder the recovery.'},
 {q:'How should you treat the price cycle?',opts:['As a calendar that predicts exact dates','As a map from four past patterns — useful, never guaranteed','As a law that must repeat','As a meaningless coincidence'],a:1,exp:'The timing has been strikingly regular, but the sample is tiny and new forces like ETFs have arrived. Think weather map, not calendar.'}]}
},
glossary:[
 {ko:'가격 사이클',en:'Price cycle',dko:'가격이 오르는 시기와 내리는 시기가 번갈아 나타나는 큰 흐름. 비트코인은 약 4년 주기로 반복돼 왔다고 해요.',den:'The big rhythm of rising and falling periods. Bitcoin has repeated it roughly every four years.'},
 {ko:'강세장·약세장',en:'Bull / bear market',dko:'강세장은 가격이 오래 오르는 시기, 약세장은 오래 내리는 시기예요. 황소가 뿔을 위로, 곰이 발을 아래로 휘두르는 모습에서 온 말입니다.',den:'A bull market rises for a long stretch; a bear market falls. Named for how each animal strikes — up versus down.'},
 {ko:'낙폭',en:'Drawdown',dko:'고점에서 저점까지 얼마나 떨어졌는지를 퍼센트로 나타낸 값. -80%면 100만 원이 20만 원이 된 거예요.',den:'How far price fell from peak to bottom, in percent. −80% turns $1,000 into $200.'},
 {ko:'변동성',en:'Volatility',dko:'가격이 오르내리는 폭의 크기. 변동성이 크면 짧은 시간에 크게 벌 수도, 크게 잃을 수도 있어요.',den:'How widely price swings. High volatility means big gains and big losses can both come quickly.'}
],
render:function(){
 var ko=LANG==='ko';
 var head='<div class="lec-head"><div class="k">'+(ko?'준비마당 · 4강':'Prologue · Lesson 4')+'</div><h1>'+(ko?'비트코인의 가격 사이클':'Bitcoin’s Price Cycles')+'</h1><p>'+(ko?'약 15분 · 3강 반감기를 먼저 들으면 더 잘 이해돼요':'About 15 minutes · Lesson 3 on the halving helps first')+'</p></div>';
 if(ko)return head
 +'<div class="card"><h3>지난 시간 복습 퀴즈</h3><p>3강 내용을 기억하는지 가볍게 확인해요. 틀린 문제는 오답 노트에 모이니 부담 없이 눌러 보세요.</p>'+quizHtml('l4rev')+'</div>'
 +'<div class="qbox"><div class="k">오늘의 질문</div><p>비트코인 가격은 왜 약 4년마다<br>크게 오르고, 크게 떨어질까요?<br>이건 법칙일까요, 우연일까요?</p></div>'
 +'<figure><img src="assets/cycle.jpg" alt="2012년부터 2026년까지 반감기 뒤 고점과 그 뒤 깊은 하락을 보여주는 비트코인 가격 개략도"><figcaption>점선은 반감기, 주황 선은 가격의 큰 흐름이에요(로그 눈금이라 같은 비율의 움직임이 같은 높이로 보여요). 고점 뒤에는 매번 깊은 하락이 왔고, 2025년 고점 뒤의 하락은 2026년 12월 현재 아직 저점이 확정되지 않았어요. 거래소마다 숫자는 조금씩 다릅니다.</figcaption></figure>'
 +'<div class="card"><h3>1. 먼저, 사이클이라는 말부터</h3><p><b>가격 사이클</b>이란 가격이 오르는 시기와 내리는 시기가 번갈아 나타나는 큰 흐름을 말해요. 오래 오르는 시기를 <b>강세장</b>, 오래 내리는 시기를 <b>약세장</b>이라고 부릅니다. 황소가 뿔을 아래에서 위로 치받고, 곰이 발을 위에서 아래로 내리치는 모습에서 온 말이에요.</p>'
 +'<p>비트코인에서 이 흐름이 유난히 눈에 띄는 이유는 두 가지예요. 첫째, 오르내리는 폭, 즉 <b>변동성</b>이 주식보다 훨씬 큽니다. 둘째, 그 리듬이 3강에서 배운 <b>반감기</b>의 약 4년 주기와 겹쳐 보여요. 그래서 사람들은 “비트코인 4년 사이클”이라는 말을 씁니다.</p>'
 +'<div class="analogy"><b>비유로 이해하기</b><br>계절을 떠올려 보세요. 여름 뒤에 겨울이 오는 건 알지만, 올해 가장 더운 날이 며칠인지는 미리 알 수 없죠. 사이클도 비슷해요. 큰 순서(상승 → 고점 → 하락 → 바닥)는 반복돼 왔지만, 정확한 날짜와 가격은 매번 달랐습니다.</div>'
 +'<p>숫자 하나를 먼저 익혀 두세요. <b>낙폭</b>은 고점에서 저점까지 얼마나 떨어졌는지를 말해요. 고점에서 -80% 떨어졌다는 건, 고점에 100만 원을 넣었다면 20만 원이 됐다는 뜻입니다. 그리고 20만 원이 다시 100만 원이 되려면 +80%가 아니라 <b>+400%</b>(5배)가 필요해요. 하락이 깊을수록 회복이 훨씬 힘들어지는 이유입니다.</p></div>'
 +'<div class="card"><h3>2. 네 번의 사이클, 숫자로 보기</h3><p>반감기는 2012년, 2016년, 2020년, 2024년 네 번 있었어요. 그 뒤 가격에 무슨 일이 있었는지 차례로 볼게요. 가격은 달러 기준 대략적인 값이고, 거래소마다 조금씩 다릅니다.</p>'
 +'<p><b>첫 번째(2012년 반감기).</b> 반감기 때 약 12달러였던 가격은 약 1년 뒤인 2013년 12월, 약 <b>1,150달러</b>까지 올랐어요. 그 뒤 2015년 1월 약 175달러까지, 고점 대비 약 <b>-85%</b> 떨어졌습니다. 당시 가장 큰 거래소였던 마운트곡스가 파산하는 사건도 겹쳤어요.</p>'
 +'<p><b>두 번째(2016년 반감기).</b> 약 660달러에서 출발해 2017년 12월 약 <b>19,800달러</b>로 고점을 찍었어요. 반감기 뒤 약 17개월 만입니다. 그 뒤 2018년 12월 약 3,200달러까지 약 <b>-84%</b> 하락했어요. “비트코인은 끝났다”는 기사가 쏟아지던 시기입니다.</p>'
 +'<p><b>세 번째(2020년 반감기).</b> 약 8,600달러에서 2021년 11월 약 <b>69,000달러</b>까지 올랐어요. 반감기 뒤 약 18개월 만입니다. 그 뒤 2022년 11월 약 15,600달러까지 약 <b>-77%</b> 떨어졌고, 대형 거래소 FTX 파산 같은 사건이 하락을 키웠어요.</p>'
 +'<p><b>네 번째(2024년 반감기).</b> 약 65,000달러에서 2025년 10월 약 <b>126,000달러</b>까지 올랐어요. 반감기 뒤 약 17~18개월 만으로, 앞선 사이클과 비슷한 타이밍입니다. 그 뒤 가격은 크게 내려 2026년 12월 초에는 약 43,000달러 부근까지, 고점 대비 약 <b>-65% 안팎</b>까지 떨어졌어요. 다만 이 하락이 어디서 끝나는지, 즉 저점이 어디인지는 아직 아무도 확정할 수 없습니다. 지금 우리는 사이클의 한복판에 서 있는 셈이에요.</p></div>'
 +'<div class="card"><h3>3. 왜 이런 리듬이 생길까요</h3><p>설명은 크게 세 가지가 있고, 아마 셋 다 조금씩 작용해요.</p>'
 +'<p><b>첫째, 공급 충격.</b> 3강에서 배웠듯 반감기가 오면 새로 생기는 비트코인이 절반으로 줄어요. 채굴자는 전기료를 내기 위해 새로 캔 코인의 일부를 팔아야 하는데, 그 매도 물량이 절반으로 줄면 같은 수요에도 가격에 상승 압력이 생긴다는 논리예요.</p>'
 +'<p><b>둘째, 사람들의 심리.</b> 가격이 오르면 뉴스가 되고, 뉴스를 본 사람들이 뒤늦게 사면서 가격이 더 오릅니다. 반대로 떨어지기 시작하면 공포가 번지며 더 떨어져요. 이 과열과 공포의 반복이 사이클의 모양을 뾰족하게 만듭니다.</p>'
 +'<p><b>셋째, 돈의 흐름.</b> 금리가 낮고 돈이 많이 풀리는 시기에는 비트코인 같은 자산에 돈이 몰리기 쉽고, 금리가 오르면 반대가 돼요. 2020~2021년의 상승과 2022년의 하락에는 이런 거시 환경도 크게 작용했습니다. 다음 강의에서 금·달러와 함께 이 이야기를 이어 가요.</p>'
 +'<div class="analogy"><b>자기실현이라는 함정</b><br>“반감기 뒤 1년 반이면 고점”이라는 말을 모두가 믿으면, 사람들은 그 전에 사려고 몰려들고, 그 매수 자체가 가격을 올려 패턴이 맞아떨어져 보여요. 패턴을 믿는 사람이 많을수록 패턴이 유지되기도, 반대로 모두가 미리 움직여 패턴이 깨지기도 합니다.</div></div>'
 +'<div class="card"><h3>4. 그런데 진폭은 점점 작아지고 있어요</h3><p>사이클이 반복될수록 한 가지가 꾸준히 변했어요. 바로 <b>움직임의 크기</b>입니다.</p>'
 +'<p>반감기 가격에서 고점까지 몇 배 올랐는지 보면, 첫 번째는 약 <b>94배</b>, 두 번째는 약 <b>30배</b>, 세 번째는 약 <b>8배</b>, 네 번째는 약 <b>2배</b>였어요. 시장이 커질수록 같은 돈이 들어와도 가격을 움직이는 힘이 약해지기 때문이에요. 연못에 돌을 던지면 물결이 크지만, 바다에 던지면 티도 안 나는 것과 같습니다.</p>'
 +'<p>하락 폭도 비슷하게 줄었어요. -85%, -84%, -77%를 거쳐 이번 하락은 2026년 12월 현재 약 -65% 안팎입니다. 물론 아직 끝나지 않은 하락이라 더 깊어질 수도 있어요. 그래도 “과거처럼 90배 오르고 -85% 떨어지는” 그림을 그대로 기대하면 안 된다는 건 분명해 보입니다.</p>'
 +'<p>또 하나의 변화는 <b>ETF</b>예요. 2024년부터 미국에서 비트코인 현물 ETF가 거래되기 시작해, 기관과 일반 투자자가 주식 계좌로 비트코인을 살 수 있게 됐어요. 사는 사람의 종류가 바뀌면 사이클의 모양도 바뀔 수 있습니다. ETF는 셋째마당에서 제대로 배워요.</p></div>'
 +'<div class="card"><h3>5. 어디까지 믿을 수 있을까요</h3><p>냉정하게 정리해 볼게요. <b>확실한 것</b>은 반감기 일정뿐이에요. 210,000블록마다 보상이 절반이 되는 건 코드의 규칙입니다. 반면 고점과 저점의 날짜·가격은 시장이 정하는 결과라, 규칙이 아니에요.</p>'
 +'<p>표본도 문제예요. 사이클은 이제 겨우 <b>네 번</b> 관찰됐습니다. 동전을 네 번 던져 앞면이 네 번 나왔다고 “다음도 앞면”이라고 단정할 수 없는 것과 같아요. 게다가 매번 배경이 달랐어요. 2013년은 마운트곡스, 2017년은 코인 발행 열풍, 2021년은 코로나 이후 돈 풀기, 2025년은 ETF 자금 유입이 겹쳤습니다. 반감기만이 원인이었다고 말하기 어려운 이유예요.</p>'
 +'<p>“반감기는 모두가 아는 일정이라 이미 가격에 반영됐다”는 반론도 있어요. 실제로 2024년에는 반감기 전에 먼저 사상 최고가를 넘는, 과거와 다른 모습도 나왔습니다. 그래서 요즘은 “4년 사이클이 깨졌다”는 주장과 “아직 유효하다”는 주장이 맞서고 있어요. 어느 쪽이 맞는지는 시간이 지나야 알 수 있습니다.</p>'
 +'<div class="analogy"><b>이렇게 정리하세요</b><br>사이클은 날짜를 맞히는 달력이 아니라, 계절을 알려 주는 날씨 지도예요. “겨울이 올 수 있으니 두꺼운 옷을 준비하자”는 데는 쓸모 있지만, “몇 월 며칠에 눈이 온다”고 믿고 전 재산을 거는 데 쓰면 안 됩니다.</div></div>'
 +'<div class="card"><h3>6. 초보자가 가져갈 것</h3><p>오늘 강의에서 꼭 가져갈 건 세 가지예요.</p>'
 +'<p>첫째, <b>고점 부근의 열기는 위험 신호</b>예요. 모두가 비트코인 이야기를 하고 가격이 매일 최고가를 갈아치울 때가, 역사적으로는 가장 비싸게 사는 시기였습니다. 둘째, <b>-70% 이상의 하락은 실제로 반복돼 왔어요.</b> 그런 하락을 견딜 수 없는 돈이라면, 처음부터 크기를 줄이는 게 맞습니다. 셋째, <b>타이밍을 정확히 맞히려는 시도는 대부분 실패해요.</b> 그래서 셋째마당과 다섯째마당에서는 한 번에 사지 않고 나눠 사는 방법, 오래 보유하는 원칙을 배웁니다.</p>'
 +'<p>다음 강의에서는 시야를 넓혀 볼게요. 비트코인은 금과 달러 사이에서 어떤 자리에 있을까요?</p></div>'
 +'<div class="card"><h3>영상으로 한 번 더</h3><p>코인 시장의 4년 사이클이 어떻게 돌아가는지, 코인 뷰로(Coin Bureau)가 그림으로 정리한 영어 영상이에요. 자막을 켜고 보세요.</p>'+videoHtml('G0ZFhsTy8PE','How the Crypto Market REALLY Works (A Must-Watch Guide!)','https://www.youtube.com/watch?v=G0ZFhsTy8PE','assets/yt-lesson4.jpg')+'</div>'
 +'<div class="summary"><h3 style="margin:0">핵심 정리 3줄</h3><ol><li>과거 네 번 모두 반감기 뒤 약 12~18개월에 고점이 왔고, 그 뒤 -77%에서 -85%의 깊은 하락이 이어졌다(이번 하락은 진행 중).</li><li>공급 충격, 심리, 돈의 흐름이 겹쳐 만든 패턴으로 보이며, 시장이 커질수록 상승 배수와 하락 폭은 점점 작아지고 있다.</li><li>표본이 네 번뿐이라 법칙이 아니며, 사이클은 날짜를 맞히는 달력이 아니라 계절을 가늠하는 지도로 써야 한다.</li></ol></div>'
 +'<div class="card"><h3>확인 퀴즈</h3><p>답을 눌러 보세요. 바로 정답과 해설이 나오고, 틀린 문제는 복습의 오답 노트에 모여요.</p>'+quizHtml('l4')+'</div>'
 +recCard(['binance','saylor'])
 +'<div class="next"><b>다음 시간 예고 — 5강. 금·달러와 비트코인의 관계</b><p>비트코인은 왜 “디지털 금”이라 불리고, 달러가 강해지면 왜 흔들릴까요? 세 자산을 나란히 놓고 비교해 봐요. (준비 중)</p><button class="view-btn" onclick="show(\'courses\')">강의 목록으로 →</button></div>';
 return head
 +'<div class="card"><h3>Review quiz — Lesson 3</h3><p>A quick check on what stuck from last time. Missed questions collect in your notebook, so tap without pressure.</p>'+quizHtml('l4rev')+'</div>'
 +'<div class="qbox"><div class="k">Today’s question</div><p>Why does bitcoin’s price rise and fall<br>so hard roughly every four years?<br>Is it a law — or a coincidence?</p></div>'
 +'<figure><img src="assets/cycle.jpg" alt="Schematic of Bitcoin price cycles from 2012 to 2026: peaks after halvings, then deep falls"><figcaption>Dashed lines are halvings; the orange line is the broad price path (log scale, so equal percentage moves take equal height). Every peak was followed by a deep fall, and after the 2025 peak the bottom is still unconfirmed as of December 2026. Figures differ slightly by exchange.</figcaption></figure>'
 +'<div class="card"><h3>1. First, what is a cycle?</h3><p>A <b>price cycle</b> is the big rhythm of rising periods and falling periods taking turns. A long rise is a <b>bull market</b>; a long fall is a <b>bear market</b> — named for how each animal strikes, the bull thrusting up, the bear swiping down.</p>'
 +'<p>Bitcoin’s rhythm stands out for two reasons. First, its swings — its <b>volatility</b> — are far larger than the stock market’s. Second, the rhythm seems to line up with the <b>halving</b> from Lesson 3, roughly every four years. Hence the phrase “Bitcoin’s four-year cycle.”</p>'
 +'<div class="analogy"><b>An analogy</b><br>Think of the seasons. You know winter follows summer, but you cannot know in advance which day will be the hottest of the year. Cycles are similar: the broad order (rise → peak → fall → bottom) has repeated, while exact dates and prices differed every time.</div>'
 +'<p>Learn one number first. A <b>drawdown</b> measures how far price fell from peak to bottom. A −80% drawdown means $1,000 bought at the peak became $200. And getting from $200 back to $1,000 takes not +80% but <b>+400%</b> (5×). That is why deep falls are so hard to recover from.</p></div>'
 +'<div class="card"><h3>2. Four cycles, in numbers</h3><p>There have been four halvings: 2012, 2016, 2020, and 2024. Here is what price did after each. Figures are approximate, in US dollars, and vary a little by exchange.</p>'
 +'<p><b>First (2012 halving).</b> From about $12 at the halving, price reached roughly <b>$1,150</b> in December 2013, about a year later. It then fell to about $175 by January 2015 — a drawdown of about <b>−85%</b>. The collapse of Mt. Gox, then the biggest exchange, overlapped with the fall.</p>'
 +'<p><b>Second (2016 halving).</b> From about $660, price peaked near <b>$19,800</b> in December 2017, roughly 17 months after the halving. It then fell to about $3,200 by December 2018, about <b>−84%</b> — the era of “Bitcoin is dead” headlines.</p>'
 +'<p><b>Third (2020 halving).</b> From about $8,600, price rose to roughly <b>$69,000</b> in November 2021, about 18 months after the halving. It then fell to about $15,600 by November 2022, about <b>−77%</b>, with failures like the FTX exchange collapse deepening the drop.</p>'
 +'<p><b>Fourth (2024 halving).</b> From about $65,000, price reached roughly <b>$126,000</b> in October 2025 — again about 17–18 months after the halving, similar timing to before. Since then it has fallen hard, to around $43,000 in early December 2026, roughly <b>−65%</b> from the peak. Where this fall ends — where the bottom is — nobody can confirm yet. We are standing in the middle of a cycle right now.</p></div>'
 +'<div class="card"><h3>3. Why would this rhythm exist?</h3><p>There are three main explanations, and probably all three play a part.</p>'
 +'<p><b>First, the supply shock.</b> As Lesson 3 covered, a halving cuts new bitcoin issuance in half. Miners must sell some of their new coins to pay for electricity; when that steady selling halves, the same demand can push price up.</p>'
 +'<p><b>Second, psychology.</b> Rising prices make news, the news draws in late buyers, and their buying lifts prices further. When the fall begins, fear spreads the same way in reverse. This loop of euphoria and panic sharpens the cycle’s shape.</p>'
 +'<p><b>Third, the flow of money.</b> When interest rates are low and money is plentiful, assets like bitcoin attract funds easily; when rates rise, the reverse happens. The 2020–2021 rise and the 2022 fall both rode this macro tide. Next lesson continues this story with gold and the dollar.</p>'
 +'<div class="analogy"><b>The self-fulfilling trap</b><br>If everyone believes “the peak comes 18 months after the halving,” people rush to buy before then — and that buying itself lifts the price, making the pattern look true. The more people believe a pattern, the more it can sustain itself — or break, as everyone moves earlier.</div></div>'
 +'<div class="card"><h3>4. But the swings keep shrinking</h3><p>One thing has changed steadily across cycles: <b>the size of the moves</b>.</p>'
 +'<p>From halving price to peak, the multiples were about <b>94×</b>, then <b>30×</b>, then <b>8×</b>, then about <b>2×</b>. As the market grows, the same inflow of money moves the price less — a stone makes big ripples in a pond and none in the ocean.</p>'
 +'<p>Drawdowns shrank similarly: −85%, −84%, −77%, and about −65% so far this time, as of December 2026. This fall is not finished and could deepen, but expecting another “94× up, −85% down” repeat no longer fits the data.</p>'
 +'<p>Another change is the <b>ETF</b>. Since 2024, US spot Bitcoin ETFs let institutions and everyday investors buy bitcoin exposure through a stock account. When the kind of buyer changes, the cycle’s shape can change too. ETFs get their own lesson in Part 3.</p></div>'
 +'<div class="card"><h3>5. How far can we trust it?</h3><p>Let’s be clear-eyed. The only <b>certain</b> part is the halving schedule: the reward halves every 210,000 blocks by rule of code. Peak and bottom dates and prices are market outcomes, not rules.</p>'
 +'<p>The sample is the other problem: we have observed just <b>four</b> cycles. Four coin flips landing heads do not prove the fifth will. And each cycle had a different backdrop — Mt. Gox in 2013, the coin-offering craze in 2017, post-COVID money creation in 2021, ETF inflows in 2025 — so crediting the halving alone is hard.</p>'
 +'<p>Skeptics add that the halving is public knowledge and may already be priced in. In 2024, price even set a new all-time high before the halving, unlike past cycles. So “the four-year cycle is dead” and “it still holds” are both live claims; only time will settle it.</p>'
 +'<div class="analogy"><b>Keep it this way</b><br>The cycle is not a calendar that predicts dates; it is a weather map that hints at seasons. Useful for “winter may come, prepare a warm coat” — dangerous for betting everything on “snow on a specific day.”</div></div>'
 +'<div class="card"><h3>6. What a beginner should take away</h3><p>Three things, above all.</p>'
 +'<p>First, <b>euphoria near a peak is a warning sign</b>: when everyone is talking about bitcoin and price sets records daily, history says that has been the most expensive time to buy. Second, <b>falls of 70% or more have really repeated</b> — money that cannot withstand that should be sized smaller from the start. Third, <b>exact timing attempts mostly fail</b>, which is why Parts 3 and 5 teach buying in parts and holding with principles instead.</p>'
 +'<p>Next lesson widens the view: where does Bitcoin sit between gold and the dollar?</p></div>'
 +'<div class="card"><h3>Watch it once more</h3><p>How the crypto market’s four-year cycle turns, laid out with charts by Coin Bureau.</p>'+videoHtml('G0ZFhsTy8PE','How the Crypto Market REALLY Works (A Must-Watch Guide!)','https://www.youtube.com/watch?v=G0ZFhsTy8PE','assets/yt-lesson4.jpg')+'</div>'
 +'<div class="summary"><h3 style="margin:0">Three-line summary</h3><ol><li>All four times, the peak came about 12–18 months after a halving, followed by a deep fall of −77% to −85% (the current fall is still unfolding).</li><li>Supply shock, psychology, and money flows likely combine to make the pattern, and both rises and falls keep shrinking as the market grows.</li><li>Four examples do not make a law — use the cycle as a seasonal map, not a calendar of dates.</li></ol></div>'
 +'<div class="card"><h3>Check-up quiz</h3><p>Tap an answer for instant feedback. Missed questions collect in the Review notebook.</p>'+quizHtml('l4')+'</div>'
 +recCard(['binance','saylor'])
 +'<div class="next"><b>Next time — Lesson 5. Bitcoin, Gold, and the Dollar</b><p>Why is Bitcoin called “digital gold,” and why does it wobble when the dollar strengthens? We line the three assets up side by side. (Coming soon)</p><button class="view-btn" onclick="show(\'courses\')">Back to courses →</button></div>';
}
});
