// 행복호르몬 테스트. QR 맛보기(8문항)와 홈페이지 전체판(24문항)이 함께 쓰는 파일
// 아래 네 줄은 나만의 도즈업 루틴(routine/)에서도 함께 쓴다
const K=['D','O','S','E'],NAME={D:'도파민',O:'옥시토신',S:'세로토닌',E:'엔도르핀'};
const TIP={D:'이유와 목표를 먼저 말하고, 해낸 일은 바로 칭찬해 주세요.',O:'안부를 먼저 묻고, 부탁과 고마움은 구체적으로 표현해 주세요.',S:'바뀌는 일은 미리 알리고, 약속한 시간을 지켜 주세요.',E:'함께 웃되, 중요한 이야기를 할 때는 차분한 자리를 마련해 주세요.'};
const PAIR={"DD":["서로 불붙는 도전 짝꿍","목표가 맞으면 누구보다 빠르게 해냅니다.","둘 다 앞만 보다 지치거나, 이기려다 부딪힐 수 있습니다.","여기까지 온 것만으로도 대단해요. 오늘은 좀 쉬어요."],"DO":["이끌고 감싸는 든든한 짝꿍","한 사람은 길을 내고, 한 사람은 사람들을 챙깁니다.","한쪽은 결과를, 한쪽은 마음을 먼저 물어 서운해질 수 있습니다.","당신 덕분에 해냈어요. 정말 고마워요."],"DS":["시작하고 지켜내는 짝꿍","새로 시작하는 힘과 꾸준히 이어 가는 힘이 만납니다.","갑자기 바뀐 계획에 한쪽은 신나고, 한쪽은 긴장합니다.","바뀌는 게 있으면 미리 말할게요."],"DE":["신나게 달리는 활력 짝꿍","하고 싶은 일이 재미있는 일로 바뀝니다.","벌여 놓은 일이 많아 마무리가 늦어질 수 있습니다.","재미있게 하고, 이것 하나만 같이 끝내요."],"OO":["마음이 먼저 통하는 짝꿍","서로의 마음을 잘 헤아려 금세 가까워집니다.","상처 줄까 봐 싫은 것도 참고 넘기기 쉽습니다.","서운한 게 있으면 편하게 말해 줘요."],"OS":["오래갈수록 편안한 짝꿍","믿음과 꾸준함이 만나 시간이 갈수록 편안해집니다.","함께 있고 싶은 마음과 혼자만의 리듬이 어긋날 수 있습니다.","혼자 쉬고 싶을 땐 말해 줘요. 기다릴게요."],"OE":["어디서나 환영받는 짝꿍","한 사람은 마음을 열고, 한 사람은 웃음을 더합니다.","진지한 이야기를 농담으로 넘기면 마음이 상할 수 있습니다.","지금은 끝까지 들을게요. 천천히 말해 줘요."],"SS":["흔들리지 않는 단단한 짝꿍","약속과 생활 리듬이 잘 맞아 서로 편안합니다.","늘 하던 대로만 지내다 새로운 즐거움이 줄어들 수 있습니다.","이번 주엔 안 해본 것 하나만 같이 해봐요."],"SE":["쉼과 웃음을 나누는 짝꿍","고요함과 즐거움이 만나 서로에게 없는 것을 채워 줍니다.","한쪽은 조용히 쉬고 싶고, 한쪽은 나가서 놀고 싶습니다.","한 시간은 같이 놀고, 한 시간은 각자 쉬어요."],"EE":["웃음이 끊이지 않는 짝꿍","함께 있으면 힘든 일도 가볍게 넘깁니다.","힘든 속마음을 웃음으로 덮어 둘 수 있습니다.","농담 말고, 진짜 속마음이 궁금해요."]},WAY={"D":["인정","벌써 해냈어요? 역시 대단해요.",["해낸 일은 그 자리에서 알아봐 주세요.","이유와 목표를 먼저 말해 주세요.","방법은 스스로 고르게 맡겨 주세요."],"“그거 해서 뭐 해?” 하고 김을 빼는 말"],"O":["안부","밥은 먹었어요? 오늘 하루 어땠어요?",["용건보다 안부를 먼저 물어 주세요.","고마운 점은 구체적으로 말해 주세요.","지난번에 나눈 이야기를 기억해 주세요."],"“그게 왜 서운해?” 하고 마음을 따지는 말"],"S":["칭찬","늘 한결같아서 든든해요.",["꾸준히 해 온 일을 찾아 칭찬해 주세요.","바뀌는 일은 미리 알려 주세요.","약속한 시간을 지켜 주세요."],"“그냥 빨리 해” 하고 갑자기 재촉하는 말"],"E":["맞장구","정말 재밌어요! 그래서 어떻게 됐어요?",["함께 웃고 맞장구쳐 주세요.","산책이나 노래처럼 몸을 움직이는 일을 함께해 주세요.","중요한 이야기는 차분한 자리에서 따로 나눠 주세요."],"“좀 진지해 봐” 하고 흥을 꺾는 말"]},GROW={"D":["시작하는 힘을 지닌 분입니다. 마무리와 쉼을 더하면 오래갑니다.",["하나를 끝낸 뒤에 다음 일을 시작하기","해낸 일을 적고 스스로 칭찬하기","일정에 쉬는 시간을 먼저 적어 두기"]],"O":["사람을 잇는 힘을 지닌 분입니다. 나를 챙기는 시간을 더하면 오래갑니다.",["부탁을 받으면 하루 생각하고 답하기","하루 10분, 혼자만의 시간 갖기","서운한 일은 미루지 않고 부드럽게 말하기"]],"S":["꾸준히 지키는 힘을 지닌 분입니다. 작은 새로움을 더하면 하루가 넓어집니다.",["일주일에 하루는 계획을 비워 두기","안 가 본 길로 걸어 보기","계획이 바뀌면 숨을 고르고 할 일 하나만 정하기"]],"E":["분위기를 살리는 힘을 지닌 분입니다. 차분한 시간을 더하면 웃음이 깊어집니다.",["중요한 일은 먼저 적어 두기","피곤한 날에는 약속을 하나 줄이기","가까운 사람에게 속마음 한 가지 말하기"]]};
const FIT={D:'EOS',O:'SDE',S:'OED',E:'DSO'},FN=['말이 잘 통하는 짝','서로를 채워 주는 짝','알아 갈수록 좋아지는 짝']; // 서로 같은 답이 나오게 짝지음(D-E, O-S / D-O, S-E / D-S, O-E)
function mountQuiz(host,taste){
const root=host.attachShadow({mode:'open'}),$=i=>root.getElementById(i);
root.innerHTML=`<style>${taste?"":"#start .logo{display:none}#start,#quiz{min-height:calc(100svh - 96px)!important}"}
:host{display:block;color-scheme:light;--ink:#1b3429;--soft:#4a5d53;--deep:#1f3a2e;--hill:#4e7660;--leaf:#e2e9dc;--sky:#f6f4f0;--sun:#f0c36a;--line:#cfd9cf;--D:#b9502c;--O:#b5790f;--S:#2f7485;--E:#5d862d}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
:host{background:var(--sky);color:var(--ink);font:17px/1.75 'Haepaming Sans','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif;word-break:keep-all;overflow-wrap:break-word;overflow-x:clip;text-align:left}
h1,h2,h3,p,ul{margin:0}ul{padding:0;list-style:none}img,svg{display:block;max-width:100%;height:auto}
h1,h2{font-weight:800;letter-spacing:-.03em;line-height:1.3}h2{font-size:clamp(24px,6vw,32px)}h1,.big{font-size:clamp(32px,8.6vw,52px)}h3{font-size:19px;line-height:1.45}
:focus-visible{outline:3px solid var(--O);outline-offset:3px}[tabindex="-1"]:focus{outline:none}
.in{max-width:640px;margin:auto;padding-inline:22px}
.b{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:10px 26px;border:2px solid var(--deep);border-radius:8px;background:var(--deep);color:#fff;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}
.b.sun{background:var(--sun);border-color:var(--sun);color:var(--ink)}.b.line{background:none;color:inherit;border-color:currentColor}
.soft{color:var(--soft)}small,.small{font-size:14.5px;line-height:1.7}
/* 시작 */
#start{min-height:100svh;display:flex;flex-direction:column}
#start .in{padding-top:26px;width:100%}
.logo{display:flex;align-items:center;gap:10px;font-weight:800}.logo img{width:40px;height:40px;border-radius:50%}
#start .big{margin-top:clamp(24px,5vh,56px)}#start .in>p{margin-top:14px;font-size:18px;color:var(--soft)}
.scene{flex:1 0 210px;position:relative;overflow:hidden}.scene svg{position:absolute;inset:0;width:100%;height:100%;max-width:none}
.go{background:var(--deep);color:#dfe9e2;padding:22px 0 max(28px,env(safe-area-inset-bottom))}.go .b{width:100%}#start .go .in{padding-top:0}#start .go p{color:#dfe9e2;font-size:14.5px;margin-top:12px}
/* 문항 */
#quiz{min-height:100svh;display:flex;flex-direction:column}
#arc{width:100%;background:var(--sky)}
.qb{flex:1;background:#fff;padding:26px 0 32px}
.top{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:15px}
.top button{border:0;background:none;font:inherit;color:inherit;min-height:44px;padding:0 12px 0 0;cursor:pointer;text-decoration:underline;text-underline-offset:5px}
#q{min-height:2.7em;margin:10px 0 20px}
.opt{display:grid;gap:10px}.opt button{min-height:54px;text-align:left;padding:10px 18px;border:1.5px solid #9db09f;border-radius:8px;background:#fff;color:inherit;font:inherit;font-weight:500;cursor:pointer}
.opt button[aria-pressed=true]{background:var(--deep);border-color:var(--deep);color:#fff}
@media(hover:hover){.opt button:hover{border-color:var(--deep)}}
/* 결과 */
.rh{padding:30px 0 0;text-align:center}.rh h1{margin:6px 0 10px}
.rh{overflow:hidden}#field{width:100%;margin-top:6px;overflow:visible}
.plant{transform-origin:50% 100%;transform-box:fill-box;animation:grow .9s cubic-bezier(.2,.8,.3,1) both}
@keyframes grow{from{transform:scaleY(0)}}
.sec{padding:44px 0}.white{background:#fff}.leaf{background:var(--leaf)}.deep{background:var(--deep);color:#fff}
.sec p{margin-top:10px}.sec h3{margin-top:26px}
.li li{padding:11px 0;border-bottom:1px solid var(--line)}.leaf .li li{border-color:#b9c9b8}
.one{font-size:clamp(21px,5.4vw,27px);font-weight:800;line-height:1.45;letter-spacing:-.02em}
.day{margin-top:20px}.day li{display:grid;grid-template-columns:104px 1fr;gap:14px;padding:14px 0;border-bottom:1px solid #46635512;border-color:#466355}.day b{color:var(--sun)}
.next{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:end;gap:12px}.next img{display:block;width:100%;height:auto;mix-blend-mode:multiply}
.act{display:grid;gap:10px;margin-top:22px;padding-bottom:44px}
details{border-bottom:1px solid var(--line);padding:6px 0}summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center}summary::after{content:"펼치기";margin-left:auto;font-size:14px;font-weight:500;text-decoration:underline}details[open] summary::after{content:"접기"}
details li{margin:8px 0}
@media(max-width:480px){.next{grid-template-columns:minmax(0,1fr) 128px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.again{justify-self:center;min-height:44px;margin-top:6px;padding:0 12px;border:0;background:none;color:inherit;font:inherit;font-size:15px;text-decoration:underline;text-underline-offset:5px;cursor:pointer}
.duo{padding-bottom:0}.duo .b{min-height:64px;font-size:19px}@media(min-width:600px){.duo{grid-template-columns:1fr 1fr}.duo .b{min-height:56px;font-size:17px}}
/* 내 점수 남기기 */
.pw{display:grid;grid-template-columns:1fr auto;gap:10px;margin-top:18px}.pw label{grid-column:1/-1}.pw .two{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:10px}.pw .two label{grid-column:auto}.pw input,.pw select{min-height:52px;width:100%;padding:12px 16px 8px;border:1.5px solid #7f9488;border-radius:8px;background:#fff;color:var(--ink);font:inherit;font-size:18px}.pw .b{padding-inline:20px}
.sc{width:100%;margin-top:18px;border-collapse:collapse;font-variant-numeric:tabular-nums}.sc th,.sc td{padding:12px 4px 9px;border-bottom:1px solid #b9c9b8;text-align:center;font-weight:400}.sc th:first-child{text-align:left}.sc thead small{display:block;font-size:13px;color:var(--soft)}.sc td:last-child{white-space:nowrap}
.tx{min-height:44px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:15px;text-decoration:underline;text-underline-offset:5px;cursor:pointer;margin-right:18px}
/* 호르몬 궁합 */
.pick2{display:grid;gap:14px;margin-top:20px}.pick2 fieldset{border:0;margin:0;padding:0}.pick2 legend{padding:0;margin-bottom:6px}.ch4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.ch4 button{min-height:48px;padding:10px 2px 7px;border:1.5px solid #7f9488;border-radius:8px;background:#fff;color:var(--ink);font:inherit;font-size:16px;cursor:pointer}.ch4 button[aria-pressed=true]{background:var(--deep);border-color:var(--deep);color:#fff}
.pc{margin-top:18px;background:#fff;color:var(--ink);border-radius:12px;padding:24px 22px}.pc .soft{margin:0}.pc h3{margin:2px 0 14px;font-size:clamp(23px,6vw,28px)}.pc dl{margin:0}.pc dt{color:var(--hill);margin-top:12px}.pc dd{margin:0}.pc .say{margin-top:18px;padding-top:16px;border-top:1px solid var(--line)}.pc .say q{display:block;font:400 clamp(20px,5.2vw,24px)/1.5 'Haepaming Serif','Noto Serif KR',serif;quotes:"“" "”"}
.fit{display:grid;gap:10px;margin-top:18px}.fit button{display:grid;grid-template-columns:1fr auto;gap:0 12px;align-items:center;width:100%;text-align:left;padding:14px 18px 11px;border:1.5px solid #7f9488;border-radius:10px;background:#fff;color:var(--ink);font:inherit;cursor:pointer}.fit button[aria-pressed=true]{border-color:var(--deep);box-shadow:inset 0 0 0 1.5px var(--deep)}.fit small{grid-column:1;color:var(--hill);font-size:15px}.fit b{font-weight:400;font-size:20px;line-height:1.4}.fit span{grid-column:2;grid-row:1/3;font-size:15px;text-decoration:underline;text-underline-offset:5px}
.way summary{gap:12px;padding:6px 0;font-weight:400;font-size:19px}.way summary em{font-style:normal;font-size:16px;color:var(--soft)}.way summary i{font-style:normal;color:#fff;border-radius:16px;padding:4px 12px 1px;font-size:16px;white-space:nowrap}.way q{display:block;margin:8px 0 12px;font-size:20px;line-height:1.5;color:var(--hill);quotes:"“" "”"}.way li{padding-left:16px;position:relative}.way li:before{content:"";position:absolute;left:2px;top:.8em;width:6px;height:6px;border-radius:50%;background:var(--hill)}.way details p{margin:12px 0 4px}.way .tx{margin-bottom:10px}
.gr{counter-reset:g;margin-top:18px}.gr li{counter-increment:g;display:grid;grid-template-columns:34px 1fr;gap:12px;align-items:center;padding:13px 0;border-bottom:1px solid #466355}.gr li:before{content:counter(g);display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--sun);color:var(--ink);padding-top:3px}
.sent{margin-top:18px!important;padding:14px 18px;border-radius:10px;background:var(--leaf);color:var(--ink)!important}
@media(max-width:360px){.ch4{grid-template-columns:1fr 1fr}}
/* 제주 글씨체 */
:host{font-synthesis:none}
h1,h2,.big,.logo{font-family:'Haepaming Sans','Noto Sans KR',sans-serif;font-weight:400;letter-spacing:0}
h1,.big{font-size:clamp(31px,8.4vw,50px);line-height:1.4}h2{font-size:clamp(24px,6vw,32px);line-height:1.42}h1,h2,h3{text-wrap:balance}.logo{font-size:19px}.b{padding:12px 26px 8px}
#q{font-family:'Haepaming Sans','Noto Sans KR',sans-serif;font-size:clamp(23px,5.8vw,30px);line-height:1.45}
h3{font-weight:400;font-size:21px}.one{font-family:'Haepaming Serif','Noto Serif KR',serif;font-weight:400}
#start .in>p,.white .in>p:not(.small){font-family:'Haepaming Serif','Noto Serif KR',serif}#start .go p{font-family:inherit}
</style><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><g id="clover"><path id="h" d="M0 0C-5-9-21-12-19-25C-17-35-4-35 0-26C4-35 17-35 19-25C21-12 5-9 0 0Z"/><use href="#h" transform="rotate(-112)"/><use href="#h" transform="rotate(112)"/></g></defs></svg>

<section id="start"><div class="in"><div class="logo"><img src="img/logo.webp" alt="">해파밍연구소</div>
<h2 class="big">내 행복은<br>언제 잘 자랄까?</h2><p>도파민, 옥시토신, 세로토닌, 엔도르핀.<br>네 가지 행복호르몬으로 알아보는 내 성향</p><p class="sent" id="sent" hidden></p></div>
<div class="scene" aria-hidden="true"><svg viewBox="180 0 540 300" preserveAspectRatio="xMidYMax meet" style="overflow:visible"><g stroke="#e0b862" stroke-width="7" stroke-linecap="round" id="rays"></g><circle cx="450" cy="190" r="72" fill="#f0c36a"/><path d="M-1500 160H0C180 120 270 250 480 236S760 130 900 168H2400V301H-1500Z" fill="#b9cdb5"/><path d="M-1500 214H0C200 180 330 290 560 262S800 190 900 214H2400V301H-1500Z" fill="#7fa387"/><path d="M-1500 262H0C240 226 420 306 620 288S820 250 900 258H2400V301H-1500Z" fill="#1f3a2e"/><g fill="#1f3a2e" stroke="#1f3a2e" stroke-width="0"><path d="M262 226q6-30-2-58M330 246q-6-22 0-44M604 256q8-34 0-66M668 240q-4-20 2-40" fill="none" stroke-width="4"/><use href="#clover" transform="translate(260 168) scale(.85)"/><use href="#clover" transform="translate(330 202) scale(.6)"/><use href="#clover" transform="translate(604 190) scale(.95)"/><use href="#clover" transform="translate(670 200) scale(.6)"/></g></svg></div>
<div class="go"><div class="in"><button class="b sun" id="go">테스트 시작하기</button><p>${taste?"8문항, 1분 남짓이면 됩니다.":"24문항, 천천히 답하셔도 됩니다."} ${taste?"가입이나 설치가 없고, 답변은 저장하거나 전송하지 않습니다.":"가입이나 설치가 없고, 답변은 전송하지 않습니다. 원하시면 점수만 이 기기에 남길 수 있습니다."} 진단이 아니라 나를 알아보는 테스트입니다.</p></div></div></section>
<section class="sec leaf" id="mine" hidden></section>

<section id="quiz" hidden><svg id="arc" viewBox="0 0 640 120" preserveAspectRatio="xMidYMax slice" height="120" style="height:120px" aria-hidden="true"><circle id="s" r="22" fill="#f0c36a"/><path d="M-700 96C-300 70-100 118 160 92S480 66 640 92S1100 110 1340 80V120H-700Z" fill="#7fa387"/><path d="M-700 110C-200 92 100 122 330 108S560 100 640 108S1100 118 1340 104V120H-700Z" fill="#4e7660"/></svg>
<div class="qb"><div class="in"><div class="top"><button id="back">이전</button><span id="n" role="status"></span></div><h2 id="q" tabindex="-1"></h2><div class="opt" id="opt" role="group" aria-labelledby="q"></div></div></div></section>

<section id="res" hidden></section>`;
const SITE='https://happaming-lab.github.io/#test', // 전체 테스트 주소
YT='https://www.youtube.com/@%ED%95%B4%ED%8C%8C%EB%B0%8D',LINK='https://litt.ly/happits';
const SHARE='https://happaming-lab.github.io/taste/'; // 결과 글 끝에 붙는 주소
// [문항, 역채점 여부]. 원본의 기본 24문항. 옥시토신만 역문항이 없어 O4를 원본의 O7로 바꿈. S3과 E6은 2026-12-27에 새 문장으로 바꿈
const Q={
D:[['새 프로젝트를 시작할 때 힘이 솟는다.'],['목표를 이루면 크게 기뻐하는 편이다.'],['어려운 일에 도전하기를 즐기는 편이다.'],['당장의 재미보다 먼 앞날의 성과에 더 끌린다.',1],['실패해도 다시 해보려는 마음이 크다.'],['경쟁할 때 더 깊이 몰입한다.']],
O:[['친한 사람과 함께 있으면 기운이 난다.'],['도움이 필요하면 망설이지 않고 부탁한다.'],['다른 사람의 기분이 달라지면 금세 알아차리는 편이다.'],['혼자가 더 편해서 함께하는 자리를 피한다.',1],['누군가 안아 주거나 손을 잡아 주면 큰 위로가 된다.'],['사람 사이에서는 약속과 믿음이 가장 중요하다.']],
S:[['규칙적으로 생활하면 마음이 편안하다.'],['일정을 미리 정해 두면 마음이 놓인다.'],['변화가 생겨도 내 생활 리듬을 지킨다.'],['주변이 정돈되어 있으면 집중이 더 잘된다.'],['날마다 되풀이하는 작은 일에서 만족을 느낀다.'],['갑작스러운 변화를 즐기는 편이다.',1]],
E:[['잘 웃는 편이다.'],['힘들어도 좋은 점을 찾는다.'],['음악을 듣거나 운동을 하면 기분이 좋아진다.'],['분위기를 띄우는 일이 즐겁다.'],['즐거운 일을 하며 스트레스를 푼다.'],['몸을 움직이는 일은 자꾸 미루게 된다.',1]]};
const ORD=['DOSE','SEDO','OSED','EDOS','SOED','DESO'],LIST=(taste?ORD.slice(0,2):ORD).flatMap((r,i)=>[...r].map(h=>({h,t:Q[h][i][0],r:Q[h][i][1]})));
const LAB=['매우 그렇다','대체로 그렇다','보통이다','대체로 아니다','전혀 아니다'];
const T={
D:{n:'씨 뿌리는 농부',w:'목표가 생기거나 새로운 일에 도전할 때 힘이 나는 편입니다. 아직 아무것도 없는 밭에서도 먼저 씨앗을 꺼내 드는 분입니다.',g:['목표가 있으면 집중을 잘합니다','새로운 아이디어가 잘 떠오릅니다','해냈을 때 큰 기쁨을 느낍니다'],c:['일을 이루고 나면 자꾸 허전해지나요?','쉬어야 한다는 신호를 지나치고 있나요?'],l:'목표를 작게 세우고 하나씩 해내 보시면 좋겠습니다.',a:'오늘 끝낼 수 있는 작은 일 하나를 적고, 해낸 뒤 줄을 그어보세요.',m:'오늘 할 일 하나를 적기'},
O:{n:'함께 가꾸는 농부',w:'믿는 사람들과 함께할 때 힘이 나는 편입니다. 혼자 거두는 풍년보다 함께 나누는 한 끼가 더 반가운 분입니다.',g:['사람들과 쉽게 믿음을 쌓습니다','상대의 마음을 잘 헤아립니다','함께하는 사람들을 하나로 묶습니다'],c:['싫다는 말이 필요한데도 참고 있나요?','혼자 쉴 시간이 너무 없지는 않나요?'],l:'마음을 나누는 시간을 조금 늘려보면 좋겠습니다.',a:'고마운 사람 한 분께 “덕분에 고마웠습니다” 한 줄을 보내보세요.',m:'가족에게 먼저 인사하기'},
S:{n:'밭을 지키는 농부',w:'하루하루가 고르고 편안하게 흘러갈 때 힘이 나는 편입니다. 날마다 같은 시간에 밭을 돌보는 꾸준함을 지닌 분입니다.',g:['정한 일을 꾸준히 이어갑니다','스스로를 잘 관리합니다','미리 준비해 잘 흔들리지 않습니다'],c:['계획이 바뀌면 지나치게 긴장하나요?','쉴 때도 계획에 얽매이나요?'],l:'잘 자고, 잘 먹고, 햇빛을 보는지 하루의 기본부터 살펴보시면 좋겠습니다.',a:'오늘 밤 잠자리에 들 시간을 정하고, 내일 아침 햇빛을 보며 10분만 걸어보세요.',m:'창을 열고 아침 햇빛 보기'},
E:{n:'흥을 돋우는 농부',w:'즐겁게 웃고 몸을 움직일 때 힘이 나는 편입니다. 고된 밭일에도 노래 한 자락을 얹을 줄 아는 분입니다.',g:['주변 분위기를 밝게 만듭니다','힘든 일에서도 좋은 점을 찾습니다','즐거운 일로 기운을 되찾습니다'],c:['중요한 일을 농담으로 넘기고 있나요?','피곤한데도 활동을 이어가고 있나요?'],l:'몸을 움직이고 웃는 시간을 늘려보면 좋겠습니다.',a:'좋아하는 노래 한 곡을 틀고, 끝날 때까지 가볍게 몸을 움직여보세요.',m:'노래 한 곡에 몸 풀기'}};
// 친구가 보낸 주소(?f=D)로 들어오면 보낸 사람의 성향만 알 수 있다. 이름이나 점수는 담지 않는다
const FROM=(f=>K.includes(f)?f:'')(new URLSearchParams(location.search).get('f'));
const pairHtml='<section class="sec leaf" id="pair"><div class="in"><h2>'+(taste&&FROM?'우리 둘의 호르몬 궁합':'나랑 맞는 유형은?')+'</h2><p>친구가 테스트를 마치면 두 사람의 궁합이 바로 보입니다.</p><div class="act" style="padding:0;margin-top:16px"><button class="b sun" data-send>친구한테 링크 보내기</button></div><p class="small" role="status" data-st></p><div class="pick2"></div><div class="pc" role="status"></div><div class="act" style="padding:0"><button class="b" data-send>친구한테 링크 보내기</button></div><p class="small" role="status" data-st></p><p class="one" style="margin-top:22px">궁합은 재미로, 실천은 진심으로.</p><p class="small">유형별 궁합은 연구로 검증된 것이 아닙니다. 하지만 안부와 칭찬, 함께 웃는 시간이 관계에 도움이 된다는 연구는 여럿 있습니다.</p><p class="small soft">보내는 주소에는 성향 한 가지만 담기고, 이름과 점수는 담기지 않습니다.</p></div></section>';
const wayHtml=()=>`<section class="sec white" id="way"><div class="in way"><h2>유형별로 잘 지내는 법</h2><p>마음을 여는 열쇠가 저마다 다릅니다. 떠오르는 사람이 있다면 눌러 보세요.</p><div style="margin-top:14px">${K.map(k=>`<details><summary><i style="background:var(--${k})">${WAY[k][0]}</i>${NAME[k]} 성향</summary><q>${WAY[k][1]}</q><ul>${WAY[k][2].map(x=>`<li>${x}</li>`).join('')}</ul><p class="small soft">이런 말은 아껴 주세요: ${WAY[k][3]}</p><button type="button" class="tx" data-to="${k}">이 말, 그 사람에게 보내기</button></details>`).join('')}</div><p class="small" role="status" data-ws></p></div></section>`;
const growHtml=r=>`<section class="sec deep" id="grow"><div class="in"><h2>내가 더 좋아지는 법</h2>${r.even?'<p style="color:#d3e0d7">네 가지를 고루 지닌 분입니다. 이번 주에는 하나씩 돌아가며 해보세요.</p>':r.lead.slice(0,2).map(k=>`<p style="color:#d3e0d7">${GROW[k][0]}</p>`).join('')}<ul class="gr">${(r.even?K.map(k=>GROW[k][1][0]):r.lead.length>1?r.lead.slice(0,2).flatMap(k=>GROW[k][1].slice(0,2)):GROW[r.lead[0]][1]).map(x=>`<li>${x}</li>`).join('')}</ul><p class="small" style="color:#d3e0d7">이번 주에는 하나만 골라 보세요. 일주일 뒤 다시 테스트해 보면 그사이 달라진 점을 살펴볼 수 있습니다.</p></div></section>`;
const send=async(text,url,st)=>{if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{await navigator.share({title:'행복호르몬 테스트',text,url});return}catch(e){if(e.name==='AbortError')return}
try{await navigator.clipboard.writeText(text+'\n'+url);st.textContent='보낼 글과 주소를 복사했습니다. 카카오톡에 붙여 넣어 보내 보세요.'}catch{st.textContent='이 주소를 복사해 보내 보세요. '+url}};
function pair(r){const el=$('pair');let me=r.lead[0]||'S',you=taste&&FROM||r.low.find(k=>k!==me)||K.find(k=>k!==me);const pk=el.querySelector('.pick2'),pc=el.querySelector('.pc');
const row=(who,l,v)=>`<fieldset><legend>${l}</legend><div class="ch4">${K.map(k=>`<button type="button" data-w="${who}" data-k="${k}" aria-pressed="${k===v}">${NAME[k]}</button>`).join('')}</div></fieldset>`;
const put=()=>{const p=PAIR[me+you]||PAIR[you+me];pc.innerHTML=`<p class="small soft">${NAME[me]} 성향과 ${NAME[you]} 성향</p><h3>${p[0]}</h3><dl><dt>함께여서 좋은 점</dt><dd>${p[1]}</dd><dt>조심하면 좋은 점</dt><dd>${p[2]}</dd><dt>${NAME[you]} 성향과 잘 지내려면</dt><dd>${TIP[you]}</dd></dl><div class="say"><p class="small soft">오늘 건네 볼 한마디</p><q>${p[3]}</q></div>`};
const fit=()=>`<div class="fit">${[...FIT[me]].map((k,n)=>`<button type="button" data-w="you" data-k="${k}" aria-pressed="${k===you}"><small>${FN[n]}</small><b>${NAME[k]} 성향</b><span>궁합 보기</span></button>`).join('')}</div>`;if(!(taste&&FROM))you=FIT[me][0];const two=taste&&FROM;const paint=()=>{pk.innerHTML=row('me','나',me)+(two?row('you','보낸 분',you):fit()+`<button type="button" class="tx" data-w="you" data-k="${me}" aria-pressed="${me===you}">나와 같은 ${NAME[me]} 성향끼리는?</button>`);put()};paint();
pk.onclick=e=>{const b=e.target.closest('button');if(!b)return;const w=b.dataset.w,k=b.dataset.k;if(w==='me'){const same=you===me;me=k;if(!two)you=FIT[me][0]}else you=k;paint();pk.querySelector(`[data-w=${w}][data-k=${k}]`)?.focus({preventScroll:true})};
el.querySelectorAll('[data-send]').forEach((b,n)=>b.onclick=async()=>{const url=SHARE+'?f='+me,text=`저는 ${NAME[me]} 성향이 높게 나왔어요. 1분이면 되는데, 우리 둘의 호르몬 궁합도 같이 볼래요?`,st=el.querySelectorAll('[data-st]')[n];
send(text,url,st)});$('way').onclick=e=>{const b=e.target.closest('[data-to]');if(b)send(`${WAY[b.dataset.to][1]} 혹시 ${NAME[b.dataset.to]} 성향 아니세요? 1분이면 알 수 있어요.`,SHARE+'?f='+me,$('way').querySelector('[data-ws]'))}}
let i=0,A=[],lock=false;
// 내 점수 남기기(24문항만): 점수와 날짜를 비밀번호로 잠가 이 기기에만 둔다. 밖으로 보내지 않고, 비밀번호는 저장하지 않는다
const KEY='haepaming-dose24',boxes=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v:[]}catch{return[]}},put=v=>{v.length?localStorage.setItem(KEY,JSON.stringify(v)):localStorage.removeItem(KEY)};
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const derive=async(pw,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:200000},await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const seal=async(pw,list)=>{const s=rnd(16),n=rnd(12);return{s:b64(s),n:b64(n),d:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv:n},await derive(pw,s),new TextEncoder().encode(JSON.stringify(list))))}};
const open=async pw=>{const v=boxes();for(let at=0;at<v.length;at++)try{return{at,rec:JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(v[at].n)},await derive(pw,un(v[at].s)),un(v[at].d))))}}catch{}return null};
const opt=(n,l,v)=>`<label class="small">${l}<select name="${n}"><option value="">답하지 않음</option>${v.map(x=>`<option>${x}</option>`).join('')}</select></label>`,who=()=>`<div class="two">${opt('age','나이대',['10대','20대','30대','40대','50대','60대','70대 이상'])}${opt('sex','성별',['여성','남성'])}</div>`;
const day1=d=>new Date(d).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'});
function table(list){const a=list[0],z=list[list.length-1],m=list.length>2?list[list.length-2]:null,C=[['처음',a],...(m?[['지난번',m]]:[]),...(list.length>1?[['이번',z]]:[])];
return `<table class="sc"><thead><tr><th scope="col">성향</th>${C.map(c=>`<th scope="col">${c[0]}<small>${day1(c[1].t)}</small></th>`).join('')}${list.length>1?'<th scope="col">처음보다</th>':''}</tr></thead><tbody>${K.map(k=>{const d=z.p[k]-a.p[k];return `<tr><th scope="row">${NAME[k]}</th>${C.map(c=>`<td>${c[1].p[k]}</td>`).join('')}${list.length>1?`<td>${Math.abs(d)<=5?'비슷함':d>0?d+'점 높음':-d+'점 낮음'}</td>`:''}</tr>`}).join('')}</tbody></table>`}
function mine(el,p){ // p가 있으면 이번 점수를 함께 남긴다
const had=boxes().length;el.hidden=!p&&!had;if(el.hidden)return;
el.innerHTML=`<div class="in"><h2>${had?(p?'지난 점수와 비교해 보세요':'내 점수 다시 보기'):'1주 뒤, 4주 뒤에 다시 만나요'}</h2><p>${had?(p?'전에 정한 비밀번호를 넣으면 이번 점수를 더해 나란히 보여드립니다.':'전에 정한 비밀번호를 넣어 주세요.'):'나이대와 성별을 고르고 비밀번호를 정해 이번 점수를 남겨 두세요. 다음에 같은 휴대전화로 테스트하면 달라진 점을 볼 수 있습니다.'}</p>
<form class="pw">${had?'':who()}<label class="small">비밀번호 (4자리 이상)<input type="${had?'password':'text'}" minlength="4" maxlength="20" required autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="b" style="grid-column:1/-1">${had?(p?'비교하기':'점수 보기'):'이번 점수 남기기'}</button></form><p class="small" role="status"></p><p class="small soft">적으신 내용은 이 기기에만 저장되며, 해파밍연구소도 볼 수 없습니다. 비밀번호를 잊으면 되찾을 수 없습니다. 다른 기기를 쓰거나 인터넷 기록을 지우면 사라지니, 점수를 따로 적어 두세요.</p></div>`;
const f=el.querySelector('form'),st=el.querySelector('[role=status]'),inp=f.querySelector('input');
const done=(rec,at,msg)=>{const list=rec.list,me=[rec.age,rec.sex].filter(Boolean).join(', ');el.innerHTML=`<div class="in"><h2 tabindex="-1">${list.length>1?'나의 변화':p?'점수를 남겼습니다':'나의 점수'}</h2><p>${msg}</p>${me?`<p class="small soft">${me}</p>`:''}${table(list)}${list.length>1?'<p class="small soft">5점 안쪽의 차이는 비슷한 것으로 봅니다. 점수가 낮아졌다고 실패한 것은 아닙니다. 요즘 어떤 하루를 보냈는지 돌아보는 신호로 삼아 주세요.</p>':''}<div class="act" style="padding:0"><a class="b line" href="file/doseup-4weeks.pdf" target="_blank" rel="noopener">4주 실천표 내려받기</a></div><p><button class="tx" data-del>내 기록 지우기</button></p></div>`;el.querySelector('h2').focus({preventScroll:true});
const x=el.querySelector('[data-del]');x.onclick=()=>{if(!x.dataset.sure){x.dataset.sure=1;x.textContent='정말 지울까요? 한 번 더 누르면 지워집니다';return}const v=boxes();v.splice(at,1);put(v);el.innerHTML='<div class="in"><p role="status">기록을 지웠습니다.</p></div>'}};
const make=async pw=>{const v=boxes(),g=n=>f.querySelector(`[name=${n}]`)?.value||'',l={age:g('age'),sex:g('sex'),list:[{t:Date.now(),p}]};v.push(await seal(pw,l));put(v);done(l,v.length-1,'1주 뒤와 4주 뒤에 QR을 다시 찍고 테스트해 보세요. 같은 비밀번호로 열립니다.')};
f.onsubmit=async e=>{e.preventDefault();const pw=inp.value.trim(),go=f.querySelector('button');if(pw.length<4){st.textContent='4자리 이상 넣어 주세요.';return}go.disabled=true;st.textContent='확인하고 있습니다.';
try{const got=await open(pw);
if(got){const L=got.rec.list;if(p){L.push({t:Date.now(),p});if(L.length>30)L.splice(1,1);const v=boxes();v[got.at]=await seal(pw,got.rec);put(v)}done(got.rec,got.at,L.length>1?'답하신 내용으로 본 성향 점수이며, 호르몬을 잰 수치가 아닙니다.':'다시 테스트하면 이 점수와 나란히 볼 수 있습니다.')}
else if(!had&&p)await make(pw);
else{st.innerHTML='맞는 기록이 없습니다. 비밀번호를 다시 확인해 주세요.'+(p?' <button type="button" class="tx" data-new>이 비밀번호로 새로 남기기</button>':'');const n=st.querySelector('[data-new]');if(n)n.onclick=()=>{if(!f.querySelector('.two')){f.insertAdjacentHTML('afterbegin',who());n.textContent='고른 뒤 여기를 눌러 남기기';return}make(pw).catch(bad)}}}catch{bad()}go.disabled=false};
const bad=()=>{st.textContent='이 화면에서는 점수를 저장할 수 없습니다. 점수를 종이에 적어 두세요.'}}
$('rays').innerHTML=[...Array(11)].map((_,k)=>{const a=Math.PI*(k+.5)/11,r=k%2?128:142;return `<path d="M${450-98*Math.cos(a)} ${190-98*Math.sin(a)}L${450-r*Math.cos(a)} ${190-r*Math.sin(a)}"/>`}).join('');
const show=id=>{for(const x of ['start','quiz','res'])$(x).hidden=x!==id;if(!taste){$('mine').hidden=true;if(id==='start')mine($('mine'))}if(id!=='start'||started)host.scrollIntoView()};let started=false;
function draw(){const q=LIST[i],p=i/(LIST.length-1);$('q').textContent=q.t;$('n').textContent=`${i+1} / ${LIST.length}`;$('back').textContent=i?'이전 문항':'처음으로';
$('s').setAttribute('cx',150+340*p);$('s').setAttribute('cy',92-62*Math.sin(Math.PI*p/2));
$('opt').innerHTML=LAB.map((l,k)=>`<button data-v="${4-k}" aria-pressed="${A[i]===4-k}">${l}</button>`).join('')}
if(taste&&FROM){$('sent').hidden=false;$('sent').textContent=`${NAME[FROM]} 성향이 높은 분이 보내셨습니다. 8문항을 마치면 두 분의 호르몬 궁합을 보여드립니다.`}
$('go').onclick=()=>{started=true;i=0;A=[];show('quiz');draw();$('q').focus()};
$('back').onclick=()=>{if(lock)return;if(!i)return show('start');i--;draw();$('q').focus()};
$('opt').onclick=e=>{const b=e.target.closest('button');if(!b||lock)return;lock=true;A[i]=+b.dataset.v;for(const x of $('opt').children)x.setAttribute('aria-pressed',x===b);
setTimeout(()=>{lock=false;if(i<LIST.length-1){i++;draw();$('q').focus({preventScroll:true})}else result()},220)};
function score(){const s={D:0,O:0,S:0,E:0};LIST.forEach((q,k)=>s[q.h]+=q.r?4-A[k]:A[k]);const p={};for(const k of K)p[k]=Math.round(s[k]/LIST.length*100);
const o=[...K].sort((a,b)=>s[b]-s[a]),near=(a,b)=>Math.abs(s[a]-s[b])<=1; // 한 문항에서 한 칸 차이는 같은 것으로 봄
const even=near(o[0],o[3]);return{p,even,lead:even?[]:o.filter(k=>near(k,o[0])),low:even?[]:o.filter(k=>near(k,o[3])&&!near(k,o[0]))}}
function field(p){return `<svg id="field" viewBox="0 0 360 262" role="img" aria-label="${taste?"네 성향의 높낮이를 클로버 키로 나타낸 그림":K.map(k=>NAME[k]+' '+p[k]+'점').join(', ')}"><path d="M-1100 176C-700 230-300 210 0 196C80 170 150 214 220 202S320 178 360 190C700 210 1100 230 1460 176V262H-1100Z" fill="#b9cdb5"/>${K.map((k,j)=>{const x=52+j*85,h=26+p[k]*1.1,y=212-h;return `<g class="plant" style="animation-delay:${j*.12}s"><path d="M${x} 214Q${x+6} ${212-h/2} ${x} ${y}" fill="none" stroke="var(--${k})" stroke-width="5"/><use href="#clover" transform="translate(${x} ${y}) scale(.72)" fill="var(--${k})"/></g><text x="${x}" y="${y-31}" text-anchor="middle" font-size="17" font-weight="800" fill="#1b3429">${taste?"":p[k]}</text>`}).join('')}<path d="M-1100 206C-700 236-300 230 0 214C90 198 160 222 240 212S330 206 360 210C700 214 1100 236 1460 206V262H-1100Z" fill="#1f3a2e"/>${K.map((k,j)=>`<text x="${52+j*85}" y="244" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${NAME[k]}</text>`).join('')}</svg>`}
function mini(){const r=score(),L=r.lead;
$('res').innerHTML=`<div class="rh"><div class="in"><p class="soft">맛보기로 본, 행복을 가꾸는 내 모습은</p><h1 id="rt" tabindex="-1">${r.even?'사계절 농부':L.length>1?L.map(k=>T[k].n.replace(' 농부','')).join(',<br>')+' 농부':T[L[0]].n}</h1><p>${r.even?'네 가지가 고르게 자란 편입니다.':L.map(k=>NAME[k]).join(', ')+(L.length>1?' 성향이 나란히 높습니다.':' 성향이 가장 높습니다.')}</p></div><div class="in" style="padding-inline:0">${field(r.p)}</div></div>
${FROM?pairHtml:''}<section class="sec white"><div class="in"><h2>이럴 때 힘이 납니다</h2>${r.even?'<p>어느 한쪽으로 크게 기울지 않았습니다. 그날 필요한 것을 골라 실천하기 좋은 상태입니다.</p>':L.map(k=>`<p>${T[k].w}</p>`).join('')}</div></section>
${FROM?'':pairHtml}${wayHtml()}<section class="sec deep"><div class="in"><h2>그럼, 내가 먼저 실천하면 좋은 것은?</h2><p style="color:#d3e0d7">8문항으로는 큰 방향만 볼 수 있어 결과가 달라질 수 있습니다. 24문항 전체 테스트에서는 이런 것을 더 알려드립니다.</p><ul class="day"><li><b>네 가지 점수</b><span>어떤 성향이 얼마나 높은지</span></li><li><b>오늘 하나</b><span>먼저 해보면 좋은 작은 실천</span></li><li><b>아침 루틴</b><span>내 순서에 맞춘 도즈업 루틴</span></li><li><b>나를 키우기</b><span>내가 더 좋아지는 세 가지 방법</span></li></ul><div class="act" style="padding:0"><a class="b sun" href="${SITE}" target="_blank" rel="noopener">홈페이지에서 전체 테스트하기</a><a class="b line" href="https://happaming-lab.github.io/routine/${L.length?'?t='+L[0]:''}">나만의 도즈업 루틴 만들기</a><a class="b line" href="https://happaming-lab.github.io/#topic-3" target="_blank" rel="noopener">도즈업 루틴 강연 보기</a><a class="b line" href="https://happaming-lab.github.io/#top" target="_blank" rel="noopener">홈페이지 더 둘러보기</a><button class="again" id="re">맛보기 다시 하기</button></div></div></section>
<section class="sec white" style="padding:26px 0 34px"><div class="in"><p class="small soft" style="margin:0">답하신 내용으로 성향을 알아보는 테스트이며, 호르몬을 잰 수치나 진단이 아닙니다. 우울, 불안, 중독으로 일상이 힘들다면 전문가 상담이 먼저입니다. 마음이 위급할 때는 자살예방 상담전화 109로 연락하세요.</p></div></section>`;
show('res');pair(r);$('rt').focus({preventScroll:true});$('re').onclick=()=>{show('start');$('go').focus({preventScroll:true})}}
function result(){if(taste)return mini();const r=score(),L=r.lead,two=L.length>1,name=r.even?'사계절 농부':T[L[0]].n;
const names=L.map(k=>NAME[k]).join(', '),low=r.low,todo=low[0];
const head=r.even?'네 가지가 고르게 자란 편입니다.':two?`${names} 성향이 나란히 높습니다.`:`${NAME[L[0]]} 성향이 가장 높습니다.`;
const day=[...K].sort((a,b)=>low.includes(b)-low.includes(a));
$('res').innerHTML=`<div class="rh"><div class="in"><p class="soft">행복을 가꾸는 내 모습은</p><h1 id="rt" tabindex="-1">${two?L.map(k=>T[k].n.replace(' 농부','')).join(',<br>')+' 농부':name}</h1><p>${head}</p></div><div class="in" style="padding-inline:0">${field(r.p)}</div></div>
<section class="deep" style="padding:0 0 26px"><div class="in"><p class="small" style="color:#d3e0d7">답하신 내용으로 본 성향 점수이며, 100점이 만점입니다. 몸속 호르몬을 잰 수치가 아닙니다.</p></div></section>
${boxes().length?'<section class="sec leaf" id="keep"></section>':''}<section class="sec white"><div class="in"><h2>이럴 때 힘이 납니다</h2>${r.even?'<p>어느 한쪽으로 크게 기울지 않았습니다. 계절에 맞춰 할 일을 바꾸는 농부처럼, 그날 필요한 것을 골라 실천하기 좋은 상태입니다.</p>':L.map(k=>`${two?`<h3 style="color:var(--${k})">${NAME[k]}</h3>`:''}<p>${T[k].w}</p><ul class="li" style="margin-top:14px">${T[k].g.slice(0,two?2:3).map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')+`<h3>잠깐 돌아볼 질문</h3><ul class="li">${L.map(k=>T[k].c.slice(0,two?1:2).map(x=>`<li>${x}</li>`).join('')).join('')}</ul>`}</div></section>
<section class="sec leaf"><div class="in"><h2>오늘 하나만 해본다면</h2>${r.even?`<p class="one" style="margin-top:16px">오늘 가장 마음이 가는 한 가지를 아래 루틴에서 골라보세요.</p>`:`<p class="one" style="margin-top:16px">${T[todo].a}</p><p>${low.map(k=>NAME[k]).join(', ')} 점수가 상대적으로 낮았습니다. ${T[todo].l} 점수가 낮다고 해서 호르몬이 부족하다는 뜻은 아닙니다.</p>`}</div></section>
<section class="sec deep"><div class="in"><h2>나의 아침 도즈업 루틴</h2><p style="color:#d3e0d7">${r.even?'':'먼저 실천하면 좋은 것부터 놓았습니다. '}네 가지를 모두 하지 않아도 됩니다. 하나가 익숙해지면 다음을 더해보세요.</p><ul class="day">${day.map(k=>`<li><b>${NAME[k]}</b><span>${T[k].m}</span></li>`).join('')}</ul><div class="act" style="padding:0"><a class="b sun" href="routine/${L.length?'?t='+L[0]:''}">이 결과로 나만의 루틴 만들기</a></div></div></section>
${pairHtml}${wayHtml()}${growHtml(r)}<section class="sec leaf" style="padding-bottom:0"><div class="in"><div class="next"><div style="padding-bottom:24px"><h2>다음이 궁금하시다면</h2><p>행복은 날마다 가꾸는 것입니다. 이 루틴을 습관으로 키우는 이야기를 해파밍연구소에서 이어가세요.</p></div><img src="${taste?"../":""}img/fist2.webp" width="720" height="900" alt="두 주먹을 쥐고 응원하는 오원식"></div><div class="act"><a class="b" href="#happaming">해파밍연구소 둘러보기</a><a class="b line" href="${YT}" target="_blank" rel="noopener">유튜브로 이어 보기</a><a class="b line" href="${LINK}" target="_blank" rel="noopener">책과 링크 모음</a></div></div></section>
<section class="sec white"><div class="in"><details><summary>안전하게 실천하기</summary><ul><li>운동 중 가슴 통증이나 심한 숨참이 있으면 바로 멈추세요.</li><li>지병이 있거나 약을 드신다면 격한 운동을 시작하기 전에 의사나 약사와 상의하세요.</li><li>술이나 수면제를 오래 써 왔다면 갑자기 끊지 말고 전문가와 먼저 상의하세요.</li></ul></details>
<details><summary>배경이 된 연구</summary><p class="small">유형 설명의 배경 연구입니다. 이 문항은 검증된 심리척도가 아니며, 아래 연구가 특정 행동이 특정 호르몬을 올린다고 증명한 것도 아닙니다.</p><ul class="small"><li><b>도파민</b> Schultz 등(Science, 1997), Berridge·Robinson(Brain Res Rev, 1998), Wise(Nat Rev Neurosci, 2004)</li><li><b>옥시토신</b> Heinrichs 등(Biol Psychiatry, 2003), Kosfeld 등(Nature, 2005), Carter(Annu Rev Psychol, 2014). 앞의 두 연구는 옥시토신을 코에 뿌린 실험이며, 포옹이나 인사의 효과를 잰 것이 아닙니다. 신뢰 실험은 이후 대규모 재현 연구에서 같은 효과가 확인되지 않았습니다(Declerck 등, Nat Hum Behav, 2020).</li><li><b>세로토닌</b> Cools 등(Trends Cogn Sci, 2008), Harmer 등(Br J Psychiatry, 2009), Crockett 등(PNAS, 2010). 이 연구들은 위협 반응, 정서 처리, 도덕 판단을 다루었습니다. ‘규칙적인 일상’이라는 유형 이름은 이해를 돕기 위한 비유입니다.</li><li><b>엔도르핀</b> Boecker 등(Cereb Cortex, 2008), Dunbar 등(Proc R Soc B, 2012). 63명 연구에서는 오피오이드를 막아도 달리기 뒤의 좋은 기분이 유지되어, 엔도카나비노이드가 더 유력한 후보로 꼽힙니다(Siebers 등, Psychoneuroendocrinology, 2021).</li><li><b>안부, 칭찬, 인정, 맞장구</b> Liu 등(J Pers Soc Psychol, 2023), Boothby·Bohns(Pers Soc Psychol Bull, 2021), Gable 등(J Pers Soc Psychol, 2006), Kurtz·Algoe(Pers Relatsh, 2015). 유형마다 효과가 다르다는 것을 증명한 연구는 아닙니다.</li></ul></details>
<p class="small soft" style="margin-top:22px">이 결과는 진단이 아닙니다. 우울, 불안, 중독으로 일상이 힘들다면 전문가 상담이 먼저입니다. 마음이 위급할 때는 자살예방 상담전화 109로 연락하세요.</p>
<div class="act" style="padding:0"><button class="b line" id="cp">결과 글 복사하기</button><button class="b line" id="re">다시 해보기</button></div><p id="st" role="status" class="small"></p></div></section>
${boxes().length?'':'<section class="sec leaf" id="keep"></section>'}<section class="sec deep" id="more"><div class="in"><p class="one">내게 필요한 행복호르몬, 아침 습관으로 깨워 보세요.</p><div class="act duo"><a class="b sun" href="#topic-3">도즈업 루틴 강연 보기</a><a class="b line" href="#top">홈페이지 더 둘러보기</a></div></div></section>`;
show('res');pair(r);mine($('keep'),r.p);$('rt').focus({preventScroll:true});
$('re').onclick=()=>{show('start');$('go').focus({preventScroll:true})};
const txt=`행복을 가꾸는 내 모습은 “${$('rt').innerText.replace(/\n/g,' ')}”\n${K.map(k=>NAME[k]+' 성향 '+r.p[k]).join(' · ')}\n답한 내용으로 본 성향 점수이며, 호르몬을 잰 수치가 아닙니다.\n해파밍연구소 행복호르몬 테스트${SHARE?'\n'+SHARE:''}`;
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText(txt);$('st').textContent='복사했습니다. 카카오톡이나 문자에 붙여 넣어 보세요.'}catch{$('st').textContent='복사되지 않았습니다. 화면을 캡처해 나눠 주세요.'}}}
if(!taste)mine($('mine'));
}
