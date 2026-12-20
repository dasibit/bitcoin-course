/* ============================================================
   curriculum.js — 전체 목차(마당·강의 제목)와 추천 무료 강의,
   그리고 강의 파일 등록소(registerLesson).

   강의 공개 규칙: assets/js/lessons/lesson-NN.js 파일이 index.html에
   등록되어 있으면 그 강의는 공개 상태입니다. 따로 켜고 끌
   플래그는 없습니다. 제목을 바꿀 때만 이 파일을 수정하세요.
   ============================================================ */
var LESSONS={},QUIZZES={},GLOSS=[];
function registerLesson(def){
 LESSONS[def.id]=def;
 (def.quizSets||[]).forEach(function(set){QUIZZES[set]=def.quizzes[set];});
 (def.glossary||[]).forEach(function(g){GLOSS.push(g);});
}
function openLessonIds(){
 return Object.keys(LESSONS).map(function(k){return Number(k);}).sort(function(a,b){return a-b;});
}
function lessonMetaById(id){
 var n=0;
 for(var pi=0;pi<PARTS.length;pi++){
  for(var li=0;li<PARTS[pi].lessons.length;li++){
   n++;
   if(n===id)return {part:PARTS[pi],partIndex:pi,lesson:PARTS[pi].lessons[li]};
  }
 }
 return null;
}
var PARTS=[
 {ko:['준비마당','비트코인을 만나기 전에'],en:['Prologue','Before You Meet Bitcoin'],img:'assets/hero.jpg',lessons:[
  {ko:'비트코인이란 무엇인가',en:'What Is Bitcoin?',rec:['khan','coinbase','binance']},
  {ko:'비트코인은 어떻게 태어났나 — 2008년 금융위기',en:'How Bitcoin Was Born — The 2008 Financial Crisis',rec:['saylor']},
  {ko:'발행량 2,100만 개와 반감기',en:'The 21 Million Cap and the Halving',rec:['binance']},
  {ko:'비트코인의 가격 사이클',en:"Bitcoin's Price Cycles"},
  {ko:'금·달러와 비트코인의 관계',en:'Bitcoin, Gold, and the Dollar',rec:['saylor']}]},
 {ko:['첫째마당','비트코인의 원리'],en:['Part 1','How Bitcoin Works'],img:'assets/network.jpg',lessons:[
  {ko:'블록체인이란 무엇인가',en:'What Is a Blockchain?',rec:['princeton','mit']},
  {ko:'채굴이란 무엇인가',en:'What Is Mining?',rec:['princeton']},
  {ko:'지갑, 개인키, 주소',en:'Wallets, Private Keys, and Addresses',rec:['coinbase']},
  {ko:'하드포크와 양자컴퓨터 걱정',en:'Hard Forks and the Quantum Question',rec:['mit']}]},
 {ko:['둘째마당','왜 비트코인이 중요한가'],en:['Part 2','Why Bitcoin Matters'],img:'assets/crisis.jpg',lessons:[
  {ko:'달러 패권은 어떻게 만들어졌나',en:'How Dollar Dominance Was Built',rec:['mit']},
  {ko:'미국 국채와 달러 체제의 문제',en:'U.S. Debt and the Strains of the Dollar System'},
  {ko:'탈달러 흐름과 비트코인의 자리',en:'De-dollarization and Bitcoin’s Place'},
  {ko:'비트코인 사상의 뿌리',en:'The Intellectual Roots of Bitcoin',rec:['andreas']}]},
 {ko:['셋째마당','투자 시작하기'],en:['Part 3','Getting Started'],lessons:[
  {ko:'거래소 계좌 개설과 보안',en:'Opening an Exchange Account, Safely',rec:['coinbase','binance']},
  {ko:'비트코인 ETF란 무엇인가',en:'What Is a Bitcoin ETF?'},
  {ko:'보관 방법 — 거래소 vs 개인 지갑',en:'Custody — Exchange vs. Your Own Wallet',rec:['andreas']},
  {ko:'투자 심리 다스리기',en:'Mastering Investor Psychology'}]},
 {ko:['넷째마당','세금과 규제'],en:['Part 4','Taxes and Regulation'],lessons:[
  {ko:'코인 세금 기초',en:'Crypto Tax Basics'},
  {ko:'국내외 규제 흐름',en:'Regulation at Home and Abroad',rec:['mit']}]},
 {ko:['다섯째마당','실전 투자 전략'],en:['Part 5','Practical Strategy'],lessons:[
  {ko:'분할 매수와 장기 보유',en:'Buying in Parts and Holding Long-Term'},
  {ko:'포트폴리오 짜기',en:'Building a Portfolio'},
  {ko:'내 투자 원칙 세우기',en:'Setting Your Own Investment Rules'}]},
 {ko:['여섯째마당','비트코인 너머'],en:['Part 6','Beyond Bitcoin'],lessons:[
  {ko:'이더리움',en:'Ethereum',rec:['binance']},
  {ko:'솔라나와 리플',en:'Solana and XRP'},
  {ko:'스테이블코인',en:'Stablecoins',rec:['coinbase']},
  {ko:'NFT와 자산 토큰화',en:'NFTs and Asset Tokenization',rec:['mit']}]}
];
var RECS={
 khan:{name:'Khan Academy',sub:{ko:'비트코인이란 무엇인가 · 영상',en:'Bitcoin: What is it? · Video'},url:'https://en.khanacademy.org/economics-finance-domain/core-finance/money-and-banking/bitcoin/v/bitcoin-what-is-it',c:'#d7ecd9',d:{ko:'가장 쉬운 입문 영상. 그림으로 설명해요.',en:'The gentlest first video, explained with drawings.'}},
 coinbase:{name:'Coinbase Learn',sub:{ko:'비트코인 기초 · 짧은 글',en:'Bitcoin basics · Short reads'},url:'https://www.coinbase.com/learn/crypto-basics/what-is-bitcoin',c:'#dbe7fb',d:{ko:'짧은 글로 읽는 기초 개념이에요.',en:'Plain-English basics in short articles.'}},
 binance:{name:'Binance Academy',sub:{ko:'개념부터 반감기까지',en:'Concepts to the halving'},url:'https://www.binance.info/en/academy/bitcoin',c:'#fde3c2',d:{ko:'단계별로 정리된 무료 아카데미예요.',en:'A free academy, step by step.'}},
 saylor:{name:'Saylor Academy',sub:{ko:'Bitcoin for Everybody · 12시간',en:'Bitcoin for Everybody · 12 hours'},url:'https://learn.saylor.org/course/PRDV151',c:'#fbd3d3',d:{ko:'초보자용 무료 과정, 수료증도 무료예요.',en:'Free beginner course with a free certificate.'}},
 princeton:{name:'Princeton · Coursera',sub:{ko:'기술 원리 대학 강의',en:'University course on the tech'},url:'https://www.coursera.org/learn/cryptocurrency',c:'#e6ddf7',d:{ko:'기술 원리를 제대로 파는 무료 강의예요.',en:'The rigorous free course on how it works.'}},
 mit:{name:'MIT OpenCourseWare',sub:{ko:'Blockchain and Money',en:'Blockchain and Money'},url:'https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/',c:'#fde3c2',d:{ko:'MIT 강의 전체가 무료 공개돼 있어요.',en:'The full MIT course, free to watch.'}},
 andreas:{name:'Andreas Antonopoulos',sub:{ko:'초보자를 위한 비트코인 · 유튜브',en:'Bitcoin for Beginners · YouTube'},url:'https://www.youtube.com/watch?v=UlKZ83REIkA',c:'#d7ecd9',d:{ko:'비트코인 교육의 대가의 대표 강연이에요.',en:'The classic talk by a leading Bitcoin educator.'}}
};
