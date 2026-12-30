/* pay.html (temporary) and welcome.html. Values come from config.js; the person's details from this browser tab. */
(() => {
const $=s=>document.querySelector(s), W=window.WORKSHOP||{}, KEY='srn-join';
let me={};try{me=JSON.parse(sessionStorage.getItem(KEY))||{}}catch(e){}
const when=[[W.day,W.date].filter(Boolean).join(', '),[W.time,W.zone].filter(Boolean).join(' ')].filter(Boolean).join(', ');
const how=[W.live&&'Live '+W.live[0].toLowerCase()+W.live.slice(1),W.language&&'in '+W.language].filter(Boolean).join(', ');
document.querySelectorAll('[data-w]').forEach(e=>e.textContent=W[e.dataset.w]||'');
$('#at').innerText=[when,how].filter(Boolean).join('\n');

const pay=$('#pay');
if(pay){
 if(W.paymentLink){location.replace(W.paymentLink);return}
 if(!me.name||!me.phone){location.replace('index.html#form');return}
 $('#pName').textContent=me.name;$('#pPhone').textContent=me.phone.replace(/^(\+91)(\d{5})(\d{5})$/,'$1 $2 $3');$('#old').textContent=W.oldPrice||'';
 pay.onclick=()=>{pay.disabled=true;$('#payT').textContent='Completing';me.paid='test';try{sessionStorage.setItem(KEY,JSON.stringify(me))}catch(e){}
  setTimeout(()=>location.replace('welcome.html'),900)};
 return}

/* welcome: while the test payment is in use, only people who finished it get here */
if(!W.paymentLink&&!me.paid){location.replace('index.html');return}
if(me.name)$('#hi').textContent=`You are in, ${me.name.split(' ')[0]}.`;
$('#burst').innerHTML=Array.from({length:10},(_,i)=>`<path style="--i:${i};--a:${i*36}deg" d="M0 0C9-8 9-20 0-30C-9-20-9-8 0 0Z"/>`).join('');
const wa=$('#wa'),note=$('#note');
if(W.community)wa.href=W.community;
else{wa.href=`https://wa.me/${W.whatsapp}?text=${encodeURIComponent(`Namaste, I am ${me.name||''}. I would like to join the workshop community.`)}`;
 note.textContent='The community link is not added yet. For now this button opens a chat with SR Nithya Yoga.';note.hidden=false}
})();
