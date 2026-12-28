/* Četiri pokusa. Isti kod kao na stranici "Quantum computing for sellers". */
{
const $=i=>document.getElementById(i),hr=(v,d=0)=>v.toLocaleString('en-US',{maximumFractionDigits:d});
const press=(box,b)=>[...box.children].forEach(x=>x.setAttribute('aria-pressed',x===b));



let p=50,got=null;const put=n=>n+(n===1?' time':' times');
const show=()=>{$('barT').textContent='What will the next catch show?';$('hundredT').textContent='';const one=got===null?p:got*100;[100-one,one].forEach((v,i)=>{$('t'+i).textContent=v+'%';$('b'+i).style.width=v+'%'});
$('coin').className='coin'+(got===null?' spin':got?' one':'');
{const n=got===null?{50:0,80:9,95:17}[p]:0;$('tilt').style.transform='rotateZ('+n+'deg)';$('tilt').parentElement.style.setProperty('--nagib',Math.sin(n*Math.PI/180))}
$('catch').textContent=got===null?'Catch the coin':'Spin again'};
const spin=()=>{got=null;show();$('state').textContent='Still spinning. Neither 0 nor 1 yet.'};
$('catch').onclick=()=>{if(got!==null)return spin();got=Math.random()*100<p?1:0;show();$('state').textContent='It landed on '+got+'. However often you look, it stays '+got+'.'};
$('hundred').onclick=()=>{let o=0;for(let i=0;i<100;i++)o+=Math.random()*100<p;spin();$('state').textContent='You spun it and caught it 100 times.';$('barT').textContent='What came up in 100 catches?';[100-o,o].forEach((v,i)=>{$('t'+i).textContent=put(v);$('b'+i).style.width=v+'%'});$('hundredT').textContent='Expect about '+(100-p)+' : '+p+'. It comes out a little different every time.'};
$('odds').onclick=e=>{const b=e.target.closest('button');if(!b)return;p=+b.dataset.p;press($('odds'),b);$('hundredT').textContent='';spin()};
spin();

$('dots').innerHTML='<i></i>'.repeat(300);
const dots=[...$('dots').children],sup=e=>'10<sup>'+e+'</sup>';
const T=[[1,'they fit on one sheet of paper'],[7,'easy for an ordinary computer'],[17,'more than the population of Osijek'],[20,'more than the population of Zagreb'],[22,'more than the population of Croatia'],[33,'more than the people alive today'],[37,'more than all the people who ever lived'],[39,'more than the stars in the Milky Way'],[46,'more than the cells in a human body'],[63,'more than the grains of sand on all the world’s beaches'],[83,'more than the water molecules in a glass'],[93,'more than the atoms in a human body'],[126,'more than the atoms in everyone on Earth combined'],[156,'more than the water molecules in all the oceans'],[167,'more than the atoms in the whole Earth'],[190,'more than the atoms in the Sun'],[230,'more than the atoms in all the stars of the Milky Way'],[266,'more than the atoms in the visible universe']];
/* Marks appear only when reached: a full description takes 16 bytes per combination, so 2 KB holds 7 qubits and 4 GB holds 28. The last field is how close a drag must come to settle on the mark. */
const M=[[7,'Arduino','all that fits in the Arduino’s memory.',1],[28,'phone','all that fits in the phone’s memory.',3],[160,'caffeine','what it takes to describe one caffeine molecule, even in its simplest model.',5]];let mk=M[0];
const nDraw=()=>{const n=+$('n').value;$('nV').textContent=n;dots.forEach((d,i)=>d.classList.toggle('on',i<n));
const l=n*Math.log10(2);let e=Math.floor(l),m=Math.round(10**(l-e)*10)/10;if(m>=10){m=1;e++}
if(n<=40)$('comb').textContent=hr(2**n);else $('comb').innerHTML='about '+hr(m,1)+' × '+sup(e);
const w=M.filter(m=>m[0]<=n).pop();$('kof').style.visibility=w?'visible':'hidden';if(w){mk=w;$('kof').textContent=w[0]+': '+w[1];$('kof').style.left='calc(8px + (100% - 16px) * '+(w[0]-2)/298+')';$('kof').classList.toggle('l',w[0]<100)}const at=w&&w[0]===n;$('kof').setAttribute('aria-pressed',!!at);$('combT').textContent=at?'combinations: '+w[2]:'combinations in the shared description of the entangled qubits: '+T.filter(t=>t[0]<=n).pop()[1]+'.'+(n===120?' IBM Nighthawk has this many qubits.':'')};
/* While dragging, the slider settles on a mark when it comes close; arrow keys still move one by one. */
let drag=false;$('n').onpointerdown=()=>drag=true;addEventListener('pointerup',()=>drag=false);addEventListener('pointercancel',()=>drag=false);
$('n').oninput=()=>{const m=drag&&M.find(m=>Math.abs($('n').value-m[0])<=m[3]);if(m)$('n').value=m[0];nDraw()};$('kof').onclick=()=>{$('n').value=mk[0];nDraw()};nDraw();

const sine=(W,mid,a,f,n)=>{let d='';for(let x=0;x<=W;x+=W/100)d+=(x?'L':'M')+x.toFixed(1)+' '+(mid-a*Math.sin(x/W*Math.PI*2*n+f)).toFixed(2);return d};
const wave=()=>{const f=$('w').value/100*Math.PI,q=Math.cos(f/2)**2*100;
$('w1').setAttribute('d',sine(600,56,26,0,4));$('w2').setAttribute('d',sine(600,146,26,-f,4));
let d='';for(let x=0;x<=600;x+=5)d+=(x?'L':'M')+x+' '+(268-26*(Math.sin(x/600*Math.PI*8)+Math.sin(x/600*Math.PI*8-f))).toFixed(2);$('w3').setAttribute('d',d);
$('wB').style.width=q+'%';$('wP').textContent=Math.round(q)+'%';
$('wT').textContent=f<.35?'Crest meets crest. The waves add up, so this outcome will come up.':f>2.8?'Crest meets trough. The waves cancel out, so this outcome cannot come up.':'The waves only partly line up, so the chance is somewhere in between.'};
$('w').oninput=wave;wave();

/* Prava simulacija QAOA-e za tri kubita. Svaki sloj: faza razmjerna broju prekršenih uvjeta (gama), pa miješanje svih kubita (beta). */
const names=['000','001','010','011','100','101','110','111'],viol=[2,1,3,3,1,0,2,2],GA=[.252,.278,.213,.132,.235,.651,.955],BE=[-.211,-.164,-.159,-.187,-.26,-.214,-.194];
const shift=(a,g)=>a.map(([x,y],i)=>{const c=Math.cos(g*viol[i]),z=-Math.sin(g*viol[i]);return [x*c-y*z,x*z+y*c]});
const mix=(a,b)=>{const c=Math.cos(b),z=Math.sin(b);for(const q of [1,2,4])a=a.map(([x,y],i)=>{const [u,v]=a[i^q];return [c*x+z*v,c*y-z*u]});return a};
const prob=a=>a.map(([x,y])=>x*x+y*y),ST=[names.map(()=>[Math.sqrt(1/8),0])];GA.forEach((g,i)=>ST.push(mix(shift(ST[i],g),BE[i])));
const MORE=['','The wrong plans do not fade equally: 010 and 011 break three rules, so they drop first.','001 and 100 break only one rule, so they even grew a little.','The right plan pulls ahead, but 001 and 100 hang on.','The right plan is now more likely than all the others together.','100 is the most stubborn. It is almost right, so it lasts the longest.','Now 100 drops too.','Catch the qubits 100 times now and the right plan comes up about 94 times.'];
$('outs').innerHTML='<div class="hd"><span>plan</span><span>breaks</span><span>wave</span><span>chance</span></div>'+names.map((m,i)=>`<div class="${i===5?'ok':''}"><span>${m}</span><span class="n">${viol[i]}</span><svg viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true"><path/></svg><s><i></i></s><span></span></div>`).join('');
const rowsO=[...$('outs').children].slice(1),ph=names.map(()=>0);let k=0,raf=0;
const draw=a=>{const t=Math.atan2(a[5][1],a[5][0]),P=prob(a);rowsO.forEach((d,i)=>{let f=Math.atan2(a[i][1],a[i][0])-t;f+=2*Math.PI*Math.round((ph[i]-f)/2/Math.PI);ph[i]=f;d.querySelector('path').setAttribute('d',sine(100,17,Math.sqrt(P[i])*15.5,f,2));d.querySelector('i').style.width=P[i]*100+'%';d.lastChild.textContent=(P[i]*100).toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1})+'%'})};
const hit=h=>rowsO.forEach((d,i)=>d.classList.toggle('hit',i===h));
const label=()=>{$('step').textContent=k<7?'Step '+(k+1)+' of 7':'Algorithm finished';$('step').disabled=k===7};
const said=()=>{$('caught').textContent=k?'The chance of the right plan is '+hr(prob(ST[k])[5]*100,1)+'%. '+MORE[k]:'All the waves are equal. Without the algorithm, a hit is pure luck: 12.5%.'};
$('step').onclick=()=>{cancelAnimationFrame(raf);hit(-1);const from=ST[k],g=GA[k],b=BE[k];k++;label();if(matchMedia('(prefers-reduced-motion:reduce)').matches){draw(ST[k]);said();return}
const T0=performance.now(),A=700,B=1300,es=u=>u*u*(3-2*u);$('caught').textContent='The waves shift, further if a plan breaks more rules.';let half=0;
const f=t=>{const d=Math.max(0,t-T0);if(d<A)draw(shift(from,g*es(d/A)));else{if(!half){half=1;$('caught').textContent='The waves mix: some add up, some cancel out.'}draw(mix(shift(from,g),b*es(Math.min(1,(d-A)/B))))}if(d<A+B)raf=requestAnimationFrame(f);else{draw(ST[k]);said()}};raf=requestAnimationFrame(f)};
$('reset3').onclick=()=>{cancelAnimationFrame(raf);k=0;ph.fill(0);hit(-1);draw(ST[0]);label();said()};
$('catch3').onclick=()=>{cancelAnimationFrame(raf);draw(ST[k]);let u=Math.random(),i=0;const P=prob(ST[k]);while(i<7&&(u-=P[i])>=0)i++;hit(i);$('caught').textContent='Caught: '+names[i]+'. '+(i===5?'That is the right plan.':'That plan breaks '+viol[i]+(viol[i]===1?' rule.':' rules.'))};
draw(ST[0]);label();said();

}
