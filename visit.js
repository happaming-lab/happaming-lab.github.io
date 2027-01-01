/* 홈페이지 방문 수 세기. 누가 왔는지는 보내지 않고, 본 쪽과 온 곳 이름만 보냅니다.
   주소 뒤에 ?me 를 붙여 한 번 열면 그 기기는 세지 않습니다. */
(()=>{try{
const L=localStorage;
if(/[?&]me(&|$)/.test(location.search)){L.setItem('v-me','1');alert('이 기기에서 보시는 것은 방문 수에 넣지 않습니다.')}
if(location.hostname!=='happaming-lab.github.io'||navigator.webdriver||L.getItem('v-me'))return;
const P={'':'대문',workshop:'워크숍','workshop/dose-up':'온전한 도즈업','workshop/gift':'내게 주는 선물','workshop/talk':'말이 통하는 팀','workshop/energy':'활력 충전','workshop/jeju':'제주를 만나는 시간','workshop/party':'다 함께 큰 잔치',routine:'도즈업 루틴 만들기',taste:'맛보기 테스트',family:'부모와 아이'};
const p=P[location.pathname.replace(/index\.html$/,'').replace(/^\/|\/$/g,'')];if(!p)return;
const o={k:'v',p},day=new Date(Date.now()+324e5).toISOString().slice(0,10);
if(L.getItem('v-day')!==day){L.setItem('v-day',day);
const h=document.referrer?new URL(document.referrer).hostname:'';
o.f=!h||h===location.hostname?'바로 들어옴':([[/youtu/,'유튜브'],[/instagram/,'인스타그램'],[/naver/,'네이버'],[/google/,'구글'],[/daum|kakao/,'다음·카카오'],[/facebook/,'페이스북'],[/litt\.ly/,'링크 모음']].find(x=>x[0].test(h))||[0,'그 밖'])[1]}
fetch('https://script.google.com/macros/s/AKfycbyOgJOesu_sQa8rr25lQ454Gsc_OGE7iIuEQByb0FTAVPSblOyBQwCYgAH-3NC1FK6Y5w/exec',{method:'POST',body:JSON.stringify(o),keepalive:true}).catch(()=>{})
}catch(e){}})();
