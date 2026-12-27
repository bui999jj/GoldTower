{
const g=window.GT||{},$=s=>document.querySelectorAll(s),dial=(g.phone||'').replace(/[^0-9+]/g,'');
const webUrl=u=>/^https?:\/\//.test(u||'')?u:'';
const later={phone:'등록 예정',kakaoId:'등록 예정',address:'발산역 근처 (상세 주소 등록 예정)',hours:'예약 문의 시 안내',parking:'예약 문의 시 안내',company:''};
$('[data-t]').forEach(e=>{const k=e.dataset.t;e.textContent=g[k]||later[k]||''});
$('[data-call]').forEach(e=>{e.href=dial?'tel:'+dial:'reservation.html#contact';if(dial&&e.dataset.call)e.textContent='예약전화 '+g.phone});
$('[data-talk]').forEach(e=>{const u=webUrl(g.kakaoUrl);e.href=u||'reservation.html#contact';if(u){e.target='_blank';e.rel='noopener'}});
$('[data-map]').forEach(e=>{const u=webUrl(g.mapUrl);if(u){e.href=u;e.target='_blank';e.rel='noopener'}});
const m=document.getElementById('menu'),n=document.getElementById('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('on'));
const f=document.getElementById('ask');
if(f){
 const ids=['sys','day','time','num','memo'],el=i=>document.getElementById(i),msg=el('msg'),note=el('note');
 try{const d=JSON.parse(sessionStorage.gtAsk||'{}');ids.forEach(i=>{if(d[i])el(i).value=d[i]})}catch(e){}
 const want={'#ilbeonji':'제휴 셔츠룸 일번지','#luna':'제휴 셔츠룸 루나','#easyhub':'제휴 셔츠룸 이지 허브'}[location.hash];if(want){el('sys').value=want;f.scrollIntoView()}
 const make=()=>{msg.value=`[골든타워 예약 문의]\n시스템·가게: ${el('sys').value}\n날짜: ${el('day').value||'미정'}\n시간: ${el('time').value||'미정'}\n인원: ${el('num').value?el('num').value+'명':'미정'}\n요청사항: ${el('memo').value||'없음'}`;
  try{sessionStorage.gtAsk=JSON.stringify(Object.fromEntries(ids.map(i=>[i,el(i).value])))}catch(e){}};
 f.addEventListener('input',e=>{if(e.target!==msg){make();note.textContent=''}});make();
 f.addEventListener('submit',async e=>{e.preventDefault();try{await navigator.clipboard.writeText(msg.value);note.textContent='복사했습니다. 카카오톡 대화창에 붙여넣어 보내 주세요.'}catch(x){msg.focus();msg.select();note.textContent='자동 복사가 막혀 있습니다. 선택된 글을 직접 복사해 주세요.'}});
}
}
