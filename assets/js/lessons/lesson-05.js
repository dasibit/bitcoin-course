/* ============================================================
   Lesson 5 — Bitcoin, Gold, and the Dollar / 금·달러와 비트코인의 관계
   이 파일 하나가 5강 전체(본문·퀴즈·용어)입니다.
   ============================================================ */
registerLesson({
id:5,
quizSets:['l5rev','l5'],
quizzes:{
l5rev:{ko:[
 {q:'[복습] 과거 사이클에서 고점은 보통 언제 나왔나요?',opts:['반감기 당일','반감기 뒤 약 12~18개월 사이','반감기 3년 전','규칙 없이 아무 때나'],a:1,exp:'2013년, 2017년, 2021년, 2025년 고점 모두 반감기 뒤 약 12~18개월 사이에 나왔어요. 다만 표본이 네 번뿐이라 법칙은 아닙니다.'},
 {q:'[복습] 고점에서 -80% 떨어지면 원래 가격으로 돌아오려면 몇 % 올라야 하나요?',opts:['80%','100%','400%','20%'],a:2,exp:'100만 원이 20만 원이 된 뒤 다시 100만 원이 되려면 5배, 즉 +400%가 필요해요.'},
 {q:'[복습] 사이클이 반복될수록 움직임의 크기는 어떻게 됐나요?',opts:['점점 커졌다','점점 작아졌다','똑같았다','알 수 없다'],a:1,exp:'반감기 가격에서 고점까지 약 94배, 30배, 8배, 2배로 줄었어요. 시장이 커질수록 같은 돈이 가격을 움직이는 힘이 약해집니다.'}],
en:[
 {q:'[Review] In past cycles, when did the peak usually arrive?',opts:['On halving day','About 12–18 months after the halving','Three years before the halving','At random'],a:1,exp:'The 2013, 2017, 2021, and 2025 peaks all came about 12–18 months after a halving — but four examples do not make a law.'},
 {q:'[Review] After an 80% fall, how much must price rise to get back?',opts:['80%','100%','400%','20%'],a:2,exp:'Going from $200 back to $1,000 takes 5×, or +400%.'},
 {q:'[Review] Across cycles, what happened to the size of the moves?',opts:['They grew','They shrank','They stayed identical','Unknown'],a:1,exp:'Halving-to-peak multiples fell from about 94× to 30×, 8×, then 2×, as the market grew.'}]},
l5:{ko:[
 {q:'비트코인이 “디지털 금”이라 불리는 가장 큰 이유는?',opts:['색깔이 금색이라서','발행량이 정해져 있어 누구도 마음대로 늘릴 수 없어서','정부가 보증해서','가격이 전혀 흔들리지 않아서'],a:1,exp:'금처럼 희소하고, 어느 정부도 마음대로 더 찍어낼 수 없다는 점이 닮았어요. 다만 가격 흔들림은 금보다 훨씬 큽니다.'},
 {q:'물가가 해마다 3%씩 오르면, 서랍 속 100만 원의 구매력은 10년 뒤 대략 얼마가 되나요?',opts:['그대로 100만 원','약 74만 원어치','약 130만 원어치','0원'],a:1,exp:'100만 원을 1.03의 10제곱(약 1.34)으로 나누면 약 74만 원어치예요. 돈이 그대로 있어도 살 수 있는 양은 줄어듭니다.'},
 {q:'달러가 강해지는 시기에 비트코인은 역사적으로 어땠나요?',opts:['항상 올랐다','대체로 약해지는 경향이 있었다','아무 관계가 없었다','정확히 반대로만 움직였다'],a:1,exp:'강한 달러는 보통 높은 금리와 함께 와서, 비트코인 같은 위험자산에서 돈이 빠져나가기 쉬워요. 경향일 뿐 법칙은 아닙니다.'}],
en:[
 {q:'Why is Bitcoin called “digital gold”?',opts:['It is gold-colored','Its supply is fixed and no one can print more at will','Governments guarantee it','Its price never moves'],a:1,exp:'Like gold it is scarce and no government can create more at will — though its price swings far more than gold’s.'},
 {q:'If prices rise 3% a year, what does $1,000 in a drawer buy after 10 years?',opts:['Still $1,000 worth','About $740 worth','About $1,300 worth','Nothing'],a:1,exp:'$1,000 divided by 1.03^10 (about 1.34) is roughly $740 worth. The cash is unchanged; what it buys shrinks.'},
 {q:'When the dollar strengthens, bitcoin has historically tended to…',opts:['Always rise','Weaken','Show no relation at all','Move in exact opposite lockstep'],a:1,exp:'A strong dollar usually comes with higher interest rates, which pull money out of risk assets like bitcoin. A tendency, not a law.'}]}
},
glossary:[
 {ko:'가치 저장 수단',en:'Store of value',dko:'시간이 지나도 구매력을 지켜 주는 것. 금이 대표적이고, 비트코인이 그 역할을 할 수 있는지가 오늘의 주제예요.',den:'Something that preserves purchasing power over time. Gold is the classic example; whether Bitcoin can play that role is today’s topic.'},
 {ko:'법정화폐',en:'Fiat currency',dko:'정부가 “이것이 돈이다”라고 정해서 통용되는 돈. 달러와 원화가 여기 속해요. 금으로 바꿔 준다는 약속은 없습니다.',den:'Money that works because a government declares it money — dollars, won. There is no promise to exchange it for gold.'},
 {ko:'인플레이션·구매력',en:'Inflation / purchasing power',dko:'인플레이션은 물가가 오르는 것, 구매력은 같은 돈으로 살 수 있는 양이에요. 물가가 오르면 구매력은 줄어요.',den:'Inflation is rising prices; purchasing power is how much the same money buys. When prices rise, purchasing power falls.'},
 {ko:'안전자산',en:'Safe haven',dko:'위기 때 사람들이 몰려 가격이 버티거나 오르는 자산. 금이 대표적이고, 비트코인은 아직 그 지위를 얻었다고 보기 어려워요.',den:'An asset people flock to in a crisis, so its price holds or rises. Gold qualifies; Bitcoin has not yet earned that status.'}
],
render:function(){
 var ko=LANG==='ko';
 var head='<div class="lec-head"><div class="k">'+(ko?'준비마당 · 5강':'Prologue · Lesson 5')+'</div><h1>'+(ko?'금·달러와 비트코인의 관계':'Bitcoin, Gold, and the Dollar')+'</h1><p>'+(ko?'약 15분 · 준비마당의 마지막 강의예요':'About 15 minutes · The last Prologue lesson')+'</p></div>';
 if(ko)return head
 +'<div class="card"><h3>지난 시간 복습 퀴즈</h3><p>4강 가격 사이클을 기억하는지 가볍게 확인해요.</p>'+quizHtml('l5rev')+'</div>'
 +'<div class="qbox"><div class="k">오늘의 질문</div><p>비트코인은 왜 “디지털 금”이라 불리고,<br>달러가 강해지면 왜 흔들릴까요?</p></div>'
 +'<figure><img src="assets/gold-dollar.jpg" alt="금, 달러, 비트코인을 나란히 비교한 그림"><figcaption>세 자산은 모두 “가치를 담는 그릇”이지만, 만들어지는 방식과 흔들리는 정도가 전혀 달라요.</figcaption></figure>'
 +'<div class="card"><h3>1. 돈에는 세 가지 일이 있어요</h3><p>돈은 원래 세 가지 일을 해요. 물건과 바꾸는 <b>교환의 수단</b>, 가격을 재는 <b>가치의 척도</b>, 그리고 시간을 건너뛰어 가치를 보관하는 <b>가치 저장 수단</b>입니다. 오늘은 세 번째 일, “내 돈의 가치가 10년 뒤에도 남아 있을까”를 놓고 금·달러·비트코인을 비교해요.</p>'
 +'<div class="analogy"><b>비유로 이해하기</b><br>얼음을 보관하는 세 가지 방법이라고 생각해 보세요. 냉동고(금)는 오래 가지만 무겁고, 상온의 컵(달러)은 쓰기 편하지만 조금씩 녹고, 새 기술의 보관함(비트코인)은 가볍고 빠르지만 아직 오래 써 본 사람이 적어요.</div></div>'
 +'<div class="card"><h3>2. 금 — 5,000년 된 가치 저장 수단</h3><p>금은 녹슬지 않고, 나눠도 가치가 그대로고, 땅속에 있는 양이 한정돼 있어 수천 년 동안 돈의 역할을 했어요. 지금까지 캐낸 금은 약 <b>21만 톤</b>이고, 해마다 새로 캐는 양은 전체의 약 <b>1.5%</b> 정도라 공급이 천천히만 늘어납니다. 그래서 어느 정부도 금을 마음대로 찍어낼 수 없어요.</p>'
 +'<p>중앙은행들이 금을 사 모으는 것도 같은 이유예요. 다른 나라 돈에 기대지 않는 자산이 필요하니까요. 단점은 무겁고, 나눠 쓰기 불편하고, 보관과 운반에 비용이 든다는 점입니다. 1억 원어치 금은 약 1.5kg이 넘고, 국경을 넘을 때는 신고와 검사가 따라붙어요.</p></div>'
 +'<div class="card"><h3>3. 달러 — 쓰기 편하지만 조금씩 녹는 돈</h3><p>달러는 <b>법정화폐</b>예요. 금으로 바꿔 준다는 약속 없이, 미국 정부가 “이것이 돈이다”라고 정하고 모두가 받아들이기 때문에 통용됩니다. 일상 결제에는 최고로 편하지만, 공급량은 정책에 따라 늘어날 수 있어요.</p>'
 +'<p>여기서 <b>인플레이션</b>이 등장해요. 물가가 해마다 3% 오르면 서랍 속 100만 원은 10년 뒤 약 <b>74만 원어치</b>밖에 못 삽니다. 돈의 숫자는 그대로인데 <b>구매력</b>이 녹는 거예요. 그래서 사람들은 현금을 그대로 두지 않고, 가치를 지켜 줄 다른 그릇을 찾습니다. 금과 비트코인이 주목받는 이유예요.</p>'
 +'<p>반대로 달러가 강해지는 시기도 있어요. 미국 금리가 오르면 전 세계 돈이 이자를 받으러 달러로 몰리고, 달러 가치가 오릅니다. 이때는 비트코인 같은 위험자산에서 돈이 빠져나가기 쉬워, 비트코인 가격이 약해지는 경향이 반복돼 왔어요. 2022년이 대표적입니다. 달러가 강해지고 금리가 오르자 비트코인은 그해 약 <b>-64%</b> 떨어졌고, 금은 거의 제자리였어요.</p></div>'
 +'<div class="card"><h3>4. 비트코인 — 금과 닮은 점, 다른 점</h3><p><b>닮은 점</b>부터요. 발행량이 2,100만 개로 정해져 있어 누구도 늘릴 수 없고, 어느 정부에도 속하지 않으며, 새로 만드는 데 실제 비용(채굴의 전기)이 듭니다. 그래서 “디지털 금”이라는 별명이 붙었어요.</p>'
 +'<p><b>더 나은 점</b>도 있어요. 비트코인은 1개를 1억 개의 사토시로 나눌 수 있고, 1억 원어치든 100억 원어치든 인터넷으로 몇 분 만에 국경을 넘습니다. 진짜인지 확인하는 것도 누구나 무료로 할 수 있어요. 금은 무게를 재고 순도를 검사해야 하죠.</p>'
 +'<p><b>아직 못한 점</b>이 중요합니다. 금은 5,000년의 기록이 있지만 비트코인은 2009년생, 이제 17년 남짓이에요. 가격 흔들림도 비교가 안 됩니다. 금이 한 달에 몇 % 움직일 때 비트코인은 몇십 % 움직인 적이 많아요. 위기 때 사람들이 몰리는 <b>안전자산</b>의 지위도 아직은 금의 몫입니다. 2020년 3월 코로나 충격 때 금은 약 -12% 떨어졌다가 회복했지만, 비트코인은 며칠 만에 약 -50%까지 떨어졌어요. 위기 순간에는 “디지털 금”이 아니라 위험자산처럼 움직인 거예요.</p>'
 +'<div class="analogy"><b>이렇게 정리하세요</b><br>비트코인은 금의 “희소성”은 이미 갖췄지만, 금의 “오랜 신뢰와 차분함”은 아직 시험 중이에요. 시간이 지나 시장이 커질수록 흔들림이 줄어드는지는, 4강에서 본 것처럼 조금씩 그렇게 되고 있지만 확정된 미래는 아닙니다.</div></div>'
 +'<div class="card"><h3>5. 세 자산을 나란히 놓으면</h3><p><b>달러</b>는 오늘 쓰기 위한 돈이에요. 편하지만 구매력이 조금씩 녹습니다. <b>금</b>은 오래 지키기 위한 자산이에요. 차분하지만 무겁고 불편합니다. <b>비트코인</b>은 그 둘의 빈자리를 노리는 새 후보예요. 희소하고 가볍고 빠르지만, 흔들림이 크고 역사가 짧습니다.</p>'
 +'<p>그래서 “비트코인이 금을 대체할까”라는 질문은, 정확히는 “사람들이 금에 보내는 신뢰를 비트코인에도 보낼까”라는 질문이에요. 기술만으로 정해지지 않고, 수십 년의 시간과 위기들을 견디는 기록으로 정해집니다. 그 기록이 쌓이는 동안, 우리는 원리를 이해하고 스스로 판단할 수 있어야 해요. 다음 마당부터는 그 원리를 파고듭니다.</p></div>'
 +'<div class="card"><h3>영상으로 한 번 더</h3><p>비트코인·금·현금, 무엇이 진짜 돈일까요? 애니메이션으로 쉽게 풀어 주는 영어 영상이에요. 자막을 켜고 보세요.</p>'+videoHtml('T4Ame2N3jLQ','Bitcoin vs. Gold vs. Cash: What Is REAL Money? | Stickman Economics','https://www.youtube.com/watch?v=T4Ame2N3jLQ','https://i.ytimg.com/vi/T4Ame2N3jLQ/hqdefault.jpg')+'</div>'
 +'<div class="summary"><h3 style="margin:0">핵심 정리 3줄</h3><ol><li>금은 공급이 천천히 늘어나는 5,000년 된 가치 저장 수단이고, 달러는 편하지만 인플레이션으로 구매력이 조금씩 녹는다.</li><li>비트코인은 발행량이 정해진 희소성에서 금과 닮았고, 나누기와 이동에서는 금보다 낫지만, 흔들림이 크고 역사가 짧아 아직 안전자산은 아니다.</li><li>달러가 강해지고 금리가 오르는 시기에는 비트코인이 약해지는 경향이 반복돼 왔다.</li></ol></div>'
 +'<div class="card"><h3>확인 퀴즈</h3><p>답을 눌러 보세요. 틀린 문제는 복습의 오답 노트에 모여요.</p>'+quizHtml('l5')+'</div>'
 +recCard(['saylor','binance'])
 +'<div class="next"><b>다음 시간 예고 — 6강. 블록체인이란 무엇인가</b><p>준비마당이 끝났어요. 다음부터 첫째마당, 비트코인의 원리입니다. 은행 없이 거래 기록을 모두가 나눠 갖는다는 게 무슨 뜻일까요? (준비 중)</p><button class="view-btn" onclick="show(\'courses\')">강의 목록으로 →</button></div>';
 return head
 +'<div class="card"><h3>Review quiz — Lesson 4</h3><p>A quick check on price cycles.</p>'+quizHtml('l5rev')+'</div>'
 +'<div class="qbox"><div class="k">Today’s question</div><p>Why is Bitcoin called “digital gold,”<br>and why does it wobble when the dollar strengthens?</p></div>'
 +'<figure><img src="assets/gold-dollar.jpg" alt="Gold, the dollar, and Bitcoin side by side"><figcaption>All three are vessels for value — but how they are made, and how much they swing, could hardly differ more.</figcaption></figure>'
 +'<div class="card"><h3>1. Money has three jobs</h3><p>Money does three jobs: a <b>medium of exchange</b> for trading, a <b>unit of account</b> for measuring prices, and a <b>store of value</b> for carrying wealth across time. Today we compare gold, the dollar, and Bitcoin on the third job: will my money still be worth something in ten years?</p>'
 +'<div class="analogy"><b>An analogy</b><br>Three ways to keep ice. A freezer (gold) lasts but is heavy; a cup at room temperature (dollars) is handy but slowly melts; a new-tech container (Bitcoin) is light and fast, but few people have used one for long.</div></div>'
 +'<div class="card"><h3>2. Gold — a 5,000-year store of value</h3><p>Gold does not rust, keeps its value when divided, and exists in limited amounts underground — so it served as money for thousands of years. About <b>210,000 tonnes</b> have ever been mined, and each year adds only about <b>1.5%</b> more. No government can print gold at will.</p>'
 +'<p>Central banks buy gold for the same reason: an asset that depends on no other country’s currency. The downsides are weight, inconvenience, and storage cost — $100,000 of gold weighs well over a kilogram, and crossing borders with it means declarations and inspections.</p></div>'
 +'<div class="card"><h3>3. The dollar — handy, but slowly melting</h3><p>The dollar is <b>fiat currency</b>: no promise to exchange it for gold, just the US government declaring it money and everyone accepting it. Superb for everyday payments — but its supply can grow by policy.</p>'
 +'<p>That brings <b>inflation</b>. At 3% yearly inflation, $1,000 in a drawer buys only about <b>$740 worth</b> after ten years. The number is unchanged; the <b>purchasing power</b> melted. That is why people look for other vessels — and why gold and Bitcoin draw attention.</p>'
 +'<p>Sometimes the dollar strengthens instead. When US interest rates rise, money worldwide flows into dollars to earn that interest, and risk assets like bitcoin tend to weaken. In 2022, a strong dollar and rising rates accompanied a fall of about <b>−64%</b> in bitcoin, while gold ended the year roughly flat.</p></div>'
 +'<div class="card"><h3>4. Bitcoin — like gold, and not like gold</h3><p><b>The similarities:</b> a fixed cap of 21 million that no one can raise, no owning government, and a real cost to produce new supply through mining. Hence “digital gold.”</p>'
 +'<p><b>Where it beats gold:</b> one bitcoin divides into 100 million satoshis, any amount crosses borders online in minutes, and anyone can verify it for free — no weighing, no purity tests.</p>'
 +'<p><b>Where it falls short, for now:</b> gold has 5,000 years of record; Bitcoin, born in 2009, has about seventeen. Its swings dwarf gold’s — tens of percent in a month is common. And the <b>safe-haven</b> role in a crisis still belongs to gold: in March 2020 gold dipped about −12% and recovered, while bitcoin fell roughly −50% in days, behaving like a risk asset, not digital gold.</p>'
 +'<div class="analogy"><b>Keep it this way</b><br>Bitcoin already has gold’s scarcity; gold’s long-earned trust and calm are still being tested. Whether its swings keep shrinking as the market grows — Lesson 4 suggested they have been — is not a settled future.</div></div>'
 +'<div class="card"><h3>5. The three, side by side</h3><p>The <b>dollar</b> is money for spending today: convenient, slowly melting. <b>Gold</b> is for keeping value over long stretches: calm, but heavy and awkward. <b>Bitcoin</b> is the new candidate for the gap between them: scarce, light, and fast — but volatile and young.</p>'
 +'<p>So “will Bitcoin replace gold?” really asks whether people will extend to Bitcoin the trust they give gold. That is decided not by technology alone, but by decades of surviving crises. While that record builds, our job is to understand how it works and judge for ourselves — which is where Part 1 begins.</p></div>'
 +'<div class="card"><h3>Watch it once more</h3><p>Bitcoin, gold, or cash — what is real money? An animated, beginner-friendly explainer.</p>'+videoHtml('T4Ame2N3jLQ','Bitcoin vs. Gold vs. Cash: What Is REAL Money? | Stickman Economics','https://www.youtube.com/watch?v=T4Ame2N3jLQ','https://i.ytimg.com/vi/T4Ame2N3jLQ/hqdefault.jpg')+'</div>'
 +'<div class="summary"><h3 style="margin:0">Three-line summary</h3><ol><li>Gold is a 5,000-year store of value with slowly growing supply; the dollar is convenient but inflation slowly melts its purchasing power.</li><li>Bitcoin matches gold’s scarcity and beats it on divisibility and transport, but swings far more and is far younger — not yet a safe haven.</li><li>When the dollar strengthens and rates rise, bitcoin has repeatedly tended to weaken.</li></ol></div>'
 +'<div class="card"><h3>Check-up quiz</h3><p>Tap an answer. Missed questions collect in the Review notebook.</p>'+quizHtml('l5')+'</div>'
 +recCard(['saylor','binance'])
 +'<div class="next"><b>Next time — Lesson 6. What Is a Blockchain?</b><p>The Prologue ends here. Part 1 digs into how Bitcoin works: what does it mean for everyone to share the ledger, with no bank in charge? (Coming soon)</p><button class="view-btn" onclick="show(\'courses\')">Back to courses →</button></div>';
}
});
