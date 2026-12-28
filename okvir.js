/* Veza s PowerPointom: izbornik se vidi dok uređuješ slajd, a skriva se u projekciji.
   Odabrani pokus sprema se u samu prezentaciju. */
{
const POKUSI={novcic:'Novčić',kubiti:'Kubiti',valovi:'Valovi',algoritam:'Algoritam'},okvir=document.getElementById('okvir'),izbor=document.getElementById('izbor');
let koji=new URLSearchParams(location.search).get('p');if(!POKUSI[koji])koji='valovi';let postavke=null;
const smjesti=()=>{const s=document.getElementById('p-'+koji),w=okvir.clientWidth,h=okvir.clientHeight;okvir.classList.toggle('uzak',w<h*1.15);s.style.zoom=1;s.style.zoom=Math.max(.2,Math.min(w/s.offsetWidth,h/s.offsetHeight))};
const pokazi=(p,spremi)=>{koji=p;for(const k in POKUSI)document.getElementById('p-'+k).classList.toggle('on',k===p);okvir.classList.toggle('plavo',p==='novcic');[...izbor.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p));okvir.style.top=izbor.hidden?0:izbor.offsetHeight+'px';smjesti();if(spremi&&postavke){postavke.set('pokus',p);postavke.saveAsync()}};
const nacin=uredi=>{izbor.hidden=!uredi;pokazi(koji)};
izbor.innerHTML=Object.entries(POKUSI).map(([k,n])=>`<button data-p="${k}">${n}</button>`).join('');
izbor.onclick=e=>{const b=e.target.closest('button');if(b)pokazi(b.dataset.p,true)};
new ResizeObserver(smjesti).observe(okvir);nacin(true);document.fonts?.ready.then(smjesti);
if(window.Office)Office.onReady(info=>{if(!info||!info.host)return;const d=Office.context.document;postavke=d.settings;const s=postavke.get('pokus');if(POKUSI[s])koji=s;
d.getActiveViewAsync(r=>nacin(!(r.status==='succeeded'&&r.value==='read')));
d.addHandlerAsync(Office.EventType.ActiveViewChanged,e=>nacin(e.activeView!=='read'))});
}
