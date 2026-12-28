/* Moore's law as motivation: a full description of nature doubles with every particle, so each doubling of transistors covers about one more. Counts: Wikipedia, single-die chips. */
{
const $=i=>document.getElementById(i),C=[[1971,'Intel 4004',2250],[1974,'Intel 8080',6000],[1978,'Intel 8086',29000],[1982,'Intel 80286',134000],[1985,'Intel 80386',275000],[1989,'Intel 80486',1180235],[1993,'Intel Pentium',3.1e6],[1997,'Intel Pentium II',7.5e6],[2000,'Intel Pentium 4',42e6],[2006,'Intel Core 2 Duo',291e6],[2008,'Intel Core i7',731e6],[2015,'IBM z13',3.99e9],[2017,'IBM z14',6.1e9],[2020,'Apple M1',16e9],[2022,'Nvidia H100',80e9],[2025,'Nvidia GB202',92.2e9]];
const fmt=v=>v>=1e9?+(v/1e9).toFixed(1)+' billion':v>=1e6?+(v/1e6).toFixed(1)+' million':Math.round(v).toLocaleString('en-US');
const svg=$('mo'),tip=$('moTip');let scale='log',mix=0,year=1971,timer=0,raf=0,pts=[];
$('moC').innerHTML='<i></i>'.repeat(27);
const last=()=>C.filter(c=>c[0]<=year).pop();
/* mix: 0 = log, 1 = linear; the switch animates between the two */
const draw=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;const L=54,R=W-16,T=16,B=H-28,nar=W<560;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
const x=y=>L+(y-1971)/(2025-1971)*(R-L),lg=v=>(Math.log10(v)-3)/8,ln=v=>v/1e11,yy=v=>B-(lg(v)*(1-mix)+ln(v)*mix)*(B-T);
let s=`<defs><clipPath id="moK"><rect x="${L}" y="${T}" width="${R-L}" height="${B-T+2}"/></clipPath></defs>`;
const tk=[[1e3,'1K'],[1e5,'100K'],[1e7,'10M'],[1e9,'1B'],[1e11,'100B']],tl=[[0,'0'],[25e9,'25B'],[5e10,'50B'],[75e9,'75B'],[1e11,'100B']];
const lay=(t,o,f)=>t.map(([v,n])=>`<g opacity="${o}"><path d="M${L} ${f(v)}H${R}" stroke="var(--line)"/><text x="${L-8}" y="${f(v)+5}" text-anchor="end">${n}</text></g>`).join('');
s+=lay(tk,1-mix,v=>B-lg(v)*(B-T))+lay(tl,mix,v=>B-ln(v)*(B-T));
for(const y of nar?[1971,1990,2010,2025]:[1971,1980,1990,2000,2010,2025])s+=`<text x="${x(y)}" y="${H-6}" text-anchor="${y===2025?'end':y===1971?'start':'middle'}">${y}</text>`;
let m='';for(let y=1971;y<=2025;y+=.5)m+=(m?'L':'M')+x(y).toFixed(1)+' '+yy(2250*2**((y-1971)/2)).toFixed(1);
s+=`<g clip-path="url(#moK)"><path d="${m}" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 5"/></g>`;
if(mix<.5&&!nar)s+=`<text x="${x(1994)}" y="${yy(2250*2**11.5)-10}" text-anchor="end" opacity="${1-2*mix}">Doubling every two years</text>`;
const V=C.filter(c=>c[0]<=year);pts=V.map(c=>[x(c[0]),yy(c[2]),c]);
s+=`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}" fill="none" stroke="var(--data)" stroke-width="2.5" stroke-linejoin="round"/>`;
pts.forEach((p,i)=>{const e=i===pts.length-1;s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${e?8:5}" fill="${e?'var(--brass)':'var(--data)'}" stroke="${e?'var(--ink)':'var(--bg)'}" stroke-width="2"/>`});
const show=nar?[0]:[0,5,11];if(mix<.5)pts.forEach((p,i)=>{if(show.includes(i)&&i<pts.length-1)s+=`<text class="k" x="${p[0]+12}" y="${p[1]+18}" opacity="${1-2*mix}">${p[2][1]}</text>`});
svg.innerHTML=s};
const read=()=>{const c=last(),m=c[2]/2250,d=Math.round(Math.log2(m));$('moName').textContent=c[1]+', '+c[0];$('moCount').textContent=fmt(c[2])+' transistors';$('moX').textContent='×'+fmt(m);$('moD').textContent=d?'transistors since 1971, after '+d+' doubling'+(d===1?'':'s'):'the starting point';$('moQ').style.visibility=d?'visible':'hidden';$('moP').textContent='+'+d+' particle'+(d===1?'':'s');[...$('moC').children].forEach((e,i)=>{e.classList.toggle('on',i<d);e.style.visibility=i<25?'visible':'hidden'});$('moY').value=year};
const set=y=>{year=y;tip.hidden=true;draw();read()};
const caption=()=>$('moCap').textContent=scale==='log'?'Transistors per chip. Each gridline is 100 times more, so steady doubling looks like a straight line.':'The same chips on an ordinary scale. Nearly all the growth is in the last few years.';
const show=v=>{$('moQ').hidden=v;$('moA').hidden=!v};$('moQ').onclick=()=>show(true);
const stop=()=>{clearInterval(timer);timer=0;$('moPlay').textContent='Play'};
$('moPlay').onclick=()=>{if(timer)return stop();if(year>=2025){show(false);set(1971)}$('moPlay').textContent='Pause';timer=setInterval(()=>{if(year>=2025)return stop();set(year+1)},130)};
$('moY').oninput=e=>{stop();set(+e.target.value)};
document.querySelectorAll('#p-moore [data-s]').forEach(b=>b.onclick=()=>{scale=b.dataset.s;document.querySelectorAll('#p-moore [data-s]').forEach(o=>o.setAttribute('aria-pressed',o===b));caption();cancelAnimationFrame(raf);const a=mix,z=scale==='lin'?1:0,t0=performance.now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches?1:700;const f=t=>{const u=Math.max(0,Math.min(1,(t-t0)/D));mix=a+(z-a)*u*u*(3-2*u);draw();if(u<1)raf=requestAnimationFrame(f)};tip.hidden=true;raf=requestAnimationFrame(f)});
const over=e=>{const r=svg.getBoundingClientRect(),k=svg.clientWidth/r.width,X=(e.clientX-r.left)*k,Y=(e.clientY-r.top)*k,p=pts.reduce((a,b)=>Math.abs(b[0]-X)<Math.abs(a[0]-X)?b:a,pts[0]);tip.innerHTML='<b></b><span></span>';tip.firstChild.textContent=fmt(p[2][2]);tip.lastChild.textContent=p[2][1]+', '+p[2][0];tip.hidden=false;tip.style.left=Math.max(0,Math.min(svg.clientWidth-tip.offsetWidth,p[0]-tip.offsetWidth/2))+'px';tip.style.top=(p[1]>tip.offsetHeight+18?p[1]-tip.offsetHeight-16:p[1]+18)+'px'};
svg.addEventListener('pointermove',over);svg.addEventListener('pointerdown',over);svg.addEventListener('pointerleave',()=>tip.hidden=true);
const ro=new ResizeObserver(draw);ro.observe(svg);caption();set(1971);
}
