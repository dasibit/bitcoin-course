/* ============================================================
   Lesson 2 — How Bitcoin Was Born — The 2008 Financial Crisis / 비트코인은 어떻게 태어났나 — 2008년 금융위기
   이 파일 하나가 2강 전체(본문·퀴즈·용어)입니다.
   새 강의를 추가할 때는 이 파일을 복사해 번호와 내용만 바꾸고,
   index.html의 강의 목록에 <script> 한 줄을 등록하세요.
   등록되는 순간 강의가 자동으로 공개됩니다. (자세한 방법은 README.md)
   ============================================================ */
registerLesson({
id:2,
quizSets:['l2rev','l2'],
quizzes:{
l2rev:{ko:[
 {q:'[복습] 비트코인 장부를 유지하는 주체는?',opts:['중앙은행','비트코인 회사','전 세계 참여자 전체','거래소'],a:2,exp:'수만 대의 컴퓨터가 같은 장부를 보관·검증해요. 중심 관리자가 없는 탈중앙화 구조예요.'},
 {q:'[복습] 1 BTC는 몇 사토시인가요?',opts:['1만','100만','1억','무한히 쪼갤 수 있다'],a:2,exp:'1 BTC = 1억 사토시라서 커피 한 잔 값만큼만 사는 것도 가능해요.'},
 {q:'[복습] 돈의 핵심은 무엇이라고 했나요?',opts:['종이의 질','신뢰','정부의 명령','금의 무게'],a:1,exp:'모두가 믿고 받아 주기 때문에 돈이 돼요. 비트코인은 그 신뢰를 장부 구조로 만든 거예요.'}],
en:[
 {q:'[Review] Who maintains Bitcoin’s ledger?',opts:['A central bank','The Bitcoin company','Participants worldwide','Exchanges'],a:2,exp:'Tens of thousands of computers keep and verify the same ledger — decentralization in action.'},
 {q:'[Review] How many satoshis are in 1 BTC?',opts:['10 thousand','1 million','100 million','Infinitely divisible'],a:2,exp:'1 BTC = 100 million sats, so buying a coffee’s worth is perfectly possible.'},
 {q:'[Review] What did we say money fundamentally runs on?',opts:['Paper quality','Trust','Government orders','The weight of gold'],a:1,exp:'Money works because everyone trusts and accepts it. Bitcoin builds that trust into the ledger’s structure.'}]},
l2:{ko:[
 {q:'비트코인 백서가 공개된 시점은?',opts:['2000년 닷컴 버블 때','2008년 10월 31일, 금융위기 한복판','2020년 코로나 때','2017년 가격 급등 때'],a:1,exp:'리먼브라더스 파산(2008년 9월) 직후인 10월 31일, 사토시 나카모토가 9페이지 백서를 공개했어요.'},
 {q:'제네시스 블록에 새겨진 신문 헤드라인의 내용은?',opts:['비트코인 가격 전망','은행 구제금융에 대한 기사','새 대통령 당선 소식','날씨 예보'],a:1,exp:'“은행 구제금융 두 번째 조치 임박”이라는 타임스 헤드라인이에요. 탄생 시점의 증명이자 선언이었죠.'},
 {q:'사토시 나카모토에 대해 알려진 것은?',opts:['유명 은행가였다','정부 기관이었다','정체가 알려지지 않은 가명이다','거래소 창업자였다'],a:2,exp:'개인인지 팀인지조차 몰라요. 그래서 비트코인에는 주인도, CEO도 없습니다.'}],
en:[
 {q:'When was the Bitcoin whitepaper published?',opts:['During the 2000 dot-com bubble','October 31, 2008, in the middle of the financial crisis','During COVID in 2020','During the 2017 price surge'],a:1,exp:'Weeks after Lehman Brothers fell in September 2008, Satoshi Nakamoto published the nine-page paper.'},
 {q:'What did the newspaper headline in the genesis block say?',opts:['A Bitcoin price forecast','News about a bank bailout','A new president elected','The weather forecast'],a:1,exp:'“Chancellor on brink of second bailout for banks” — both a timestamp and a statement.'},
 {q:'What is known about Satoshi Nakamoto?',opts:['A famous banker','A government agency','An unknown pseudonym','An exchange founder'],a:2,exp:'We do not even know if it was one person or a team — so Bitcoin has no owner and no CEO.'}]}
},
glossary:[
 {ko:'백서',en:'Whitepaper',dko:'새 기술의 설계도를 설명한 문서. 비트코인 백서는 2008년 10월 31일 공개된 9페이지짜리예요.',den:'A document describing a new technology’s design. Bitcoin’s is nine pages, published Oct 31, 2008.'},
 {ko:'제네시스 블록',en:'Genesis block',dko:'2009년 1월 3일 만들어진 비트코인의 첫 번째 블록. 그날 신문 헤드라인이 새겨져 있어요.',den:'Bitcoin’s first block, created Jan 3, 2009, carrying that day’s newspaper headline.'},
 {ko:'이중지불',en:'Double-spending',dko:'같은 돈을 두 번 쓰는 문제. 디지털 돈이 풀어야 했던 핵심 숙제예요.',den:'Spending the same money twice — the core problem digital cash had to solve.'},
 {ko:'구제금융',en:'Bailout',dko:'무너지는 은행·기업을 정부 돈으로 살리는 것. 2008년 위기의 상징적인 장면이에요.',den:'Rescuing failing banks or firms with public money — an emblem of the 2008 crisis.'}
],
render:function(){
 var ko=LANG==='ko';
 var head='<div class="lec-head"><div class="k">'+(ko?'준비마당 · 2강':'Prologue · Lesson 2')+'</div><h1>'+(ko?'비트코인은 어떻게 태어났나 — 2008년 금융위기':'How Bitcoin Was Born — The 2008 Financial Crisis')+'</h1><p>'+(ko?'약 15분 · 1강을 먼저 들으면 더 잘 이해돼요':'About 15 minutes · Lesson 1 first helps')+'</p></div>';
 if(ko)return head
 +'<div class="card"><h3>지난 시간 복습 퀴즈</h3><p>1강 내용을 기억하는지 가볍게 확인해요. 틀린 문제는 오답 노트에 모이니 부담 없이 눌러 보세요.</p>'+quizHtml('l2rev')+'</div>'
 +'<div class="qbox"><div class="k">오늘의 질문</div><p>비트코인은 왜 하필<br>2008년에 태어났을까요?</p></div>'
 +'<figure><img src="assets/crisis.jpg" alt="2008년 월스트리트에서 구제금융에 항의하는 사람들"><figcaption>2008년, 월스트리트에서 은행 구제금융에 항의하는 사람들. 비트코인은 바로 이 시기, 이 분노 속에서 태어났어요.</figcaption></figure>'
 +'<div class="card"><h3>1. 위기 전 — 집값은 영원히 오른다는 믿음</h3><p>2000년대 미국에서는 집값이 해마다 올랐어요. 그러자 은행들은 “집값이 오르니 담보가 안전하다”며, 갚을 능력이 부족한 사람들에게도 주택 대출을 마구 내줬습니다. 신용이 낮은 사람에게 나간 이런 대출을 <b>서브프라임 대출</b>이라고 해요. 서브(sub)는 “아래”, 프라임(prime)은 “우량”이라는 뜻이니, 말 그대로 우량 아래 등급의 대출이에요.</p>'
 +'<p>문제는 거기서 끝나지 않았어요. 은행들은 이 대출들을 수천 개씩 묶어 “안전한 금융상품”이라는 이름으로 전 세계 투자자들에게 팔았습니다. 대출이 부실해져도 위험은 남에게 넘어가고, 은행은 수수료만 챙기는 구조였죠.</p>'
 +'<div class="analogy"><b>비유로 이해하기</b><br>상한 우유를 여기저기 섞어 팔면, 어디까지 상했는지 아무도 모르게 돼요. 2008년의 금융상품이 딱 그랬어요. 위험한 대출이 섞인 상품이 온 세상에 퍼져 있어서, 집값이 떨어지자 모두가 동시에 흔들렸습니다.</div></div>'
 +'<div class="card"><h3>2. 2008년 가을 — 은행이 무너지고, 세금이 투입되다</h3><p>집값이 떨어지기 시작하자 대출을 못 갚는 사람이 급증했고, 그 대출을 묶어 만든 상품의 가치도 무너졌어요. <b>2008년 9월 15일</b>, 158년 역사의 대형 투자은행 <b>리먼브라더스</b>가 파산했습니다. 파산 규모는 약 6,390억 달러로, 미국 역사상 최대였어요. 다른 은행들도 줄줄이 위기에 빠지자 금융 시스템 전체가 멈출 수 있다는 공포가 퍼졌습니다.</p>'
 +'<p>정부는 결국 세금으로 은행들을 살리는 <b>구제금융</b>에 나섰어요. 대표 프로그램인 TARP만 해도 최대 <b>7,000억 달러</b> 규모였습니다. 감이 오도록 나눠 보면, 당시 미국 인구 약 3억 명으로 나눈 1인당 약 2,300달러예요. 집을 잃은 사람들은 분노했습니다. “대출을 마구 내주고 상품을 팔아 이익을 본 건 은행인데, 왜 세금으로 살려 주지? 우리는 집을 잃었는데 왜 아무도 안 살려 주지?”</p>'
 +'<p>1강에서 돈의 핵심은 신뢰라고 했죠. 2008년은 바로 그 신뢰가 무너진 해예요. 장부를 관리하던 은행도, 그 은행을 살린 정부도 믿기 어려워진 순간, “관리자 없이 작동하는 돈”이라는 아이디어가 비로소 사람들의 마음을 얻기 시작했습니다.</p></div>'
 +'<div class="card"><h3>3. 정체불명의 9페이지 — 백서</h3><p>바로 그 한복판인 <b>2008년 10월 31일</b>, 암호학자들이 모인 메일링 리스트에 짧은 논문 하나가 올라왔어요. 제목은 <b>“비트코인: 개인 간 전자화폐 시스템”</b>, 저자는 <b>사토시 나카모토</b>라는 가명의 인물(혹은 팀)이었습니다. 이런 기술 설계 문서를 <b>백서</b>(whitepaper)라고 불러요. 비트코인 백서는 단 9페이지예요.</p>'
 +'<p>논문의 핵심은 한 문장입니다. <b>“신뢰할 제3자(은행) 없이, 개인끼리 직접 주고받는 전자화폐가 가능하다.”</b> 그런데 디지털 돈에는 오랜 숙제가 있었어요. 바로 <b>이중지불</b> 문제예요.</p>'
 +'<div class="analogy"><b>이중지불, 쉽게 말하면</b><br>현금 만 원짜리는 건네면 내 손에서 사라져요. 그런데 디지털 파일은 복사할 수 있죠. 사진 파일을 복사해 두 사람에게 보내듯, 같은 디지털 돈을 두 번 쓰면 어떻게 막을까요? 지금까지는 은행 장부가 “이 돈은 이미 쓰였다”고 확인해 줬어요. 사토시의 답은 1강의 마을 장부였습니다. 모두가 같은 장부를 갖고 있으면, 이미 쓴 돈은 모두의 장부에 기록돼 있어 두 번째 사용이 거부돼요.</div>'
 +'<p>여기에 “장부에 새 페이지를 붙이는 일(채굴)에 실제 컴퓨터 연산이라는 비용을 들게 해서, 장부를 위조하려면 막대한 비용이 들게 만든다”는 장치가 더해졌어요. 채굴은 7강에서 자세히 배웁니다. 지금은 “복사할 수 있는 디지털 돈의 숙제를, 모두가 나눠 갖는 장부로 풀었다”만 기억하세요.</p></div>'
 +'<div class="card"><h3>4. 첫 블록에 새긴 신문 헤드라인</h3><p>약 두 달 뒤인 <b>2009년 1월 3일</b>, 사토시는 비트코인의 첫 블록인 <b>제네시스 블록</b>(genesis는 “창세기, 시작”이라는 뜻이에요)을 만들었어요. 그 안에 그날 영국 타임스 신문의 헤드라인을 그대로 새겨 넣었습니다.</p>'
 +'<div class="analogy"><b>“재무장관, 은행 구제금융 두 번째 조치 임박”</b><br>이 한 줄은 두 가지 역할을 해요. 첫째, 이 블록이 그 날짜 이전에 만들어질 수 없었다는 시간 증명. 둘째, 비트코인이 왜 태어났는지를 보여 주는 선언이에요. 첫 페이지에 “은행 구제금융”이라는 시대의 문장을 새긴 셈이죠.</div>'
 +'<p>참고로 이 첫 블록의 보상은 50 BTC였어요. 이후 약 4년마다 보상이 절반으로 줄어드는 <b>반감기</b>를 거치며 25, 12.5, 6.25를 거쳐 2024년에는 3.125 BTC가 됐습니다. 발행량이 2,100만 개로 수렴하는 구조인데, 다음 강의인 3강에서 제대로 다뤄요.</p></div>'
 +'<div class="card"><h3>5. 사토시는 사라졌다 — 주인 없는 돈</h3><p>사토시는 2010년쯤 “다른 일을 하러 간다”는 말을 남기고 조용히 사라졌어요. 정체는 지금까지 밝혀지지 않았습니다. 개인인지 팀인지, 어느 나라 사람인지도 몰라요.</p>'
 +'<p>이 “주인 없음”은 비트코인의 가장 큰 특징 중 하나예요. CEO가 경영 실수를 할 일도, 회사가 망해서 서비스가 종료될 일도, 창업자가 규칙을 마음대로 바꿀 일도 없습니다. 규칙은 코드에 적혀 있고, 바꾸려면 전 세계 참여자 다수가 동의해야 해요. 반대로 문제가 생겨도 책임지고 고쳐 줄 본사가 없다는 뜻이기도 합니다. 그래서 비트코인을 이해한다는 건, 회사를 분석하는 게 아니라 <b>규칙과 네트워크를 이해하는 것</b>에 가까워요.</p></div>'
 +'<div class="card"><h3>6. 왜 이 배경이 투자에도 중요할까요</h3><p>비트코인을 사는 사람들은 저마다 이유가 다르지만, 핵심 주장 중 하나는 탄생 배경과 이어져 있어요. “정부와 은행이 돈을 늘리고 구제금융을 반복하는 세상에서, 발행량이 정해져 있고 누구도 동결할 수 없는 자산이 필요하다”는 거예요. 이 성질을 <b>검열 저항성</b>이라고 해요. 쉽게 말해, 누가 막으려 해도 거래를 막기 어렵다는 뜻입니다.</p>'
 +'<p>물론 비판도 있어요. 가격 변동이 너무 크고, 범죄에 쓰일 수 있으며, 전기를 많이 쓴다는 지적이죠. 이 강의는 어느 한쪽 편을 들지 않아요. 둘째마당에서 달러 체제와 비트코인의 자리를, 12강에서 위험과 비판을 정면으로 다룰게요. 오늘은 딱 하나만 가져가세요. <b>비트코인은 기술 자랑이 아니라, 2008년의 신뢰 붕괴에 대한 답으로 태어났다</b>는 것.</p></div>'
 +'<div class="card"><h3>영상으로 한 번 더</h3><p>2008년 위기가 어떻게 번졌는지, 쉬운 말로 따라가는 영어 영상이에요. 자막을 켜고 보세요.</p>'+videoHtml('dSOmfASc6Ng','How One Bad Loan Broke the World in 2008','https://www.youtube.com/watch?v=dSOmfASc6Ng','assets/yt-lesson2.jpg')+'</div>'
 +'<div class="summary"><h3 style="margin:0">핵심 정리 3줄</h3><ol><li>2008년 금융위기로 은행과 정부에 대한 신뢰가 무너졌고, 7,000억 달러 규모의 구제금융이 분노를 키웠다.</li><li>2008년 10월 31일, 사토시 나카모토가 은행 없는 전자화폐의 설계도인 9페이지 백서를 공개해 이중지불 문제를 공개 장부로 풀었다.</li><li>2009년 1월 3일 제네시스 블록에는 구제금융 헤드라인이 새겨졌고, 사토시는 사라져 비트코인은 주인 없는 돈이 됐다.</li></ol></div>'
 +'<div class="card"><h3>확인 퀴즈</h3><p>답을 눌러 보세요. 틀린 문제는 복습의 오답 노트에 모여요.</p>'+quizHtml('l2')+'</div>'
 +recCard(['saylor','andreas'])
 +'<div class="next"><b>다음 시간 예고 — 3강. 발행량 2,100만 개와 반감기</b><p>왜 하필 2,100만 개일까요? 4년마다 찾아오는 반감기가 가격 사이클과 어떻게 이어지는지 알아봐요. (준비 중)</p><button class="view-btn" onclick="show(\'courses\')">강의 목록으로 →</button></div>';
 return head
 +'<div class="card"><h3>Review quiz — Lesson 1</h3><p>A quick check on what stuck from last time. Missed questions collect in your notebook, so tap without pressure.</p>'+quizHtml('l2rev')+'</div>'
 +'<div class="qbox"><div class="k">Today’s question</div><p>Why was Bitcoin born<br>in 2008, of all years?</p></div>'
 +'<figure><img src="assets/crisis.jpg" alt="Protesters on Wall Street against bank bailouts in 2008"><figcaption>Wall Street, 2008: protesting bank bailouts. Bitcoin was born in exactly this moment, and this anger.</figcaption></figure>'
 +'<div class="card"><h3>1. Before the crisis — “house prices always rise”</h3><p>In the 2000s, U.S. house prices rose year after year. Banks concluded the collateral was safe and handed out mortgages even to people who could not really afford them. Loans to borrowers with weak credit are called <b>subprime loans</b> — sub means “below,” prime means “top quality,” so literally below-top-quality lending.</p>'
 +'<p>It did not stop there. Banks bundled thousands of these loans into products labeled safe and sold them to investors worldwide. If the loans went bad, the risk belonged to someone else; the bank kept the fees.</p>'
 +'<div class="analogy"><b>An analogy</b><br>Mix spoiled milk into everything, and soon no one knows what is safe to drink. The financial products of 2008 were like that: risky loans were mixed into products spread worldwide, so when house prices fell, everyone shook at once.</div></div>'
 +'<div class="card"><h3>2. Autumn 2008 — banks fall, taxpayers step in</h3><p>When house prices started falling, defaults surged and the bundled products collapsed in value. On <b>September 15, 2008</b>, <b>Lehman Brothers</b> — a 158-year-old investment bank — went bankrupt, at roughly $639 billion the largest bankruptcy in U.S. history. As other banks teetered, fear spread that the whole financial system might freeze.</p>'
 +'<p>Governments responded with taxpayer-funded <b>bailouts</b>. The flagship U.S. program, TARP, alone was authorized at up to <b>$700 billion</b>. To feel the scale: divided by the roughly 300 million people in the U.S. at the time, that is about $2,300 per person. People who had lost their homes were furious: “The banks made the loans, sold the products, and took the profits — why do our taxes save them, while no one saves us?”</p>'
 +'<p>In Lesson 1 we said money runs on trust. 2008 is the year that trust broke. When neither the banks managing the ledger nor the governments rescuing them felt trustworthy, the idea of money that works with no manager finally found an audience.</p></div>'
 +'<div class="card"><h3>3. A nine-page paper from no one — the whitepaper</h3><p>Right in the middle of it, on <b>October 31, 2008</b>, a short paper appeared on a cryptography mailing list: <b>“Bitcoin: A Peer-to-Peer Electronic Cash System,”</b> by a pseudonymous author (or team) called <b>Satoshi Nakamoto</b>. A design document like this is called a <b>whitepaper</b> — and Bitcoin’s is just nine pages.</p>'
 +'<p>Its core claim fits in one sentence: <b>electronic cash can move directly between people, with no trusted third party — no bank.</b> But digital money had an old homework problem: <b>double-spending</b>.</p>'
 +'<div class="analogy"><b>Double-spending, in plain words</b><br>A physical bill leaves your hand when you spend it. A digital file can be copied — so what stops someone from spending the same digital money twice, like sending the same photo to two people? Until then, a bank’s ledger confirmed “this money is already spent.” Satoshi’s answer was Lesson 1’s village ledger: if everyone holds the same ledger, spent money is recorded in everyone’s copy, and the second spend is rejected.</div>'
 +'<p>One more device was added: attaching a new page to the ledger (mining) costs real computer work, so forging the ledger becomes enormously expensive. Mining gets its own lesson later (Lesson 7). For now, remember one line: the copyable-money problem was solved with a ledger everyone shares.</p></div>'
 +'<div class="card"><h3>4. A headline carved into the first block</h3><p>About two months later, on <b>January 3, 2009</b>, Satoshi created Bitcoin’s first block — the <b>genesis block</b> (genesis means “the beginning”) — and embedded that day’s headline from The Times of London:</p>'
 +'<div class="analogy"><b>“Chancellor on brink of second bailout for banks”</b><br>The line does two jobs: it proves the block could not have been made before that date, and it declares why Bitcoin exists — the era’s defining sentence carved into page one.</div>'
 +'<p>That first block paid a reward of 50 BTC. Roughly every four years the reward halves — the <b>halving</b> — passing 25, 12.5, and 6.25, reaching 3.125 BTC in 2024. That is how supply converges on 21 million, and it is exactly what Lesson 3 covers next.</p></div>'
 +'<div class="card"><h3>5. Satoshi vanished — ownerless money</h3><p>Satoshi quietly disappeared around 2010, saying they had moved on to other things. Their identity remains unknown — we do not know if it was one person or a team, or even which country they were from.</p>'
 +'<p>This ownerlessness is one of Bitcoin’s defining traits. There is no CEO to make management mistakes, no company to go bankrupt and shut the service down, no founder who can rewrite the rules at will. The rules live in code, and changing them requires the worldwide network to agree. The flip side: there is also no headquarters responsible for fixing problems. Understanding Bitcoin is less like analyzing a company and more like <b>understanding rules and a network</b>.</p></div>'
 +'<div class="card"><h3>6. Why this background matters for investing too</h3><p>People buy bitcoin for many reasons, but one core argument grows straight out of this origin story: “In a world where governments and banks keep expanding money and repeating bailouts, we need an asset with fixed supply that no one can freeze.” That property is called <b>censorship resistance</b> — in plain words, transactions are hard for anyone to block.</p>'
 +'<p>The criticisms are real too: extreme price swings, use in crime, and heavy electricity consumption. This course does not take one side. Part 2 examines the dollar system and Bitcoin’s place in it, and Lesson 12 faces the risks and criticisms head-on. Take one thing from today: <b>Bitcoin was not born as a technology showcase, but as an answer to the collapse of trust in 2008.</b></p></div>'
 +'<div class="card"><h3>Watch it once more</h3><p>How the 2008 crisis spread, followed link by link in plain words.</p>'+videoHtml('dSOmfASc6Ng','How One Bad Loan Broke the World in 2008','https://www.youtube.com/watch?v=dSOmfASc6Ng','assets/yt-lesson2.jpg')+'</div>'
 +'<div class="summary"><h3 style="margin:0">Three-line summary</h3><ol><li>The 2008 crisis shattered trust in banks and governments, and bailouts of up to $700 billion fueled the anger.</li><li>On October 31, 2008, Satoshi Nakamoto published a nine-page blueprint for bank-free electronic cash, solving double-spending with a public ledger.</li><li>The genesis block of January 3, 2009 carries the bailout headline — and Satoshi vanished, leaving Bitcoin ownerless.</li></ol></div>'
 +'<div class="card"><h3>Check-up quiz</h3><p>Tap an answer. Missed questions collect in the Review notebook.</p>'+quizHtml('l2')+'</div>'
 +recCard(['saylor','andreas'])
 +'<div class="next"><b>Next time — Lesson 3. The 21 Million Cap and the Halving</b><p>Why 21 million? And how the halving every four years connects to price cycles. (Coming soon)</p><button class="view-btn" onclick="show(\'courses\')">Back to courses →</button></div>';
}
});
