(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement, W=window.WORKSHOP||{};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||!window.gsap||!window.ScrollTrigger||/[?&]still\b/.test(location.search);
const NS='http://www.w3.org/2000/svg';
const wide=()=>innerWidth>=820;
if('scrollRestoration' in history) history.scrollRestoration='manual';

/* ---------- the message wall ----------
   f: file in assets/msg, w/h: its size, n: who, t: context, e: English meaning when the message is in Telugu */
const wall=[
 {f:'swathi',w:1116,h:2155,n:'Swathi',t:'PCOD. After the 22-day yoga program her periods came naturally.'},
 {f:'divya',w:1076,h:613,n:'Divya',e:'“Only because of Sirisha madam’s yoga could I get these wonderful results. I lost 12 kg, and I became pregnant too. You teach so well, madam. You explain until every single person understands.”'},
 {f:'s_photo',w:704,h:989,n:'Sarala, 37',t:'The photo she sent us at 5:22 in the morning.'},
 {f:'believed',w:904,h:708,n:'Name withheld',t:'PCOD, thyroid, high prolactin and several failed IUIs.'},
 {f:'saritha',w:1001,h:1882,n:'Saritha',e:'She lost 8 kg in 6 months and has kept it off for 2 years. “I have no fear about weight now. A healthy lifestyle has become my habit.”'},
 {f:'bhargavi',w:937,h:666,n:'Bhargavi',t:'Conceived in 3 months.'},
 {f:'narayani',w:794,h:1570,n:'Narayani',t:'PCOD, thyroid and irregular periods.'},
 {f:'lakshmid',w:726,h:622,n:'Lakshmi Devi',e:'“After joining your yoga classes my thyroid levels came down, and I got a positive result too. Your classes and motivation are very good, and I gained confidence.”'},
 {f:'sarala',w:804,h:1574,n:'Sarala, 37',t:'One miscarriage and high stress before she joined.'},
 {f:'withheld',w:920,h:1060,n:'Name withheld',t:'Conceived after several failed IUIs.'},
 {f:'bhavana',w:774,h:1312,n:'Bhavana',e:'She has PCOS and thyroid problems and doubted she could conceive naturally. She says the yoga, the diet changes and, most of all, the moral support from Shirisha madam and Dr. Srujana helped her.'},
 {f:'kalpana',w:726,h:414,n:'Kalpana',e:'“First my periods became regular. I used to cry over small things and was very sensitive. Now I am mentally strong. Whatever happens at home, I will not leave yoga.”'},
 {f:'gowri',w:706,h:1460,n:'Gowri',t:'Gestational diabetes found in her 4th month. Her baby was a healthy 3.5 kg.'},
 {f:'dhana',w:934,h:922,n:'Dhana',t:'PCOD. After 20 days of yoga.'}
];
{const p=$('#plane'),n=innerWidth>=820?4:2,cols=Array.from({length:n},()=>{const d=document.createElement('div');d.className='wall-col';d.h=0;p.append(d);return d});
 wall.forEach((m,i)=>{const c=cols.reduce((a,b)=>b.h<a.h?b:a);c.h+=m.h/m.w+.06;const b=document.createElement('button');b.type='button';b.className='wm-i';b.dataset.i=i;
  b.innerHTML=`<img src="assets/msg/${m.f}.webp" width="${m.w}" height="${m.h}" alt="Message from ${m.n}. Open to read." loading="lazy" decoding="async">`;c.append(b)})}
{const d=$('#lb'),im=$('#lbImg'),cp=$('#lbCap');
 $('#plane').addEventListener('click',e=>{const b=e.target.closest('.wm-i');if(!b)return;const m=wall[b.dataset.i];
  im.src=`assets/msg/${m.f}.webp`;im.width=m.w;im.height=m.h;im.alt='Message from '+m.n;cp.innerHTML='<b></b><span></span>';$('b',cp).textContent=m.n;$('span',cp).textContent=m.e||m.t||'';
  d.showModal();$('#lbIn').scrollTop=0;if(!still)gsap.fromTo('#lbImg,#lbCap',{y:60,opacity:0,scale:.94},{y:0,opacity:1,scale:1,duration:.6,stagger:.08,ease:'expo.out'})});
 $('#lbX').onclick=()=>d.close();$('#lbIn').addEventListener('click',e=>{if(e.target.id==='lbIn')d.close()})}

/* breath: a ribbon of fine waves */
{let d='';for(let k=-4;k<=4;k++){let p='';for(let x=22;x<=218;x+=4){const u=(x-22)/196,y=120+Math.sin(u*Math.PI*3)*k*13*Math.sin(u*Math.PI);p+=(p?'L':'M')+x+' '+y.toFixed(1)}d+=`<path${k%2?' class="hl"':''} d="${p}"/>`}$('#artBreath').innerHTML=d}

/* mandala, echoing the one in the video */
{let s='';[[40,8,26],[78,14,34],[118,18,40],[160,24,44]].forEach(([r,n,l])=>{for(let i=0;i<n;i++){const w=Math.PI*r/n*1.05;s+=`<path transform="rotate(${i*360/n}) translate(0 ${-r+14})" d="M0 0C${w} ${-l*.35} ${w*.7} ${-l*.8} 0 ${-l}C${-w*.7} ${-l*.8} ${-w} ${-l*.35} 0 0M0 ${-l*.2}L0 ${-l*.62}"/>`}s+=`<circle r="${r-12}"/>`});$('#mandala').innerHTML=$('#meHalo').innerHTML=`<g class="spin">${s}</g>`}

/* workshop details: the four boxes, the bar and the form all read config.js */
/* the price, everywhere it shows: old one cut, new one big */
const priceIn=e=>{if(!W.price)return;e.innerHTML='<span class="vh"></span>'+(W.oldPrice?'<s aria-hidden="true"></s>':'')+'<span aria-hidden="true">Just <b></b></span>';
 $('.vh',e).textContent=`Workshop price: just ${W.price}${W.oldPrice?', not '+W.oldPrice:''}`;if(W.oldPrice)$('s',e).textContent=W.oldPrice;$('b',e).textContent=W.price};
{const box=(k,big,small)=>{const d=$(`[data-f=${k}]`),v=$('dd',d);d.hidden=!big;v.textContent=big||'';if(small){const s=document.createElement('small');s.textContent=small;v.append(s)}};
 box('date',W.date,W.day);box('time',W.time,W.zone);box('language',W.language);box('live',W.live);
 $('#calN').textContent=((W.date||'').match(/\d+/)||[''])[0];
 const hr=+((W.time||'').match(/\d+/)||[12])[0];$('#hHr').setAttribute('transform',`rotate(${hr%12*30} 12 12)`);
 const at=[W.date,W.time].filter(Boolean).join(', '),how=[W.live&&'Live '+W.live[0].toLowerCase()+W.live.slice(1),W.language&&'in '+W.language].filter(Boolean).join(', ');
 $$('.price').forEach(priceIn);$('#shD').textContent=[at,how].filter(Boolean).join('. ');
 if(W.price){const p=$('#bar1');p.className='pr';p.textContent=W.price;if(W.oldPrice){const s=document.createElement('s');s.textContent=W.oldPrice;p.append(s)}$('#bar2').textContent=at;$$('[data-cta]').forEach(e=>e.textContent='Join now for '+W.price);
  $('#joinLead').textContent=`Fill in a short form, pay ${W.price}, and join our WhatsApp community.`;$('#bar').setAttribute('aria-label',`Join now for ${W.price}. ${at}`)}
 else{$('#bar1').textContent=at||'Join the workshop';$('#bar2').textContent=how}
 const rows=[['Date',W.date,W.day],['Time',W.time,W.zone],['Language',W.language],['Live',W.live],['Seats',W.seats]].filter(r=>r[1]);
 if(rows.length){const d=$('#when');rows.forEach(([k,v,s])=>{const x=document.createElement('div'),t=document.createElement('dt'),y=document.createElement('dd');t.textContent=k;y.textContent=v;if(s){const m=document.createElement('small');m.textContent=s;y.append(m)}x.append(t,y);d.append(x)});d.hidden=false}
 if(W.phoneLabel){$('#tel').textContent=W.phoneLabel;$('#tel').href='tel:+'+W.whatsapp}}

/* the owner's portrait takes the figure's place inside the leaf ring. Without a photo the logo simply stays */
let showPhoto=()=>{$('#mePhoto').hidden=false;$('#meFig').style.display='none'};
if(W.photo){const i=$('#mePhoto');i.onload=()=>{$('#hero').classList.add('has');showPhoto()};i.src=W.photo}

/* Join now opens the short form; the form opens the payment page.
   The details stay in this browser tab (sessionStorage), never in the web address */
const KEY='srn-join', saved=()=>{try{return JSON.parse(sessionStorage.getItem(KEY))||{}}catch(e){return{}}};
const phone=v=>{v=v.replace(/[\s().-]/g,'').replace(/^00/,'+');const m=v.match(/^(?:\+91|91|0)?([6-9]\d{9})$/);if(m)return'+91'+m[1];return/^\+(?!91)\d{8,15}$/.test(v)?v:''};
{const d=$('#sheet'),n=$('#nm'),p=$('#ph');
 const open=()=>{if(d.open)return;const s=saved();if(!n.value&&s.name)n.value=s.name;if(!p.value&&s.phone)p.value=s.phone;const w=s.why&&$$('input[name=why]').find(i=>i.value===s.why);if(w&&!$('input[name=why]:checked'))w.checked=true;d.showModal();d.scrollTop=0};
 const bad=(i,m)=>{const e=$('#'+i.id+'E');e.textContent=m||'';m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');return!!m};
 $$('[data-join]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();open()}));
 $('#shX').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});
 [n,p].forEach(i=>i.addEventListener('input',()=>bad(i)));
 $('#form').addEventListener('submit',e=>{e.preventDefault();const name=n.value.trim().replace(/\s+/g,' '),tel=phone(p.value),why=$('input[name=why]:checked');
  const a=bad(n,name?'':'Please type your name.'),b=bad(p,tel?'':p.value.trim()?'Please check this number. It should have 10 digits.':'Please type your WhatsApp number.');
  if(a||b){(a?n:p).focus();return}
  try{sessionStorage.setItem(KEY,JSON.stringify({name,phone:tel,why:why?why.value:''}))}catch(x){}
  location.href=W.paymentLink||'pay.html'});
 if(location.hash==='#form'){history.replaceState(null,'',location.pathname+location.search);open()}}

/* the one button: in reach whenever the cover's own button is not, away during the video */
const bar=(()=>{const o={ready:still,cta:false,join:false,vid:false},b=$('#bar'),s=()=>b.classList.toggle('on',o.ready&&!o.cta&&!o.join&&!o.vid);
 new IntersectionObserver(([e])=>{o.cta=e.isIntersecting;s()},{threshold:.5}).observe($('#heroCta'));
 new IntersectionObserver(([e])=>{o.join=e.isIntersecting;s()},{threshold:.5}).observe($('#passCta'));
 s();return{set(k,v){o[k]=v;s()}}})();

/* video */
{const v=$('#vid'),f=$('#vframe');$('#play').onclick=()=>{v.controls=true;v.play()};
 v.onplay=()=>{f.classList.add('playing');bar.set('vid',true)};v.onpause=()=>{if(still)bar.set('vid',false)};v.onended=()=>{f.classList.remove('playing');v.controls=false};
 new IntersectionObserver(([e])=>{if(!e.isIntersecting&&!v.paused)v.pause()},{threshold:.1}).observe(f)}

/* ---------- the sky: night, plum, teal night, dawn, day, forest, day ---------- */
const P={
 night:['#0d1b2e','#10263c','#163a50','#22555f'], deep:['#0d1b2e','#0d1b2e','#0d1b2e','#0d1b2e'],
 plum0:['#1f1631','#1f1631','#1f1631','#1f1631'], plum:['#1f1631','#3d1d45','#6a2b5d','#2a1838'], teal:['#0a1a2a','#0f3140','#1d5557','#0d2433'],
 first:['#dcebd2','#edf4e4','#f6f8ee','#d9e9bd'], day:['#f4f8ec','#fbfcf6','#eaf3d8','#cfe3a4'], forest:['#101f0f','#1b3119','#33562a','#142611']};
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
for(const k in P)P[k]=P[k].flatMap(rgb);
const sky=(()=>{const c=$('#sky');let gl,U={},cur=P.night.slice(),goal=P.night.slice(),stops=[],last=0,ok=false;
 try{gl=c.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'})}catch(e){}
 if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r;uniform float t;uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;
void main(){vec2 u=gl_FragCoord.xy/r;vec2 q=vec2(u.x*min(r.x/r.y,1.6)*1.5,u.y);
float n=sin(q.x*2.3+t*.23+sin(q.y*2.9-t*.19)*1.4)+sin(q.y*3.3-t*.21+sin(q.x*2.1+t*.15)*1.7);
float y=clamp(1.-u.y+n*.085,0.,1.)*3.;
vec3 c=mix(c0,c1,smoothstep(0.,1.,y));c=mix(c,c2,smoothstep(1.,2.,y));c=mix(c,c3,smoothstep(2.,3.,y));
float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(g-.5)*.012,1.);}`));
  gl.linkProgram(p);ok=gl.getProgramParameter(p,gl.LINK_STATUS);
  if(ok){gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);['r','t','c0','c1','c2','c3'].forEach(k=>U[k]=gl.getUniformLocation(p,k))}}
 const css=v=>'#'+v.map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('');
 const size=()=>{const s=.5;c.width=Math.max(2,c.clientWidth*s);c.height=Math.max(2,c.clientHeight*s);if(ok){gl.viewport(0,0,c.width,c.height)}};
 const draw=t=>{if(ok){gl.uniform2f(U.r,c.width,c.height);gl.uniform1f(U.t,t);for(let i=0;i<4;i++)gl.uniform3f(U['c'+i],cur[i*3],cur[i*3+1],cur[i*3+2]);gl.drawArrays(gl.TRIANGLES,0,3)}
  else c.style.background=`linear-gradient(${[0,3,6,9].map(i=>css(cur.slice(i,i+3))).join(',')})`};
 const plan=()=>{const at=s=>{const e=$(s);return[e.getBoundingClientRect().top+scrollY,e.offsetHeight]},h=innerHeight,z=[];const add=(y,k)=>z.push([y,P[k]]);
  const[he]=at('#said'),[li,lh]=at('#lines'),[ch,cl]=at('#chat'),[dr,dl]=at('#docsRun'),[wa,wl]=at('#wall'),[le,ll]=at('#learn'),[vi,vl]=at('#video'),[en]=at('#end');
  add(0,'night');add(he,'night');add(li-h*.7,'night');add(li-h*.1,'deep');add(li+(lh-h)*.76,'deep');add(li+(lh-h)*.92,'plum0');add(ch-h*.55,'plum0');
  add(ch,'plum');add(ch+cl-h,'plum');add(dr-h*.9,'teal');add(dr+dl-h,'teal');add(wa-h*.12,'first');add(wa+wl-h,'first');add(le,'day');add(le+ll-h,'day');add(vi-h*.1,'forest');add(vi+vl-h,'forest');add(en-h*.25,'day');add(1e9,'day');stops=z};
 const aim=y=>{let i=0;while(i<stops.length-2&&stops[i+1][0]<=y)i++;const[a,p]=stops[i],[b,q]=stops[i+1],k=Math.min(1,Math.max(0,(y-a)/Math.max(1,b-a)));for(let j=0;j<12;j++)goal[j]=p[j]+(q[j]-p[j])*k};
 const tick=(t,force)=>{if(!force&&t-last<.03)return;const f=force?1:1-Math.pow(.0009,Math.min(.1,t-last));last=t;aim(scrollY);for(let j=0;j<12;j++)cur[j]+=(goal[j]-cur[j])*f;draw(t)};
 return{size,plan,tick}})();
sky.size();sky.plan();sky.tick(0,true);
addEventListener('resize',()=>{sky.size();sky.plan()});

if(still){root.classList.add('still');sky.plan();const f=()=>sky.tick(3,true);addEventListener('scroll',f,{passive:true});addEventListener('load',()=>{sky.plan();f()});f();return}

/* ================= motion ================= */
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
const vh=()=>innerHeight, scrub=.5;
scrollTo(0,0);
gsap.ticker.add(t=>{if(!document.hidden)sky.tick(t)});

/* ---------- logo loader ---------- */
const use=(id,p)=>{const u=document.createElementNS(NS,'use');u.setAttribute('href','#'+id);p.append(u);return u};
const stem=[[716,215],[740,262],[1325,340],[1402,615],[1624,730],[1464,990],[1535,1130]];
const leaves=stem.map((o,i)=>{const u=use('l-leaf'+(i+1),$('#ldLeaves'));gsap.set(u,{svgOrigin:o.join(' '),scale:0,rotation:i%2?32:-32});return u});
const letters=Array.from({length:13},(_,i)=>use('l-t'+(i+1),$('#ldText')));
letters.forEach(l=>gsap.set(l,{y:70,opacity:0}));
root.classList.add('loading');
gsap.set('#riseRect',{attr:{y:1500,height:0}});
gsap.set('#disc',{autoAlpha:0});gsap.set('.ln>span',{yPercent:130});gsap.set('#mk',{backgroundSize:'0% 42%'});gsap.set('.brand,.ev,.hero-sub',{y:22,opacity:0});gsap.set('#meCard',{y:60,opacity:0});gsap.set('#price',{y:22,opacity:0,'--cut':0});gsap.set('#price>span:last-child',{opacity:0,scale:.3,transformOrigin:'0% 50%'});
gsap.set('.facts>div,#heroCta',{y:54,rotationX:-46,opacity:0,transformOrigin:'50% 0'});
gsap.set('#meGlow,#meFront',{opacity:0});
/* the figure rises away, the disc lights up, and she comes up through the ring */
showPhoto=()=>{const i=$('#mePhoto');if(!finished||!i.hidden)return;i.hidden=false;
 gsap.timeline().to('#meFig',{opacity:0,scale:.86,transformOrigin:'50% 60%',duration:.5,ease:'power2.in'},0)
  .fromTo('#meGlow',{opacity:0,scale:.7},{opacity:1,scale:1,duration:1.1,ease:'expo.out'},.25)
  .fromTo(i,{yPercent:101},{yPercent:0,duration:1.35,ease:'expo.out'},.3)
  .fromTo('#meFront use',{opacity:0,scale:.2,svgOrigin:n=>n?'1535 1130':'1464 990'},{opacity:1,scale:1,duration:.9,stagger:.12,ease:'back.out(1.6)'},.95).set('#meFront',{opacity:1},.95)};
/* one message waits in the pile */
const front=$('#front'),pile=()=>wide()?{x:0,y:vh()*.2,scale:.62,rotation:-3}:{x:-innerWidth*.13,y:vh()*.27,scale:.68,rotation:-4};
gsap.set(front,{xPercent:-50,yPercent:-50,x:()=>pile().x,y:()=>pile().y,scale:()=>pile().scale,rotation:()=>pile().rotation});
gsap.set('#heroSrc',{autoAlpha:0});gsap.set('#front .hl',{scaleX:0});gsap.set('#front .veil',{opacity:0});

const intro=gsap.timeline({paused:true})
 .to('.ln>span',{yPercent:0,duration:1.3,stagger:.12,ease:'expo.out'},0)
 .to('.brand,.ev,.hero-sub',{y:0,opacity:1,duration:.9,stagger:.09,ease:'power3.out'},.15)
 .to('#meCard',{y:0,opacity:1,duration:1.2,ease:'expo.out'},.55)
 .to('#mk',{backgroundSize:'100% 42%',duration:.8,ease:'power2.inOut'},.95)
 /* the old price shows, gets cut, and the new one lands */
 .to('#price',{y:0,opacity:1,duration:.8,ease:'power3.out'},.5)
 .to('#price',{'--cut':1,duration:.45,ease:'power2.inOut'},1.35)
 .to('#price>span:last-child',{opacity:1,scale:1,duration:.7,ease:'back.out(2)'},1.7);

let finished=false;
const iris={r:0,x:0,y:0};
const load=gsap.timeline({delay:.15})
 .to('.g-main',{strokeDashoffset:0,duration:1.7,ease:'power2.inOut'},0)
 .to('.g-b3',{strokeDashoffset:0,duration:.6,ease:'power2.out'},.92)
 .to('.g-b2',{strokeDashoffset:0,duration:.6,ease:'power2.out'},1.06)
 .to('.g-b1',{strokeDashoffset:0,duration:.6,ease:'power2.out'},1.2)
 .to('.g-leaf',{strokeDashoffset:0,duration:.6,ease:'power2.out'},1.5)
 .to([...leaves].reverse(),{scale:1,rotation:0,duration:.95,stagger:.09,ease:'power3.out'},1.05)
 .to('#riseRect',{attr:{y:450,height:1050},duration:1.25,ease:'power2.inOut'},.55)
 .to(letters,{y:0,opacity:1,duration:.8,stagger:.045,ease:'power3.out'},1.45)
 .to('.loader-skip',{opacity:0,duration:.2},2.5)
 .add(()=>{ /* the white screen closes into the round frame, and the logo becomes its leaf ring */
   $('#ringG').removeAttribute('mask');$('#ldFig').removeAttribute('clip-path');
   const d=$('#discBg').getBoundingClientRect(),t=$('#discLogo').getBoundingClientRect(),l=$('#loaderLogo').getBoundingClientRect(),bg=$('#loaderBg');
   Object.assign(iris,{x:innerWidth/2,y:innerHeight/2,r:Math.hypot(innerWidth,innerHeight)/2+10});
   gsap.timeline({onComplete:done})
    .to(iris,{x:d.left+d.width/2,y:d.top+d.height/2,r:d.width/2,duration:1.25,ease:'expo.inOut',onUpdate(){bg.style.clipPath=`circle(${iris.r}px at ${iris.x}px ${iris.y}px)`}},0)
    .to('#loaderLogo',{x:`+=${t.left+t.width/2-l.left-l.width/2}`,y:`+=${t.top+t.height/2-l.top-l.height/2}`,scale:t.width/l.width,duration:1.25,ease:'expo.inOut'},0)
    .to(letters,{opacity:0,duration:.35,stagger:.015},.1)
    .to('#ldFig',{scale:.92,y:-.035*1600,svgOrigin:'993 920',duration:1.25,ease:'expo.inOut'},0)
    .add(()=>intro.play(),.6);
 },2.75);
function done(){if(finished)return;finished=true;gsap.set('#disc',{autoAlpha:1});$('#loader').remove();root.classList.remove('loading');intro.play();scenes();if($('#hero').classList.contains('has'))showPhoto();setTimeout(()=>bar.set('ready',true),700)}
$('#loader').addEventListener('click',()=>{if(load.time()<2.6)load.time(2.6)});
setTimeout(()=>{if(!finished){load.kill();done()}},8000);

/* ---------- scroll scenes ---------- */
function scenes(){
gsap.ticker.lagSmoothing(0); /* keep real time on slow phones */
const tl=(trigger,o={})=>gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger,start:'top top',end:'bottom bottom',scrub,invalidateOnRefresh:true,...o}});

/* cover: the boxes tip up into place, the clock runs to the hour, the leaf ring turns as you leave */
{const d=intro.progress()<1&&$('#facts').getBoundingClientRect().top<vh()*.96?.75:0;
 gsap.timeline({delay:d,scrollTrigger:{trigger:'#facts',start:'top 96%'}})
  .to('.facts>div,#heroCta',{y:0,rotationX:0,opacity:1,duration:1,stagger:.1,ease:'expo.out'},0)
  .from('.facts .ic',{scale:.4,duration:.7,stagger:.1,ease:'back.out(1.8)'},.12)
  .from('#hMin',{rotation:-720,svgOrigin:'12 12',duration:1.9,ease:'power3.out'},.2)
  .from('#hHr',{rotation:'-=150',svgOrigin:'12 12',duration:1.9,ease:'power3.out'},.2);
 const t=tl('#hero',{end:'bottom top',onUpdate(s){if(s.progress>.02&&intro.progress()<1)intro.progress(1)}});
 t.to('.me-ring',{rotation:-38,transformOrigin:'50% 50%',duration:1},0).to('#meHalo',{scale:1.35,transformOrigin:'50% 50%',duration:1},0)}

/* the pile rises, flies past, one message comes forward, and it says the headline */
{const l=$('#lit'),txt=l.textContent;l.setAttribute('aria-label',txt);l.innerHTML=txt.split(' ').map(w=>`<span aria-hidden="true">${w}</span>`).join(' ');
 const t=tl('#said',{start:'top bottom'}),p=()=>pile(),up=(e,y,r)=>t.fromTo(e,{y:()=>vh()*y,rotation:r},{y:0,rotation:0,duration:1.1,ease:'power1.out',immediateRender:true},0);
 up('.f1',.3,16);up('.f2',.62,-20);up('.f3',.5,12);up('.f4',.16,-14);
 t.fromTo(front,{y:()=>p().y+vh()*.42,rotation:-18},{y:()=>p().y,rotation:()=>p().rotation,duration:1.1,ease:'power1.out',immediateRender:true},0)
  .to('#saidH',{y:()=>-vh()*.22,opacity:0,duration:.34,ease:'power1.in'},1.22)
  .to('.f1',{x:()=>innerWidth*.7,y:()=>-vh()*1.05,scale:1.7,rotation:22,duration:.52,ease:'power2.in'},1.24)
  .to('.f2',{x:()=>-innerWidth*.7,y:()=>-vh()*1.05,scale:1.8,rotation:-26,duration:.52,ease:'power2.in'},1.27)
  .to('.f3',{x:()=>innerWidth*.6,y:()=>-vh()*1.3,scale:1.4,rotation:12,duration:.56,ease:'power2.in'},1.24)
  .to('.f4',{x:()=>-innerWidth*.4,y:()=>-vh()*.8,scale:1.5,duration:.46,ease:'power2.in'},1.2)
  .to(front,{x:0,y:()=>-vh()*.13,scale:1,rotation:0,duration:.5,ease:'power2.inOut'},1.4)
  .to('#front .veil',{opacity:1,duration:.15},1.92).to('#front .hl',{scaleX:1,duration:.15,stagger:.13,ease:'power1.inOut'},1.94)
  .set('#heroSrc',{autoAlpha:1},2.04).fromTo('#lit span',{opacity:0,y:18},{opacity:1,y:0,duration:.12,stagger:.022,ease:'power2.out'},2.06).fromTo('.hero-src .by',{opacity:0},{opacity:1,duration:.15},2.46)
  .to({}, {duration:.39})}

/* two pink lines */
{const st=$$('#lnSteps p'),t=tl('#lines');gsap.set(st.slice(1),{opacity:0});gsap.set('#lnGlow',{opacity:0});const seg=$$('#lnSeg i');gsap.set('#lnFinal h2,#lnFinal blockquote,#lnFinal .by,#lnFinal .fine',{opacity:0});gsap.set('#l1,#l2',{opacity:0});gsap.set('.kit',{y:()=>vh()*1.1});
 st.forEach((p,i)=>{if(i)t.fromTo(p,{opacity:0,scale:.9,y:70},{opacity:1,scale:1,y:0,duration:.5,ease:'power2.out'},i);t.fromTo(seg[i],{'--p':0},{'--p':1,duration:.85},i);t.to(p,{opacity:0,scale:1.06,y:-60,duration:.36,ease:'power2.in'},i+.72)});
 t.to('#lnSeg',{opacity:0,duration:.25},4.8);
 t.fromTo('.kit',{y:()=>vh()*1.1,rotation:-34,scale:.8},{y:()=>vh()*.2,rotation:-4,scale:1.06,duration:.95,ease:'power2.out'},4.95)
  /* a drop falls in, the dye runs across, C shows first, then T */
  .fromTo('#kDrop',{y:-190,opacity:0},{y:-60,opacity:1,duration:.25,ease:'power1.in'},5.95)
  .to('#kDrop',{y:22,scaleX:1.25,scaleY:.4,transformOrigin:'50% 100%',duration:.2,ease:'power2.in'},6.2).to('#kDrop',{opacity:0,duration:.08},6.36)
  .to('#kWet',{opacity:.5,duration:.15},6.36).to('#kWet',{opacity:.12,duration:.9},6.8)
  .set('#kFlow',{opacity:1},6.5).fromTo('#kFlow',{x:-200},{x:0,duration:.6},6.5).to('#kFlow',{opacity:0,duration:.7},7.15)
  .to('#l1',{opacity:1,duration:.5},7).to('#l2',{opacity:.92,duration:.9},7.45)
  .to('.kit',{y:0,scale:1,rotation:0,duration:.7,ease:'power2.inOut'},7.75)
  .to('#lnGlow',{opacity:1,duration:1.1},7.1)
  .fromTo('#lnFinal h2',{y:60,opacity:0},{y:0,opacity:1,duration:.5,ease:'power2.out'},8.25)
  .fromTo('#lnFinal blockquote,#lnFinal .by,#lnFinal .fine',{y:30,opacity:0},{y:0,opacity:1,duration:.4,stagger:.15,ease:'power2.out'},8.5)
  .to({}, {duration:.9})}

/* headings rise word by word from behind a line */
$$('h2.rise').forEach(h=>{const t=h.textContent;h.setAttribute('aria-label',t);h.innerHTML=t.split(' ').map(w=>`<span class="wm" aria-hidden="true"><span>${w}</span></span>`).join(' ');
 gsap.from($$('.wm>span',h),{yPercent:125,duration:1.15,stagger:.075,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%'}})});
$$('p.rise').forEach(e=>gsap.from(e,{y:26,opacity:0,duration:1,delay:.2,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 92%'}}));

/* the chat arrives, bubble by bubble */
{const b=$$('#thread .bub'),t=tl('#chat',{start:'top 35%'});
 b.forEach((e,i)=>t.fromTo(e,{opacity:0,scale:.3,y:70,rotation:i===2?8:-8},{opacity:1,scale:1,y:0,rotation:0,duration:i===1?.55:.4,ease:'power3.out'},.35+i*.62));
 t.fromTo('.pic img:first-child',{scale:1.35},{scale:1,duration:1.1,ease:'power2.out'},.97).fromTo('#chatCap',{opacity:0,y:30},{opacity:1,y:0,duration:.35,ease:'power2.out'},2)
  .to('#thread',{scale:1.05,duration:.8,ease:'power1.inOut'},2.1).to({}, {duration:.35})}

/* each message shown whole, then read up close with a marker */
{const ds=$$('#docsRun .doc'),cp=$$('#docsCap p'),t=tl('#docsRun',{start:'top 55%'}),S=2;
 ds.forEach((d,i)=>{const ar=+d.dataset.ar,k=+d.dataset.k,W0=()=>d.offsetWidth,fit=()=>Math.min(ar<1?.86:.8,vh()*(wide()?.6:.62)/(W0()*ar)),side=i%2?1:-1,at=i*S;
  gsap.set(d,{xPercent:-50,yPercent:-50});gsap.set($$('.hl',d),{scaleX:0});gsap.set($$('.veil',d),{opacity:0});gsap.set(cp[i],{opacity:0});
  t.fromTo(d,{y:()=>vh()*1.05,x:()=>side*innerWidth*.22,rotationX:-58,rotation:side*16,scale:()=>fit()*.8},{y:0,x:0,rotationX:0,rotation:side*2.2,scale:fit,duration:.72,ease:'power2.out'},at)
   .fromTo(cp[i],{opacity:0,y:34},{opacity:1,y:0,duration:.25,ease:'power2.out'},at+.5)
   .to(d,{scale:1,rotation:0,y:()=>-(k-.5)*W0()*ar,duration:.46,ease:'power2.inOut'},at+.88)
   .to($$('.veil',d),{opacity:1,duration:.22},at+1.14)
   .to($$('.hl',d),{scaleX:1,duration:.17,stagger:.14,ease:'power1.inOut'},at+1.24);
  if(i<ds.length-1)t.to(d,{y:()=>-(k-.5)*W0()*ar-vh()*1.15-W0()*ar*Math.max(0,1-k),rotationX:34,rotation:-side*7,duration:.62,ease:'power2.in'},at+1.72).to(cp[i],{opacity:0,y:-26,duration:.2},at+1.72)});
 t.to({}, {duration:.35})}

/* the wall leans back, drifts, then stands up to be read */
{const c=$$('.wall-col'),view=()=>vh()*(wide()?.68:.58),t=tl('#wall',{start:'top bottom'});
 const fitw=()=>Math.min(1,(innerWidth-28)/$('#plane').offsetWidth);
 t.fromTo('#plane',{xPercent:-50,rotationX:46,rotationZ:-13,scale:1.18,y:()=>vh()*.34,transformOrigin:'50% 30%'},{rotationX:26,rotationZ:-9,scale:1.06,y:0,duration:1.1},0)
  .to('#plane',{rotationX:0,rotationZ:0,scale:fitw,duration:1.3,ease:'power2.inOut'},1.3).to({}, {duration:.8});
 c.forEach((e,i)=>{const run=()=>Math.max(0,e.offsetHeight*fitw()-view()+24)/fitw();t.fromTo(e,{y:()=>i%2?-run()*.86:-20},{y:()=>i%2?-6:-run(),duration:3.2},0)})}

/* the logo ring turns a quarter for every chapter */
{const a=$$('#steps article'),n=$$('.nd'),w=$('#wheel'),o={r:58},t=tl('#learn',{start:'top 60%'}),put=()=>{w.style.setProperty('--r',o.r.toFixed(2)+'deg');const k=Math.round(-o.r/52);n.forEach((e,i)=>e.classList.toggle('on',i===k&&Math.abs(-o.r/52-k)<.36))};
 gsap.set(a.slice(1),{opacity:0});put();
 t.to(o,{r:0,duration:.8,ease:'power2.out',onUpdate:put},0).fromTo('#wheel',{y:()=>vh()*.4,scale:.8},{y:0,scale:1,duration:.8,ease:'power2.out'},0).fromTo('.learn h2',{opacity:0},{opacity:1,duration:.3},.4);
 a.forEach((e,i)=>{const at=.45+i;t.fromTo(e.children,{opacity:0,y:44},{opacity:1,y:0,duration:.26,stagger:.07,ease:'power2.out',immediateRender:true},at);if(i)t.set(e,{opacity:1},at);
  if(i<3)t.to(e.children,{opacity:0,y:-36,duration:.2,stagger:.03,ease:'power2.in'},at+.68).to(o,{r:-52*(i+1),duration:.52,ease:'power2.inOut',onUpdate:put},at+.66)});
 t.to({}, {duration:.3})}

/* the video opens from a card to the full screen */
{const t=tl('#video',{start:'top 80%'});
 t.fromTo('#vframe',{scale:.5,y:()=>vh()*.4,rotation:-7,borderRadius:42},{scale:.62,y:()=>vh()*.09,rotation:0,duration:.8,ease:'power2.out'},0)
  .to('#vframe',{scale:1,y:0,borderRadius:()=>wide()?16:0,duration:.9,ease:'power2.inOut'},.95).to('#vidH',{y:()=>-vh()*.12,opacity:0,duration:.4,ease:'power1.in'},1)
  .fromTo('.play',{scale:1.5},{scale:1,duration:.9},.95).fromTo('#vnote',{opacity:0,y:24},{opacity:1,y:0,duration:.3},1.6).to({}, {duration:.5});
 gsap.fromTo('#mandala',{scale:.6},{scale:1.25,transformOrigin:'50% 50%',ease:'none',scrollTrigger:{trigger:'#video',start:'top bottom',end:'bottom top',scrub}});
 ScrollTrigger.create({trigger:'#video',start:'top 20%',end:'bottom 80%',onToggle:s=>bar.set('vid',s.isActive)})}

/* counters */
const count=(e,st)=>{const to=+e.dataset.count,dec=+e.dataset.dec||0,o={v:0};gsap.to(o,{v:to,duration:1.6,ease:'power3.out',scrollTrigger:st,onUpdate(){e.textContent=o.v.toLocaleString('en-IN',{minimumFractionDigits:dec,maximumFractionDigits:dec})+(e.dataset.suf||'')}})};

$$('.nums [data-count]').forEach((e,i)=>{count(e,{trigger:e,start:'top 85%'});gsap.fromTo(e.parentNode,{x:()=>(i?1:-1)*innerWidth*.22},{x:0,ease:'none',scrollTrigger:{trigger:e,start:'top bottom',end:'center 52%',scrub,invalidateOnRefresh:true}})});
gsap.from('#pass',{y:120,rotationX:-22,transformPerspective:1100,transformOrigin:'50% 0',ease:'none',scrollTrigger:{trigger:'#pass',start:'top bottom',end:'top 52%',scrub}});
gsap.from('details',{y:30,opacity:0,stagger:.09,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'details',start:'top 90%'}});

let rf;$$('details').forEach(d=>d.addEventListener('toggle',()=>{clearTimeout(rf);rf=setTimeout(()=>ScrollTrigger.refresh(),620)}));
ScrollTrigger.addEventListener('refresh',sky.plan);ScrollTrigger.refresh();
document.fonts&&document.fonts.ready.then(()=>ScrollTrigger.refresh());
}
})();
