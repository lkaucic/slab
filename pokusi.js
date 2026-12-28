/* Četiri pokusa. Isti kod kao na stranici "Kvantno računalo za sellere". */
{
const $=i=>document.getElementById(i),hr=(v,d=0)=>v.toLocaleString('hr-HR',{maximumFractionDigits:d});
const press=(box,b)=>[...box.children].forEach(x=>x.setAttribute('aria-pressed',x===b));



let p=50,got=null;const put=n=>n+(n%10===1&&n!==11?' put':' puta');
const show=()=>{$('barT').textContent='Što će pokazati sljedeće hvatanje?';$('hundredT').textContent='';const one=got===null?p:got*100;[100-one,one].forEach((v,i)=>{$('t'+i).textContent=v+' %';$('b'+i).style.width=v+'%'});
$('coin').className='coin'+(got===null?' spin':got?' one':'');
$('tilt').style.transform='rotateZ('+(got===null?{50:0,80:13,95:24}[p]:0)+'deg)';
$('catch').textContent=got===null?'Uhvati novčić':'Zavrti ponovno'};
const spin=()=>{got=null;show();$('state').textContent='Vrti se. Još nije ni 0 ni 1.'};
$('catch').onclick=()=>{if(got!==null)return spin();got=Math.random()*100<p?1:0;show();$('state').textContent='Pao je na '+got+'. Koliko god puta pogledao, ostaje '+got+'.'};
$('hundred').onclick=()=>{let o=0;for(let i=0;i<100;i++)o+=Math.random()*100<p;spin();$('state').textContent='Zavrtio si ga i uhvatio 100 puta.';$('barT').textContent='Što je palo u 100 hvatanja?';[100-o,o].forEach((v,i)=>{$('t'+i).textContent=put(v);$('b'+i).style.width=v+'%'});$('hundredT').textContent='Očekuje se oko '+(100-p)+' : '+p+', a svaki put ispadne malo drukčije.'};
$('odds').onclick=e=>{const b=e.target.closest('button');if(!b)return;p=+b.dataset.p;press($('odds'),b);$('hundredT').textContent='';spin()};
spin();

$('dots').innerHTML='<i></i>'.repeat(300);
const dots=[...$('dots').children],sup=e=>'10<sup>'+e+'</sup>';
const T=[[1,'toliko ih stane na jedan papir'],[7,'običnom računalu sitnica'],[17,'više nego što Osijek ima stanovnika'],[20,'više nego što Zagreb ima stanovnika'],[22,'više nego što Hrvatska ima stanovnika'],[33,'više nego što je danas ljudi na Zemlji'],[37,'više nego što je ljudi ikad živjelo'],[39,'više nego zvijezda u Mliječnoj stazi'],[46,'više nego stanica u ljudskom tijelu'],[63,'više nego zrnaca pijeska na svim plažama svijeta'],[83,'više nego molekula vode u čaši'],[93,'više nego atoma u ljudskom tijelu'],[126,'više nego atoma u svim ljudima na Zemlji zajedno'],[156,'više nego molekula vode u svim oceanima'],[167,'više nego atoma u cijeloj Zemlji'],[190,'više nego atoma u Suncu'],[230,'više nego atoma u svim zvijezdama Mliječne staze'],[266,'više nego atoma u vidljivom svemiru']];
const nDraw=()=>{const n=+$('n').value;$('nV').textContent=n;dots.forEach((d,i)=>d.classList.toggle('on',i<n));
const l=n*Math.log10(2);let e=Math.floor(l),m=Math.round(10**(l-e)*10)/10;if(m>=10){m=1;e++}
if(n<=40)$('comb').textContent=hr(2**n);else $('comb').innerHTML='oko '+hr(m,1)+' × '+sup(e);
$('combT').textContent='kombinacija u zajedničkom opisu spregnutih kubita: '+T.filter(t=>t[0]<=n).pop()[1]+'.'+(n===120?' Toliko kubita ima IBM-ov Nighthawk.':'')};
$('n').oninput=nDraw;nDraw();

const sine=(W,mid,a,f,n)=>{let d='';for(let x=0;x<=W;x+=W/100)d+=(x?'L':'M')+x.toFixed(1)+' '+(mid-a*Math.sin(x/W*Math.PI*2*n+f)).toFixed(2);return d};
const wave=()=>{const f=$('w').value/100*Math.PI,q=Math.cos(f/2)**2*100;
$('w1').setAttribute('d',sine(600,56,26,0,4));$('w2').setAttribute('d',sine(600,146,26,-f,4));
let d='';for(let x=0;x<=600;x+=5)d+=(x?'L':'M')+x+' '+(268-26*(Math.sin(x/600*Math.PI*8)+Math.sin(x/600*Math.PI*8-f))).toFixed(2);$('w3').setAttribute('d',d);
$('wB').style.width=q+'%';$('wP').textContent=Math.round(q)+' %';
$('wT').textContent=f<.35?'Brijeg pada na brijeg. Valovi se pojačavaju i taj će ishod pasti.':f>2.8?'Brijeg pada na dol. Valovi se poništavaju i taj ishod ne može pasti.':'Valovi se samo djelomično poklapaju, pa je šansa negdje između.'};
$('w').oninput=wave;wave();

/* Prava simulacija QAOA-e za tri kubita. Svaki sloj: faza razmjerna broju prekršenih uvjeta (gama), pa miješanje svih kubita (beta). */
const names=['000','001','010','011','100','101','110','111'],viol=[2,1,3,3,1,0,2,2],GA=[.252,.278,.213,.132,.235,.651,.955],BE=[-.211,-.164,-.159,-.187,-.26,-.214,-.194];
const shift=(a,g)=>a.map(([x,y],i)=>{const c=Math.cos(g*viol[i]),z=-Math.sin(g*viol[i]);return [x*c-y*z,x*z+y*c]});
const mix=(a,b)=>{const c=Math.cos(b),z=Math.sin(b);for(const q of [1,2,4])a=a.map(([x,y],i)=>{const [u,v]=a[i^q];return [c*x+z*v,c*y-z*u]});return a};
const prob=a=>a.map(([x,y])=>x*x+y*y),ST=[names.map(()=>[Math.sqrt(1/8),0])];GA.forEach((g,i)=>ST.push(mix(shift(ST[i],g),BE[i])));
const MORE=['','Pogrešni ne slabe jednako: 010 i 011 krše tri uvjeta, pa padaju prvi.','001 i 100 krše samo jedan uvjet, pa su čak malo porasli.','Točan se odvaja, ali 001 i 100 još se drže.','Točan sada ima više od pola šanse.','Najtvrdokorniji je 100. Gotovo je točan, pa se najdulje drži.','Sada pada i 100.','Kad bi sada uhvatio kubite 100 puta, točan bi pao oko 94 puta.'];
$('outs').innerHTML='<div class="hd"><span>plan</span><span>krši</span><span>val</span><span>šansa</span></div>'+names.map((m,i)=>`<div class="${i===5?'ok':''}"><span>${m}</span><span class="n">${viol[i]}</span><svg viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true"><path/></svg><s><i></i></s><span></span></div>`).join('');
const rowsO=[...$('outs').children].slice(1),ph=names.map(()=>0);let k=0,raf=0;
const draw=a=>{const t=Math.atan2(a[5][1],a[5][0]),P=prob(a);rowsO.forEach((d,i)=>{let f=Math.atan2(a[i][1],a[i][0])-t;f+=2*Math.PI*Math.round((ph[i]-f)/2/Math.PI);ph[i]=f;d.querySelector('path').setAttribute('d',sine(100,17,Math.sqrt(P[i])*15.5,f,2));d.querySelector('i').style.width=P[i]*100+'%';d.lastChild.textContent=(P[i]*100).toLocaleString('hr-HR',{minimumFractionDigits:1,maximumFractionDigits:1})+' %'})};
const hit=h=>rowsO.forEach((d,i)=>d.classList.toggle('hit',i===h));
const label=()=>{$('step').textContent=k<7?(k+1)+'. korak od 7':'Algoritam je gotov';$('step').disabled=k===7};
const said=()=>{$('caught').textContent=k?'Šansa za točan plan je '+hr(prob(ST[k])[5]*100,1)+' %. '+MORE[k]:'Svi su valovi jednaki. Bez algoritma je pogodak čista sreća: 12,5 %.'};
$('step').onclick=()=>{cancelAnimationFrame(raf);hit(-1);const from=ST[k],g=GA[k],b=BE[k];k++;label();if(matchMedia('(prefers-reduced-motion:reduce)').matches){draw(ST[k]);said();return}
const T0=performance.now(),A=700,B=1300,es=u=>u*u*(3-2*u);$('caught').textContent='Valovi se pomiču, više ako plan krši više uvjeta.';let half=0;
const f=t=>{const d=Math.max(0,t-T0);if(d<A)draw(shift(from,g*es(d/A)));else{if(!half){half=1;$('caught').textContent='Valovi se miješaju: negdje se pojačaju, negdje ponište.'}draw(mix(shift(from,g),b*es(Math.min(1,(d-A)/B))))}if(d<A+B)raf=requestAnimationFrame(f);else{draw(ST[k]);said()}};raf=requestAnimationFrame(f)};
$('reset3').onclick=()=>{cancelAnimationFrame(raf);k=0;ph.fill(0);hit(-1);draw(ST[0]);label();said()};
$('catch3').onclick=()=>{cancelAnimationFrame(raf);draw(ST[k]);let u=Math.random(),i=0;const P=prob(ST[k]);while(i<7&&(u-=P[i])>=0)i++;hit(i);$('caught').textContent='Uhvaćeno: '+names[i]+'. '+(i===5?'To je točan plan.':'Taj plan krši '+viol[i]+(viol[i]===1?' uvjet.':' uvjeta.'))};
draw(ST[0]);label();said();

}
