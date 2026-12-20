/* ============================================================
   Lesson 1 — What Is Bitcoin? / 비트코인이란 무엇인가
   이 파일 하나가 1강 전체(본문·퀴즈·용어)입니다.
   새 강의를 추가할 때는 이 파일을 복사해 번호와 내용만 바꾸고,
   index.html의 강의 목록에 <script> 한 줄을 등록하세요.
   등록되는 순간 강의가 자동으로 공개됩니다. (자세한 방법은 README.md)
   ============================================================ */
registerLesson({
id:1,
quizSets:['l1'],
quizzes:{
l1:{ko:[
 {q:'비트코인을 가장 잘 설명한 것은?',opts:['정부가 발행하는 디지털 화폐','중앙 관리자 없이 모두가 함께 유지하는 공개 장부 위의 디지털 돈','특정 회사의 주식','은행 예금의 다른 이름'],a:1,exp:'비트코인은 은행·정부 같은 중심 없이, 전 세계 참여자가 같은 장부를 나눠 갖고 검증하는 돈이에요.'},
 {q:'비트코인의 총 발행량은?',opts:['무제한','1억 개','2,100만 개','해마다 정부가 정한다'],a:2,exp:'처음부터 2,100만 개로 정해져 있고, 누구도 임의로 늘릴 수 없어요. 이 희소성이 핵심이에요.'},
 {q:'개인키를 잃어버리면 어떻게 되나요?',opts:['은행에 가면 재발급해 준다','고객센터가 복구해 준다','그 코인은 사실상 영원히 움직일 수 없다','자동으로 새 지갑으로 옮겨진다'],a:2,exp:'관리자가 없으니 재발급해 줄 곳도 없어요. 그래서 보관 방법이 투자만큼 중요합니다(16강).'}],
en:[
 {q:'Which best describes Bitcoin?',opts:['Digital currency issued by a government','Digital money on a public ledger maintained by everyone, with no central operator','Shares in a specific company','Another name for a bank deposit'],a:1,exp:'Bitcoin has no bank or government at the center — participants worldwide share and verify the same ledger.'},
 {q:'How many bitcoin will ever exist?',opts:['Unlimited','100 million','21 million','Decided yearly by governments'],a:2,exp:'The cap was fixed at 21 million from the start, and no one can raise it. That scarcity is the point.'},
 {q:'What happens if you lose your private key?',opts:['A bank reissues it','Customer support recovers it','Those coins can effectively never move again','They move to a new wallet automatically'],a:2,exp:'With no operator, there is no one to reissue anything — custody matters as much as buying (Lesson 16).'}]}
},
glossary:[
 {ko:'블록체인',en:'Blockchain',dko:'거래 기록을 블록 단위로 묶어 사슬처럼 이어 붙인 공개 장부. 모두가 같은 복사본을 갖고 있어요.',den:'A public ledger of transactions bundled into blocks and chained together; everyone holds the same copy.'},
 {ko:'탈중앙화',en:'Decentralization',dko:'은행이나 회사 같은 중심 관리자 없이, 참여자 전체가 규칙을 지키는 구조.',den:'A structure with no central operator — all participants uphold the rules together.'},
 {ko:'개인키',en:'Private key',dko:'내 코인을 움직일 수 있는 비밀 열쇠. 잃어버리면 코인도 잃고, 남이 알면 남이 가져가요.',den:'The secret key that moves your coins. Lose it and the coins are gone; share it and they can be taken.'},
 {ko:'채굴',en:'Mining',dko:'컴퓨터 연산으로 거래를 검증하고 새 블록을 장부에 붙이는 일. 대가로 새 비트코인이 나와요.',den:'Verifying transactions and adding new blocks through computation, rewarded with new bitcoin.'},
 {ko:'반감기',en:'Halving',dko:'약 4년마다 새로 나오는 비트코인 양이 절반으로 줄어드는 이벤트.',den:'Roughly every four years, the rate of new bitcoin issuance is cut in half.'},
 {ko:'사토시',en:'Satoshi (sat)',dko:'비트코인의 가장 작은 단위이자, 비트코인을 만든 사람의 가명이기도 해요. 1 BTC = 1억 사토시.',den:'The smallest unit of bitcoin — and the pseudonym of its creator. 1 BTC = 100 million sats.'}
],
render:function(){
 var ko=LANG==='ko';
 var head='<div class="lec-head"><div class="k">'+(ko?'준비마당 · 1강':'Prologue · Lesson 1')+'</div><h1>'+(ko?'비트코인이란 무엇인가':'What Is Bitcoin?')+'</h1><p>'+(ko?'약 15분 · 지식 없이 시작해도 돼요 · 용어는 나올 때마다 쉬운 말로 풀어요':'About 15 minutes · no background needed · every term explained in plain words')+'</p></div>';
 if(ko)return head
 +'<div class="card"><h3>지난 시간 복습</h3><p>오늘이 첫 강의라 복습할 지난 시간이 없어요. 대신 아래 질문 하나만 머릿속에 담고 천천히 읽어 보세요. 다음 강의부터는 이 자리에 지난 시간 복습 퀴즈 3문제가 나옵니다. 틀려도 괜찮아요. 복습은 외우는 게 아니라, 다시 만나서 익숙해지는 과정이니까요.</p></div>'
 +'<div class="qbox"><div class="k">오늘의 질문</div><p>은행도, 정부도 없는데<br>돈이 어떻게 믿을 만할 수 있을까요?</p></div>'
 +'<figure><img src="assets/hero.jpg" alt="금 덩어리 옆에 놓인 비트코인 기념 주화"><figcaption>사진 속 동전은 기념품이에요. 실제 비트코인은 손에 잡히는 물건이 아니라, 전 세계 컴퓨터에 복사된 장부 속 기록입니다. 이 한 문장이 오늘 강의의 절반이에요.</figcaption></figure>'
 +'<div class="card"><h3>1. 먼저, 돈이란 무엇일까요</h3><p>지갑 속 만 원짜리 지폐를 떠올려 보세요. 종이 자체의 값은 만 원에 한참 못 미쳐요. 그런데도 편의점에서 물건을 살 수 있는 이유는 단 하나, <b>모두가 “이건 만 원이야”라고 믿고 받아 주기 때문</b>입니다. 돈의 핵심은 종이가 아니라 <b>신뢰</b>예요.</p>'
 +'<p>그럼 통장 속 돈은 어떨까요? 은행 앱에 찍힌 “잔고 1,000,000원”은 현금이 아니라 <b>은행 장부에 적힌 숫자</b>예요. 친구에게 3만 원을 보내면, 실제로 지폐가 이동하는 게 아니라 은행이 장부에서 내 숫자를 3만 줄이고 친구 숫자를 3만 늘립니다. 즉 오늘날 돈의 대부분은 <b>누군가의 장부 속 기록</b>이고, 그 장부를 은행과 정부가 대신 관리하며 보증해 왔어요.</p>'
 +'<div class="analogy"><b>한 줄로 정리하면</b><br>돈 = 모두가 믿는 장부 속 기록. 지금까지는 그 장부를 은행 한 곳이 독점 관리했어요.</div>'
 +'<p>비트코인은 여기서 질문을 던집니다. <b>“장부를 은행 한 곳이 아니라, 모두가 나눠 갖고 서로 검증하면 어떨까?”</b> 이 질문에 대한 답이 비트코인 전체예요.</p></div>'
 +'<div class="card"><h3>2. 은행 장부, 무엇이 아쉬울까요</h3><p>은행이 나쁘다는 얘기가 아니에요. 다만 장부를 한 곳이 관리하면 구조적으로 이런 일이 생깁니다.</p>'
 +'<p>첫째, <b>시간과 국경의 벽</b>이에요. 해외에 사는 가족에게 돈을 보내면 수수료가 붙고, 주말이 끼면 며칠씩 걸리기도 해요. 둘째, <b>내 돈인데 내 마음대로 못 쓰는 경우</b>가 있어요. 계좌가 동결되거나, 은행이 문을 닫으면 예금자 보호 한도(우리나라는 1인당 1억 원) 밖의 돈은 위험해집니다. 셋째, <b>돈의 양을 누군가 늘릴 수 있다</b>는 점이에요. 중앙은행이 돈을 많이 풀면 물가가 오르고, 내 통장 숫자는 그대로인데 살 수 있는 물건은 줄어듭니다. 이걸 <b>인플레이션</b>, 즉 돈의 가치가 조금씩 녹는 현상이라고 해요. 10년 전 5천 원이던 점심이 지금 1만 원인 이유 중 하나예요.</p>'
 +'<p>그래서 “관리자 없이, 규칙이 처음부터 정해져 있고, 누구도 마음대로 바꿀 수 없는 돈”을 만들 수 있을까 하는 시도가 오랫동안 이어졌고, 그중 처음으로 제대로 작동한 것이 비트코인입니다.</p></div>'
 +'<div class="card"><h3>3. 마을 장부 비유 — 블록체인과 탈중앙화</h3><div class="analogy"><b>비유로 이해하기</b><br>마을 사람들 모두가 똑같은 장부 사본을 한 권씩 갖고 있다고 상상해 보세요. 누가 누구에게 얼마를 보낼 때마다 마을 광장에서 큰 소리로 알리고, 모두가 자기 장부에 똑같이 적습니다. 누군가 몰래 자기 장부만 고쳐서 “나는 부자야”라고 우겨도, 나머지 모두의 장부와 다르기 때문에 금방 들통나요. 장부를 속이려면 마을 사람 절반 이상의 장부를 동시에 고쳐야 하는데, 그건 사실상 불가능합니다.</div>'
 +'<p>비트코인이 딱 이 구조예요. 여기서 용어 두 개만 익히면 됩니다.</p>'
 +'<p><b>블록체인</b> — 거래 기록을 일정 시간 모아 한 페이지처럼 묶은 것을 <b>블록</b>이라 하고, 그 페이지들이 시간 순서대로 사슬처럼 이어진 장부 전체를 블록체인이라고 해요. 비트코인은 약 10분마다 새 페이지(블록)가 한 장씩 붙습니다. 한 번 붙은 페이지는 사실상 고칠 수 없어요.</p>'
 +'<p><b>탈중앙화</b> — 중심 관리자 없이 참여자 전체가 장부를 나눠 갖고 검증하는 구조예요. 비트코인 장부는 전 세계 수만 대의 컴퓨터가 똑같은 복사본을 보관하고 있어요. 그래서 어느 한 나라, 한 회사가 꺼 버릴 수 없고, 은행 영업시간이나 국경 없이 인터넷만 있으면 누구나 참여할 수 있습니다.</p>'
 +'<figure><img src="assets/network.jpg" alt="중앙의 비트코인과 연결된 컴퓨터 네트워크 일러스트"><figcaption>중심 서버 하나가 아니라, 서로 연결된 참여자 전체가 장부를 유지하는 구조예요.</figcaption></figure></div>'
 +'<div class="card"><h3>4. 실제 사례로 보기 — 해외 송금과 피자 두 판</h3><p>해외에 있는 친구에게 10만 원어치를 보낸다고 해 볼게요. 은행 송금은 계좌 정보, 수수료, 환전, 영업일을 거쳐야 하지만, 비트코인은 친구의 <b>주소</b>(계좌번호 같은 문자열)만 알면 바로 보낼 수 있어요. 약 10분 뒤 새 블록에 기록되면 전 세계 장부에 확정됩니다. 금액이 10만 원이든 100억 원이든 절차는 똑같아요. 물론 가격 변동이 크고 수수료도 상황에 따라 달라서, 지금 당장 송금 수단으로 완벽하다는 뜻은 아니에요. 다만 “관리자의 허락 없이 전 세계로 가치를 보낼 수 있다”는 것 자체가 이전에는 없던 일입니다.</p>'
 +'<p>유명한 사례도 하나 알아 두세요. 2010년 5월 22일, 한 프로그래머가 피자 두 판을 사고 <b>10,000 BTC</b>를 지불했어요. 비트코인으로 실제 물건을 산 첫 거래로 기록됐죠. 그때 10,000 BTC는 약 41달러어치였어요. 지금 값으로는 상상하기 어려운 금액이니, 그만큼 비트코인의 가치가 15년 동안 크게 변했다는 뜻이기도 하고, 반대로 그만큼 가격 변동이 극심하다는 경고이기도 해요. 이 날은 지금도 “비트코인 피자 데이”로 기념됩니다.</p></div>'
 +'<div class="card"><h3>5. 2,100만 개와 사토시 — 희소성과 단위</h3><p>비트코인의 총 발행량은 처음부터 <b>2,100만 개</b>로 정해져 있어요. 대통령도, 회사도, 개발자도 이 숫자를 마음대로 늘릴 수 없습니다. 금이 귀한 이유가 “땅속에 한정돼 있어서”라면, 비트코인은 “규칙으로 한정돼 있어서” 귀해요. 이걸 <b>희소성</b>이라고 부르고, 뒤 강의에서 “디지털 금”이라는 말과 함께 자세히 다룰게요.</p>'
 +'<p>“1개가 너무 비싸서 못 사요”라는 걱정은 안 해도 돼요. 1 BTC는 <b>1억 개의 사토시</b>(줄여서 sats)로 나뉩니다. 사토시는 비트코인을 만든 사람의 가명에서 따온 가장 작은 단위예요. 숫자로 예를 들어 볼게요. 만약 1 BTC가 1억 원이라면, 1만 원어치는 0.0001 BTC, 즉 10,000사토시예요. 5천 원짜리 커피 한 잔 값은 5,000사토시죠. 즉 만 원어치만 사는 것도, 커피 한 잔 값만 사는 것도 가능합니다.</p></div>'
 +'<div class="card"><h3>6. 지갑, 주소, 개인키 — 내 돈의 열쇠는 내가</h3><p>비트코인을 보관한다는 말은 동전을 금고에 넣는 게 아니에요. 장부 속 내 몫을 움직일 수 있는 <b>열쇠</b>를 보관하는 거예요. 용어 세 개를 구분해 보세요.</p>'
 +'<p><b>주소</b>는 계좌번호예요. 남에게 알려 줘도 되고, 이 주소로 돈을 받을 수 있어요. <b>개인키</b>는 비밀번호이자 도장이에요. 이걸 가진 사람만이 그 주소의 코인을 보낼 수 있어요. <b>지갑</b>은 주소와 개인키를 관리해 주는 앱이나 장치예요. 은행 예금과 가장 큰 차이는, 개인키를 내가 직접 가질 수 있다는 점입니다. 은행이 망해도, 계좌가 동결돼도 내 열쇠는 내 손에 있어요.</p>'
 +'<div class="analogy"><b>대신 책임도 내 몫이에요</b><br>개인키를 잃어버리면 되찾아 줄 고객센터가 없어요. 반대로 남이 내 개인키를 알면 남이 내 코인을 가져갈 수 있어요. 그래서 보관 방법은 사는 것만큼 중요하고, 16강에서 제대로 배웁니다. 지금은 “열쇠를 내가 갖는 돈”이라는 것만 기억하세요.</div></div>'
 +'<div class="card"><h3>7. 흔한 오해 세 가지</h3><p>첫째, <b>비트코인은 동전이 아니에요.</b> 사진 속 동전은 기념품이고, 실체는 장부 기록입니다. 둘째, <b>비트코인 회사는 없어요.</b> 주식처럼 본사가 실적을 내는 구조가 아니라, 규칙과 네트워크만 존재해요. 셋째, <b>완전한 익명은 아니에요.</b> 이름 대신 주소가 쓰이지만 모든 거래가 공개 장부에 남기 때문에, 오히려 추적이 가능한 면도 있어요. 이걸 “가명성”이라고 합니다.</p>'
 +'<p>그럼 이런 돈은 왜 하필 2008년 금융위기 직후에 등장했을까요? 그 배경을 알면 비트코인을 왜 “디지털 금”이라 부르는지, 왜 사람들이 열광하고 또 비판하는지가 보이기 시작해요. 다음 강의 이야기예요.</p></div>'
 +'<div class="card"><h3>영상으로 한 번 더</h3><p>비트코인 교육자 안드레아스 안토노풀로스의 대표 강연이에요. 자막을 켜고 보면 오늘 배운 내용이 그대로 나옵니다.</p>'+videoHtml('UlKZ83REIkA','Bitcoin for Beginners: Bitcoin Explained in Simple Terms','https://www.youtube.com/watch?v=UlKZ83REIkA','assets/yt-lesson1.jpg')+'</div>'
 +'<div class="summary"><h3 style="margin:0">핵심 정리 3줄</h3><ol><li>돈은 모두가 믿는 장부 속 기록이고, 비트코인은 그 장부를 은행 대신 전 세계 참여자가 나눠 갖고 검증하는 디지털 돈이다.</li><li>총 발행량은 2,100만 개로 정해져 있어 누구도 임의로 늘릴 수 없고, 1 BTC는 1억 사토시로 쪼개 살 수 있다.</li><li>개인키라는 열쇠를 내가 직접 갖는 만큼 자유롭지만, 잃으면 되찾을 수 없다.</li></ol></div>'
 +'<div class="card"><h3>확인 퀴즈</h3><p>답을 눌러 보세요. 바로 정답과 해설이 나오고, 틀린 문제는 복습의 오답 노트에 모여요.</p>'+quizHtml('l1')+'</div>'
 +recCard(['khan','coinbase','binance'])
 +'<div class="next"><b>다음 시간 예고 — 2강. 비트코인은 어떻게 태어났나</b><p>2008년 금융위기와, 정체불명의 사토시 나카모토가 남긴 9페이지짜리 논문 이야기예요.</p><button class="view-btn" onclick="show(\'lec\',2)">2강으로 가기 →</button></div>';
 return head
 +'<div class="card"><h3>Review of last time</h3><p>This is the first lesson, so there is nothing to review yet. Keep the question below in mind and read slowly. From Lesson 2 on, this spot holds a 3-question review quiz. Getting one wrong is fine — review is not memorizing, it is meeting the idea again until it feels familiar.</p></div>'
 +'<div class="qbox"><div class="k">Today’s question</div><p>With no bank and no government,<br>how can money be trustworthy?</p></div>'
 +'<figure><img src="assets/hero.jpg" alt="A physical Bitcoin token beside gold nuggets"><figcaption>The coin in the photo is a souvenir. Real bitcoin is not an object — it is a record in a ledger copied across computers worldwide. That one sentence is half of today’s lesson.</figcaption></figure>'
 +'<div class="card"><h3>1. First, what is money?</h3><p>Picture a banknote in your wallet. The paper itself is worth far less than its face value, yet it buys things for one reason: <b>everyone trusts and accepts it</b>. Money runs on <b>trust</b>, not paper.</p>'
 +'<p>What about money in a bank account? The balance in your banking app is not cash — it is <b>a number in the bank’s ledger</b>. When you send a friend $30, no bills move; the bank subtracts 30 from your number and adds 30 to theirs. Most money today is <b>a record in someone’s ledger</b>, and banks and governments have managed and guaranteed that ledger for us.</p>'
 +'<div class="analogy"><b>In one line</b><br>Money is a record in a ledger everyone trusts. Until now, one bank managed that ledger alone.</div>'
 +'<p>Bitcoin asks a different question: <b>“What if everyone held a copy of the ledger and verified it together, instead of one bank holding it?”</b> The answer to that question is Bitcoin itself.</p></div>'
 +'<div class="card"><h3>2. What is limiting about a bank’s ledger?</h3><p>This is not about banks being bad. But when one party manages the ledger, some things follow structurally.</p>'
 +'<p>First, <b>walls of time and borders</b>: sending money to family abroad means fees, currency conversion, and sometimes days of waiting over a weekend. Second, <b>your money is not always yours to use</b>: accounts can be frozen, and if a bank fails, deposits above the insurance limit are at risk. Third, <b>someone can increase the amount of money</b>. When a central bank creates a lot of it, prices rise and your balance buys less even though the number is unchanged. That slow melting of money’s value is <b>inflation</b> — one reason lunch that cost $5 a decade ago costs $10 now.</p>'
 +'<p>So people long tried to build money with no manager, rules fixed from the start, that no one could change at will. Bitcoin was the first attempt that truly worked.</p></div>'
 +'<div class="card"><h3>3. The village ledger — blockchain and decentralization</h3><div class="analogy"><b>An analogy</b><br>Imagine everyone in a village keeps an identical copy of the same ledger book. Whenever someone pays another person, it is announced in the village square and everyone writes it down. If one person secretly alters their copy to claim “I am rich,” it no longer matches everyone else’s — and the forgery is obvious. To cheat, you would have to rewrite more than half the village’s books at once, which is practically impossible.</div>'
 +'<p>Bitcoin works exactly like this. Two terms are enough for now.</p>'
 +'<p><b>Blockchain</b> — transactions gathered over a period are bundled into a page called a <b>block</b>, and those pages chained together in time order form the ledger. Bitcoin adds a new page roughly every 10 minutes, and a page once added is effectively impossible to rewrite.</p>'
 +'<p><b>Decentralization</b> — a structure with no central operator, where all participants share and verify the ledger. Tens of thousands of computers worldwide keep identical copies of Bitcoin’s ledger, so no single country or company can switch it off, and anyone with an internet connection can take part — no banking hours, no borders.</p>'
 +'<figure><img src="assets/network.jpg" alt="Illustration of a Bitcoin connected to a network of computers"><figcaption>Not one central server, but the whole network of participants maintaining the ledger together.</figcaption></figure></div>'
 +'<div class="card"><h3>4. Real examples — sending abroad, and two pizzas</h3><p>Say you want to send $100 worth to a friend overseas. A bank transfer needs account details, fees, conversion, and business days. With Bitcoin, you only need your friend’s <b>address</b> — a string like an account number — and about 10 minutes later the payment is recorded in a new block, final in ledgers worldwide. The procedure is identical whether you send $100 or $100 million. Price swings and variable fees mean it is not a perfect payment tool today, but “sending value worldwide without a manager’s permission” was simply impossible before.</p>'
 +'<p>One famous story is worth knowing. On May 22, 2010, a programmer paid <b>10,000 BTC</b> for two pizzas — the first recorded purchase of a real item with bitcoin, worth about $41 at the time. At today’s prices that sum is hard to imagine, which tells you both how much Bitcoin’s value grew over 15 years and how extreme its swings can be. The day is still celebrated as “Bitcoin Pizza Day.”</p></div>'
 +'<div class="card"><h3>5. 21 million and satoshis — scarcity and units</h3><p>Bitcoin’s total supply was fixed from the start at <b>21 million</b>. No president, company, or developer can raise that number at will. Gold is precious because it is limited in the ground; bitcoin is limited by rules. That is <b>scarcity</b>, and we will return to it when we discuss the phrase “digital gold.”</p>'
 +'<p>And you never need to buy a whole coin. 1 BTC divides into <b>100 million satoshis</b> (sats for short), the smallest unit, named after Bitcoin’s creator. With numbers: if 1 BTC were $100,000, then $10 worth is 0.0001 BTC — 10,000 sats. A $5 coffee is 5,000 sats. Buying just a coffee’s worth is perfectly possible.</p></div>'
 +'<div class="card"><h3>6. Wallets, addresses, private keys — you hold the key</h3><p>“Holding” bitcoin does not mean putting coins in a safe. It means holding the <b>key</b> that can move your share in the ledger. Three terms to keep apart:</p>'
 +'<p>An <b>address</b> is like an account number — safe to share, and people can pay you at it. A <b>private key</b> is both password and signature stamp — only whoever holds it can send coins from that address. A <b>wallet</b> is the app or device that manages your addresses and keys. The biggest difference from a bank deposit: you can hold the private key yourself. If a bank fails or an account is frozen, your key is still in your hand.</p>'
 +'<div class="analogy"><b>The responsibility is yours too</b><br>Lose your private key and there is no customer support to recover it. If someone else learns it, they can take your coins. Custody matters as much as buying, and Lesson 16 covers it properly. For now, remember: this is money whose key you hold yourself.</div></div>'
 +'<div class="card"><h3>7. Three common misunderstandings</h3><p>First, <b>bitcoin is not a coin</b> — the metal disc in photos is a souvenir; the real thing is a ledger record. Second, <b>there is no Bitcoin company</b> — unlike a stock, there is no headquarters earning profits, only rules and a network. Third, <b>it is not fully anonymous</b> — addresses replace names, but every transaction stays in the public ledger, so activity can often be traced. That is called pseudonymity.</p>'
 +'<p>So why did this money appear right after the 2008 financial crisis? Understanding that background is how the phrases “digital gold,” the enthusiasm, and the criticism all start to make sense. That is the next lesson.</p></div>'
 +'<div class="card"><h3>Watch it once more</h3><p>The classic talk by Bitcoin educator Andreas Antonopoulos — it covers exactly what you just read.</p>'+videoHtml('UlKZ83REIkA','Bitcoin for Beginners: Bitcoin Explained in Simple Terms','https://www.youtube.com/watch?v=UlKZ83REIkA','assets/yt-lesson1.jpg')+'</div>'
 +'<div class="summary"><h3 style="margin:0">Three-line summary</h3><ol><li>Money is a record in a trusted ledger, and Bitcoin is digital money whose ledger is shared and verified by participants worldwide instead of a bank.</li><li>Supply is capped at 21 million and no one can raise it; 1 BTC splits into 100 million satoshis, so you can buy a tiny slice.</li><li>Holding your own private key means freedom — and no recovery if you lose it.</li></ol></div>'
 +'<div class="card"><h3>Check-up quiz</h3><p>Tap an answer for instant feedback. Missed questions collect in the Review notebook.</p>'+quizHtml('l1')+'</div>'
 +recCard(['khan','coinbase','binance'])
 +'<div class="next"><b>Next time — Lesson 2. How Bitcoin Was Born</b><p>The 2008 financial crisis, and the nine-page paper left by the unknown Satoshi Nakamoto.</p><button class="view-btn" onclick="show(\'lec\',2)">Go to Lesson 2 →</button></div>';
}
});
