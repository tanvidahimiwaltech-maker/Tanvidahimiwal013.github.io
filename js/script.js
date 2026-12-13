const IMG={
  "portrait": "assets/images/portrait.png",
  "podium": "assets/images/podium.jpg",
  "team": "assets/images/team.jpg",
  "laptop": "assets/images/laptop.jpg",
  "parking": "assets/images/parking.jpg",
  "aaksha": "assets/images/aaksha.jpg",
  "nexmeal": "assets/images/nexmeal.jpg"
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$('[data-img]').forEach(e=>e.src=IMG[e.dataset.img]);
// 3D doors intro
const doors=$('#doors');
setTimeout(()=>{doors.classList.add('open');setTimeout(()=>{document.body.classList.remove('lock');$('.big').classList.add('in')},650);setTimeout(()=>doors.remove(),1800)},1100);
// split letters (3D flip)
$$('.split').forEach(el=>{let k=0;el.innerHTML=el.dataset.t.split('|').map(l=>'<span class="ln">'+[...l].map(c=>`<span style="--i:${k++}">${c}</span>`).join('')+'</span>').join('')});
// cursor + mouse parallax
const dot=$('#dot'),pv=$('#pv'),me=$('#me');
addEventListener('mousemove',e=>{dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';pv.style.left=e.clientX+'px';pv.style.top=e.clientY+'px';
  const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  if(scrollY<innerHeight)me.style.transform=`rotateY(${x*14}deg) rotateX(${-y*8}deg)`;
  $$('.orb').forEach(o=>o.style.transform=`translate(${x*+o.dataset.d*2}px,${y*+o.dataset.d*2}px)`)});
$$('a,.sc').forEach(a=>{a.onmouseenter=()=>dot.classList.add('big');a.onmouseleave=()=>dot.classList.remove('big')});
// magnetic button
const cta=$('#cta');
cta.addEventListener('mousemove',e=>{const r=cta.getBoundingClientRect();cta.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.4}px)`});
cta.addEventListener('mouseleave',()=>cta.style.transform='');
// 3D tilt cards
$$('.tilt').forEach(t=>{t.addEventListener('mousemove',e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  t.style.transform=`perspective(900px) rotateY(${x*18}deg) rotateX(${-y*18}deg) scale(1.04)`});
  t.addEventListener('mouseleave',()=>t.style.transform='')});
// roles
const roles=['Engineering Student','Coder','Graphic Designer','Web Developer'];let ri=0;const rt=$('#rt');
setInterval(()=>{rt.style.transform='translateY(-120%)';rt.style.opacity=0;setTimeout(()=>{ri=(ri+1)%roles.length;rt.textContent=roles[ri];rt.style.transition='none';rt.style.transform='translateY(120%)';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{rt.style.transition='.6s';rt.style.transform='';rt.style.opacity=1}))},550)},2400);
// word reveal
const para=$('#para');para.innerHTML=para.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
const ws=$$('#para span');
// 3D skills carousel
const sk=[['C','C'],['</>','HTML'],['Py','Python'],['{ }','Web Development'],['▶','Video Editing'],['“ ”','Public Speaking'],['▣','Presenting'],['✎','Graphic Design']];
const ring=$('#ring'),N=sk.length,R=Math.round(85/Math.tan(Math.PI/N))+40;
ring.innerHTML=sk.map((s,i)=>`<div class="sc" style="transform:rotateY(${i*360/N}deg) translateZ(${R}px)"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
let ang=0,drag=false,lx=0;const st=$('#stage');
st.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX});
addEventListener('pointerup',()=>drag=false);
addEventListener('pointermove',e=>{if(drag){ang+=(e.clientX-lx)*.5;lx=e.clientX}});
(function lp(){if(!drag)ang+=.3;ring.style.transform=`translateZ(-${R}px) rotateY(${ang}deg) rotateX(-8deg)`;requestAnimationFrame(lp)})();
// marquee
$('#mq').innerHTML=('C++ ✦ HTML ✦ PYTHON ✦ WEB DEV ✦ DESIGN ✦ VIDEO EDITING ✦ ').repeat(8);
// scroll: progress bar, hero tilt-away, 3D section transitions, word lighting
const wraps=$$('.wrap'),hero=$('#hero');
function sc(){
  const h=innerHeight;
  $('#bar').style.transform=`scaleX(${scrollY/(document.body.scrollHeight-h||1)})`;
  const hp=Math.min(1,scrollY/h);hero.style.transform=`perspective(1200px) rotateX(${hp*14}deg) scale(${1-hp*.08})`;hero.style.opacity=1-hp*.5;
  wraps.forEach(s=>{const r=s.getBoundingClientRect();
    const p=Math.max(0,Math.min(1,(r.top-h*.2)/(h*.8))),q=Math.max(0,Math.min(1,(h*.2-r.bottom)/(h*.5)));
    s.style.transform=`perspective(1400px) rotateX(${p*16-q*8}deg) translateZ(${-p*140-q*60}px)`;s.style.opacity=1-p*.7-q*.5});
  const pr=para.getBoundingClientRect();let p=(h*.85-pr.top)/(pr.height+h*.3);p=Math.max(0,Math.min(1,p));
  ws.forEach((w,i)=>w.classList.toggle('on',i<p*ws.length*1.05));
}
addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);sc();
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.25});
$$('.rv,h2.split,footer .split').forEach(e=>io.observe(e));
// project preview (3D swing-in)
$$('.row').forEach(r=>{r.onmouseenter=()=>{pv.src=IMG[r.dataset.p];pv.classList.add('on');dot.classList.add('big')};
  r.onmouseleave=()=>{pv.classList.remove('on');dot.classList.remove('big')}});
