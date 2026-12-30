/* ============================================================
   Lesson 6 — What Is a Blockchain? / 블록체인이란 무엇인가
   이 파일 하나가 6강 전체(본문·퀴즈·용어)입니다.
   ============================================================ */
registerLesson({
id:6,
quizSets:['l6rev','l6'],
quizzes:{
l6rev:{ko:[
 {q:'[복습] 비트코인이 “디지털 금”이라 불리는 가장 큰 이유는?',opts:['색깔이 금색이라서','발행량이 정해져 있어 누구도 마음대로 늘릴 수 없어서','정부가 보증해서','가격이 전혀 흔들리지 않아서'],a:1,exp:'금처럼 희소하고 어느 정부도 마음대로 더 찍어낼 수 없다는 점이 닮았어요. 다만 가격 흔들림은 금보다 훨씬 큽니다.'},
 {q:'[복습] 물가가 해마다 3%씩 오르면 서랍 속 100만 원의 구매력은 10년 뒤 대략 얼마가 되나요?',opts:['그대로 100만 원','약 74만 원어치','약 130만 원어치','0원'],a:1,exp:'100만 원을 1.03의 10제곱(약 1.34)으로 나누면 약 74만 원어치예요. 숫자는 그대로여도 살 수 있는 양은 줄어요.'},
 {q:'[복습] 달러가 강해지고 금리가 오르는 시기에 비트코인은 역사적으로 어땠나요?',opts:['항상 올랐다','대체로 약해지는 경향이 있었다','아무 관계가 없었다','정확히 반대로만 움직였다'],a:1,exp:'강한 달러는 보통 높은 금리와 함께 와서 위험자산에서 돈이 빠져나가기 쉬워요. 경향일 뿐 법칙은 아닙니다.'}],
en:[
 {q:'[Review] Why is Bitcoin called “digital gold”?',opts:['It is gold-colored','Its supply is fixed and no one can print more at will','Governments guarantee it','Its price never moves'],a:1,exp:'Like gold it is scarce and no government can create more at will — though its price swings far more than gold’s.'},
 {q:'[Review] If prices rise 3% a year, what does $1,000 in a drawer buy after 10 years?',opts:['Still $1,000 worth','About $740 worth','About $1,300 worth','Nothing'],a:1,exp:'$1,000 divided by 1.03^10 (about 1.34) is roughly $740 worth. The cash is unchanged; what it buys shrinks.'},
 {q:'[Review] When the dollar strengthens and rates rise, bitcoin has historically tended to…',opts:['Always rise','Weaken','Show no relation at all','Move in exact opposite lockstep'],a:1,exp:'A strong dollar usually comes with higher interest rates, which pull money out of risk assets. A tendency, not a law.'}]},
l6:{ko:[
 {q:'블록체인을 한 문장으로 가장 잘 설명한 것은?',opts:['은행이 혼자 보관하는 비밀 장부','거래 기록을 담은 블록들을 순서대로 연결해 모두가 나눠 갖는 장부','비트코인 가격이 적힌 표','새 코인을 찍어내는 기계'],a:1,exp:'블록체인은 거래 기록 묶음(블록)을 시간 순서로 사슬처럼 연결한 장부이고, 그 사본을 전 세계 컴퓨터들이 나눠 가져요.'},
 {q:'옛날 블록 속 거래 하나를 몰래 바꾸면 어떻게 되나요?',opts:['아무 일도 없다','그 블록의 해시가 달라져 뒤 블록들과 연결이 끊기고, 모두가 알아챈다','가격이 자동으로 오른다','은행이 대신 고쳐 준다'],a:1,exp:'해시는 내용의 지문이에요. 내용을 바꾸면 지문이 달라지고, 다음 블록이 기억하는 옛 지문과 어긋나 변조가 바로 드러나요.'},
 {q:'비트코인 거래가 블록에 들어간 뒤 시간이 지날수록 안전해지는 이유는?',opts:['은행이 보증해 줘서','그 위에 새 블록이 쌓일수록 기록을 되돌리는 데 드는 비용이 커져서','거래가 비밀이 돼서','수수료가 늘어나서'],a:1,exp:'뒤에 블록이 쌓일수록(컨펌이 늘수록) 그 기록을 바꾸려면 그만큼의 작업을 다시 해야 해 사실상 불가능해져요.'}],
en:[
 {q:'Which sentence best describes a blockchain?',opts:['A secret ledger kept by one bank','Blocks of transaction records linked in order, with copies shared by everyone','A table of bitcoin prices','A machine that prints new coins'],a:1,exp:'A blockchain is a ledger of blocks linked in time order, and computers around the world each keep a copy.'},
 {q:'What happens if someone secretly changes one old transaction in a block?',opts:['Nothing at all','That block’s hash changes, the link to later blocks breaks, and everyone can tell','The price rises automatically','A bank fixes it for them'],a:1,exp:'A hash is a fingerprint of the contents. Change the contents and the fingerprint no longer matches what the next block remembers.'},
 {q:'Why does a bitcoin payment get safer as time passes after it enters a block?',opts:['A bank guarantees it','Each new block stacked on top makes rewriting that record more costly','The payment becomes secret','The fee keeps growing'],a:1,exp:'More blocks on top (more confirmations) mean more work to redo, so reversing the payment quickly becomes practically impossible.'}]}
},
glossary:[
 {ko:'장부(원장)',en:'Ledger',dko:'누가 누구에게 얼마를 보냈는지 적어 둔 기록 책. 은행 장부는 은행이, 비트코인 장부는 모두가 나눠 가져요.',den:'The record book of who sent how much to whom. A bank keeps its ledger alone; Bitcoin’s is shared by everyone.'},
 {ko:'블록',en:'Block',dko:'거래 기록을 한 묶음으로 담은 상자. 비트코인은 약 10분마다 새 블록이 하나씩 생겨요.',den:'A box holding a batch of transaction records. Bitcoin adds a new block roughly every 10 minutes.'},
 {ko:'해시',en:'Hash',dko:'내용을 넣으면 나오는 고정 길이의 지문 같은 값. 내용이 한 글자만 바뀌어도 완전히 달라져요.',den:'A fixed-length fingerprint produced from some data. Change even one character and the fingerprint changes completely.'},
 {ko:'노드',en:'Node',dko:'블록체인 장부의 사본을 보관하고 규칙대로인지 검사하는 컴퓨터. 전 세계에 수만 대가 있어요.',den:'A computer that keeps a copy of the ledger and checks it follows the rules. There are tens of thousands worldwide.'},
 {ko:'이중지불',en:'Double spending',dko:'같은 돈을 두 번 쓰는 것. 디지털 돈이 풀어야 했던 가장 큰 문제이고, 블록체인이 그 답이에요.',den:'Spending the same money twice — the core problem digital money had to solve, and the blockchain is the answer.'},
 {ko:'컨펌(확인)',en:'Confirmation',dko:'내 거래가 든 블록 위에 새 블록이 몇 개 쌓였는지 세는 것. 많을수록 되돌리기 어려워요.',den:'How many blocks have been stacked on top of the block containing your payment. More means harder to reverse.'}
],
render:function(){
 var ko=LANG==='ko';
 var head='<div class="lec-head"><div class="k">'+(ko?'첫째마당 · 6강':'Part 1 · Lesson 6')+'</div><h1>'+(ko?'블록체인이란 무엇인가':'What Is a Blockchain?')+'</h1><p>'+(ko?'약 15분 · 첫째마당, 비트코인의 원리를 시작해요':'About 15 minutes · Part 1 begins: how Bitcoin works')+'</p></div>';
 if(ko)return head
 +'<div class="card"><h3>지난 시간 복습 퀴즈</h3><p>5강 금·달러와 비트코인의 관계를 기억하는지 가볍게 확인해요.</p>'+quizHtml('l6rev')+'</div>'
 +'<div class="qbox"><div class="k">오늘의 질문</div><p>은행이 없는데, 누가 거래 기록을 지키고<br>같은 돈을 두 번 쓰지 못하게 막을까요?</p></div>'
 +'<figure><img src="assets/network.jpg" alt="전 세계 컴퓨터들이 서로 연결된 비트코인 네트워크 그림"><figcaption>비트코인에는 본사도, 중앙 서버도 없어요. 전 세계 컴퓨터들이 같은 장부를 나눠 갖고 서로 검사합니다.</figcaption></figure>'
 +'<div class="card"><h3>1. 돈의 본질은 “장부”예요</h3><p>먼저 쉬운 말부터 정리해요. <b>장부</b>란 누가 누구에게 얼마를 보냈는지 적어 둔 기록 책입니다. 은행 계좌에 찍힌 잔액도 결국 은행 장부의 숫자예요. 내가 친구에게 1만 원을 보내면, 은행은 자기 장부에서 내 잔액을 1만 원 줄이고 친구 잔액을 1만 원 늘립니다. 실물 돈이 움직이는 게 아니라 기록이 바뀌는 거예요.</p>'
 +'<p>문제는 이 장부를 <b>한 곳에서만</b> 관리하면 그 관리자를 믿어야 한다는 점이에요. 은행이 기록을 잘못 적거나, 문을 닫거나, 내 계좌를 동결하면 나는 속수무책입니다. 2강에서 본 2008년 금융위기가 바로 그 신뢰가 흔들린 사건이었죠.</p>'
 +'<p>디지털 돈에는 또 하나의 큰 문제가 있어요. <b>이중지불</b>, 즉 같은 돈을 두 번 쓰는 것입니다. 사진 파일은 복사하면 두 장이 되듯이, 디지털 돈도 복사해서 두 사람에게 동시에 보낼 수 있으면 돈으로서 망가져요. 은행은 자기 장부 하나로 이걸 막아 왔습니다. 그렇다면 은행 없이, 누가 이중지불을 막을 수 있을까요? 비트코인의 답이 오늘의 주제, 블록체인입니다.</p></div>'
 +'<div class="card"><h3>2. 블록 — 거래를 담은 상자</h3><p><b>블록</b>은 거래 기록을 한 묶음으로 담은 상자예요. “A가 B에게 0.1 BTC”, “C가 D에게 0.05 BTC” 같은 거래 수천 건이 한 상자에 들어갑니다. 비트코인은 약 <b>10분마다</b> 새 블록이 하나씩 만들어져요. 2009년 첫 블록 이후 지금까지 쌓인 블록은 <b>90만 개를 훌쩍 넘습니다</b>.</p>'
 +'<div class="analogy"><b>비유로 이해하기</b><br>마을 사람들이 돈을 주고받는 기록을 공책에 적는다고 생각해 보세요. 한 페이지가 다 차면 다음 페이지로 넘어가죠. 블록은 그 공책의 한 페이지, 블록체인은 페이지가 순서대로 묶인 공책 전체예요. 다만 이 공책은 마을 사람 모두가 똑같은 사본을 한 권씩 갖고 있습니다.</div></div>'
 +'<div class="card"><h3>3. 해시 — 내용을 바꾸면 바로 티 나는 지문</h3><p>각 블록에는 <b>해시</b>라는 값이 붙어요. 해시는 내용을 넣으면 나오는 지문 같은 값으로, 내용이 한 글자만 바뀌어도 완전히 다른 값이 됩니다. 예를 들어 “철수가 영희에게 1 BTC”의 해시와 “철수가 영희에게 2 BTC”의 해시는 전혀 달라요. 그리고 중요한 규칙 하나: <b>새 블록은 바로 앞 블록의 해시를 함께 적어 둡니다</b>. 그래서 블록들이 사슬(chain)처럼 연결돼요. 블록 + 체인, 그래서 블록체인입니다.</p>'
 +'<p>이 구조 덕분에 옛 기록을 몰래 바꾸는 게 사실상 불가능해요. 100번째 블록의 거래 하나를 바꾸면 그 블록의 해시가 달라지고, 101번째 블록이 기억하는 “앞 블록의 해시”와 어긋납니다. 티를 안 내려면 101번째부터 지금까지의 모든 블록을 다시 만들어야 하는데, 그 사이에도 정직한 네트워크는 계속 새 블록을 쌓고 있어요. 따라잡는 것 자체가 막대한 비용이 듭니다. 왜 비용이 드는지는 다음 강의 채굴에서 자세히 봐요.</p></div>'
 +'<div class="card"><h3>4. 모두가 사본을 갖는다 — 노드</h3><p>이 장부의 사본을 보관하고 규칙을 검사하는 컴퓨터를 <b>노드</b>라고 해요. 전 세계에 수만 대의 노드가 있고, 누구나 노드를 돌릴 수 있습니다. 새 블록이 나오면 각 노드는 “거래가 규칙대로인가, 같은 돈을 두 번 쓰지 않았는가, 발행량 규칙을 지켰는가”를 스스로 검사하고, 통과한 블록만 자기 사본에 붙여요.</p>'
 +'<p>그래서 비트코인에는 “장부를 고칠 수 있는 관리자”가 없어요. 누군가 규칙을 어긴 블록을 만들어도 다른 노드들이 받아 주지 않으니 그 사본만 외톨이가 됩니다. 반대로 내 거래가 블록에 들어가고 그 위에 새 블록이 쌓일수록 기록은 단단해져요. 위에 쌓인 블록 수를 <b>컨펌</b>이라고 세는데, 큰 금액을 받을 때는 보통 6컨펌, 즉 약 1시간을 기다리면 되돌리기가 사실상 불가능하다고 봅니다.</p>'
 +'<div class="analogy"><b>숫자로 느껴 보기</b><br>은행 장부는 사본이 사실상 1곳(은행)에 있어요. 비트코인 장부는 수만 곳에 똑같이 있어요. 한 곳이 불타거나 거짓말을 해도 나머지가 진짜 기록을 지켜 줍니다. 대신 누구나 장부를 들여다볼 수 있어, 거래 내역 자체는 공개돼요. 이름 대신 주소만 적혀 있을 뿐입니다.</div></div>'
 +'<div class="card"><h3>5. 블록체인이 못 하는 것도 알아 두세요</h3><p>첫째, <b>되돌리기 버튼이 없어요</b>. 잘못된 주소로 보내면 은행처럼 취소해 줄 곳이 없습니다. 둘째, <b>느립니다</b>. 블록이 10분마다 생기고 한 블록에 담기는 거래 수에도 한계가 있어, 초당 수만 건을 처리하는 카드망과는 성격이 달라요. 셋째, <b>익명이 아니에요</b>. 주소 뒤에 누가 있는지는 안 적혀 있지만 거래 흐름은 누구나 추적할 수 있어 “가명”에 가깝습니다.</p>'
 +'<p>정리하면 블록체인은 마법이 아니라, “모두가 사본을 갖고, 지문으로 연결하고, 바꾸려면 막대한 비용이 드는 장부”예요. 이 장부 덕분에 은행 없이도 이중지불을 막을 수 있게 됐고, 그 위에 비트코인이라는 돈이 서 있습니다.</p></div>'
 +'<div class="card"><h3>영상으로 한 번 더</h3><p>블록체인이 어떻게 작동하는지 애니메이션으로 쉽게 풀어 주는 영어 영상이에요. 자막을 켜고 보세요.</p>'+videoHtml('SSo_EIwHSd4','How does a blockchain work - Simply Explained','https://www.youtube.com/watch?v=SSo_EIwHSd4','https://i.ytimg.com/vi/SSo_EIwHSd4/hqdefault.jpg')+'</div>'
 +'<div class="summary"><h3 style="margin:0">핵심 정리 3줄</h3><ol><li>블록체인은 거래 기록을 담은 블록을 시간 순서로 연결한 장부이고, 그 사본을 전 세계 노드 수만 대가 나눠 갖는다.</li><li>각 블록은 앞 블록의 해시(지문)를 품고 있어, 옛 기록을 바꾸면 연결이 끊겨 바로 드러나고 고치려면 막대한 비용이 든다.</li><li>이 구조가 은행 없이 이중지불을 막아 주지만, 거래는 공개되고 되돌릴 수 없으며 처리 속도는 느리다.</li></ol></div>'
 +'<div class="card"><h3>확인 퀴즈</h3><p>답을 눌러 보세요. 틀린 문제는 복습의 오답 노트에 모여요.</p>'+quizHtml('l6')+'</div>'
 +recCard(['princeton','mit'])
 +'<div class="next"><b>다음 시간 예고 — 7강. 채굴이란 무엇인가</b><p>새 블록은 누가, 왜 만들까요? 전기와 컴퓨터로 경쟁하는 채굴과 그 보상의 비밀을 알아봐요.</p><button class="view-btn" onclick="show(\'lec\',7)">7강 바로 보기 →</button></div>';
 return head
 +'<div class="card"><h3>Review quiz — Lesson 5</h3><p>A quick check on Bitcoin, gold, and the dollar.</p>'+quizHtml('l6rev')+'</div>'
 +'<div class="qbox"><div class="k">Today’s question</div><p>With no bank in charge, who guards the record<br>and stops the same money being spent twice?</p></div>'
 +'<figure><img src="assets/network.jpg" alt="Computers around the world connected in the Bitcoin network"><figcaption>Bitcoin has no headquarters and no central server. Computers worldwide share the same ledger and check each other.</figcaption></figure>'
 +'<div class="card"><h3>1. Money is really a ledger</h3><p>First, a plain-words definition. A <b>ledger</b> is the record book of who sent how much to whom. Your bank balance is just a number in your bank’s ledger. When you send a friend $10, the bank subtracts $10 from your line and adds $10 to your friend’s. No physical money moves — the record changes.</p>'
 +'<p>The catch: if one party keeps the only ledger, you must trust that party. If the bank misrecords, closes, or freezes your account, you are stuck. The 2008 crisis in Lesson 2 was exactly that trust breaking down.</p>'
 +'<p>Digital money has a second, deeper problem: <b>double spending</b> — spending the same money twice. A photo file can be copied; if digital cash could be copied and sent to two people at once, it would be worthless. Banks prevented this with their single ledger. So who can prevent it without a bank? Bitcoin’s answer is today’s topic: the blockchain.</p></div>'
 +'<div class="card"><h3>2. A block — a box of transactions</h3><p>A <b>block</b> is a box holding a batch of transaction records: “A sent B 0.1 BTC”, “C sent D 0.05 BTC”, thousands of them per box. Bitcoin creates a new block roughly every <b>10 minutes</b>, and since the first block in 2009, well over <b>900,000 blocks</b> have stacked up.</p>'
 +'<div class="analogy"><b>An analogy</b><br>Imagine a village writing every payment in a notebook. When a page fills up, they turn to the next page. A block is one page; the blockchain is the whole notebook, pages in order. The twist: every villager keeps an identical copy of the entire notebook.</div></div>'
 +'<div class="card"><h3>3. The hash — a fingerprint that betrays tampering</h3><p>Each block carries a <b>hash</b>: a fingerprint-like value computed from its contents. Change even one character and the fingerprint changes completely — “Alice sent Bob 1 BTC” and “Alice sent Bob 2 BTC” hash to entirely different values. And one key rule: <b>each new block writes down the hash of the block before it</b>. That is what links the blocks into a chain — block plus chain, blockchain.</p>'
 +'<p>This makes secretly rewriting history practically impossible. Change one transaction in block 100 and its hash changes, no longer matching what block 101 remembers. To hide the edit you would have to remake every block from 101 to today — while the honest network keeps stacking new blocks in the meantime. Catching up costs an enormous amount. Why it costs so much is next lesson’s topic: mining.</p></div>'
 +'<div class="card"><h3>4. Everyone holds a copy — nodes</h3><p>A computer that stores a copy of the ledger and checks the rules is called a <b>node</b>. There are tens of thousands of nodes worldwide, and anyone may run one. When a new block appears, each node checks for itself: are the transactions valid, is nothing spent twice, is the supply rule obeyed? Only blocks that pass get attached to its copy.</p>'
 +'<p>So Bitcoin has no administrator who can edit the ledger. A block that breaks the rules is simply rejected by other nodes, leaving that copy isolated. Meanwhile, once your payment is in a block, every block stacked on top makes it more solid. Those stacked blocks are counted as <b>confirmations</b>; for large payments, six confirmations — about an hour — is treated as practically irreversible.</p>'
 +'<div class="analogy"><b>Feel it in numbers</b><br>A bank ledger effectively lives in one place. Bitcoin’s ledger lives in tens of thousands of identical copies. If one burns down or lies, the rest preserve the true record. The trade-off: anyone can inspect the ledger, so transactions are public — recorded under addresses, not names.</div></div>'
 +'<div class="card"><h3>5. What a blockchain cannot do</h3><p>First, there is <b>no undo button</b>: send to the wrong address and no bank can cancel it for you. Second, it is <b>slow</b>: blocks arrive every 10 minutes and hold a limited number of transactions, unlike card networks handling tens of thousands per second. Third, it is <b>not anonymous</b>: names are absent, but anyone can trace the flow of funds, so it is closer to pseudonymous.</p>'
 +'<p>In short, a blockchain is not magic. It is a ledger everyone copies, linked by fingerprints, and expensive to rewrite. That ledger is what stops double spending without a bank — and Bitcoin the money stands on top of it.</p></div>'
 +'<div class="card"><h3>Watch it once more</h3><p>An animated, beginner-friendly explainer of how a blockchain works.</p>'+videoHtml('SSo_EIwHSd4','How does a blockchain work - Simply Explained','https://www.youtube.com/watch?v=SSo_EIwHSd4','https://i.ytimg.com/vi/SSo_EIwHSd4/hqdefault.jpg')+'</div>'
 +'<div class="summary"><h3 style="margin:0">Three-line summary</h3><ol><li>A blockchain is a ledger of blocks linked in time order, with copies held by tens of thousands of nodes worldwide.</li><li>Each block carries the previous block’s hash, so tampering with old records breaks the chain visibly and is hugely costly to hide.</li><li>This stops double spending without a bank — but transactions are public, irreversible, and slow to settle.</li></ol></div>'
 +'<div class="card"><h3>Check-up quiz</h3><p>Tap an answer. Missed questions collect in the Review notebook.</p>'+quizHtml('l6')+'</div>'
 +recCard(['princeton','mit'])
 +'<div class="next"><b>Next time — Lesson 7. What Is Mining?</b><p>Who creates new blocks, and why? The competition of electricity and computers, and the reward behind it.</p><button class="view-btn" onclick="show(\'lec\',7)">Open Lesson 7 →</button></div>';
}
});
