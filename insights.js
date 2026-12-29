'use strict';
let windowDays=0,plotData=[],point=-1;
const tracksWeight=id=>!['bike','fast'].includes(id);
const formatValue=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2});
const difference=n=>(n>0?'+':'')+formatValue(n);
const localDate=d=>d.length===10?d:dateKey(new Date(d));
const measured=id=>!['bike','fast','carry'].includes(id);
function graphSeries(){
 const start=windowDays?shift(dateKey(),1-windowDays):'0000-01-01';
 const values=[...old.flatMap(s=>s.items.filter(i=>i.id===chartId).map(i=>({...i,date:s.date}))),...history(chartId)].filter(x=>localDate(x.date)>=start).map(h=>({
  date:h.date,v:Math.max(...h.sets.filter(z=>ok(z.kg)).map(z=>num(z.kg)))
 })).filter(x=>Number.isFinite(x.v));
 const rows=new Map();
 for(const entry of window.privateSeries?.[abKey(chartId)]||[])if(localDate(entry.date)>=start)rows.set(entry.date,entry);
 for(const entry of values)rows.set(entry.date,entry);
 return {name:ex[chartId][0],unit:'kg',values:sorted([...rows.values()])}
}
function selectPoint(index){
 if(!plotData.length||!$('graph'))return;
 point=Math.max(0,Math.min(index,plotData.length-1));
 const q=plotData[point],before=plotData[point-1],unit=$('graph').dataset.unit;
 $('picked').textContent=formatValue(q.v)+' '+unit;
 $('pickedDate').textContent=q.caption||fmt(q.date,true);
 $('change').textContent=before?difference(q.v-before.v)+' '+unit+' depuis le point précédent':'Premier point de la période';
 $('guide').setAttribute('x1',q.x);$('guide').setAttribute('x2',q.x);
 $('dot').setAttribute('cx',q.x);$('dot').setAttribute('cy',q.y);

 $('backPoint').disabled=point===0;$('forwardPoint').disabled=point===plotData.length-1;
 $('graph').setAttribute('aria-valuenow',point+1);
 $('graph').setAttribute('aria-valuetext',$('pickedDate').textContent+' · '+$('picked').textContent)
}
function graph(){
 const {name,unit,values}=graphSeries();
 plotData=[];
 if(!values.length)return `<p>Aucune charge validée pour cette période.</p>`;
 const hi=Math.max(...values.map(q=>q.v)),lo=Math.min(...values.map(q=>q.v));
 const n=values.length;
 plotData=values.map((q,i)=>({...q,x:n===1?184:46+i*280/(n-1),y:hi===lo?85:150-126*(q.v-lo)/(hi-lo)}));
 const coords=plotData.map(q=>q.x+','+q.y).join(' ');
 const gridlines=(hi===lo?[hi]:[hi,(hi+lo)/2,lo]).map((v,i)=>{
 const y=hi===lo?85:24+i*63;
 return `<path d="M43 ${y}H331" stroke="#313537" stroke-dasharray="3 4"/><text x="37" text-anchor="end" y="${y+4}">${formatValue(v)}</text>`
 }).join('');
 const shape=
 `<polygon points="${plotData[0].x},151 ${coords} ${plotData.at(-1).x},151" fill="url(#fade)"/><polyline fill="none" stroke="#cbfa68" stroke-width="2.5" points="${coords}" stroke-linejoin="round"/>${n<45?plotData.map(q=>`<circle cx="${q.x}" cy="${q.y}" r="3" fill="#cbfa68"/>`).join(''):''}`;
 return `<div class="line"><strong class="num" id="picked"></strong><small>${n} point(s)</small></div><small id="change"></small>
 <svg id="graph" role="slider" tabindex="0" aria-label="${name}" aria-valuemin="1" aria-valuemax="${n}" data-unit="${unit}" viewBox="0 0 344 180">
 <defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#cbfa68" stop-opacity=".29"/><stop offset="100%" stop-color="#cbfa68" stop-opacity=".01"/></linearGradient></defs>
 ${gridlines}${shape}<line id="guide" y1="12" y2="151" stroke="#eee" stroke-dasharray="2 3"/><circle id="dot" r="6" stroke="#cbfa68" stroke-width="3" fill="#0c1206"/>
 <text x="44" y="173">${fmt(values[0].date)}</text>${n>1?`<text x="332" y="173" text-anchor="end">${fmt(values.at(-1).date)}</text>`:''}</svg>
 <div class="line"><button class="square" id="backPoint" aria-label="Point précédent">←</button><b id="pickedDate"></b><button class="square" id="forwardPoint" aria-label="Point suivant">→</button></div>`
}
function wireGraph(){
 const svg=$('graph');if(!svg)return;
 selectPoint(point<0?plotData.length-1:point);
 function pick(e){
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
 selectPoint(Math.round((p.x-46)/280*(plotData.length-1)))
 }
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);pick(e)};
 svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId)||e.pointerType==='mouse')pick(e)};
 svg.onkeydown=e=>{if(['ArrowLeft','ArrowRight','End','Home'].includes(e.key)){e.preventDefault();selectPoint(e.key==='Home'?0:e.key==='End'?plotData.length-1:point+(e.key==='ArrowRight'?1:-1))}};
 $('backPoint').onclick=()=>selectPoint(point-1);
 $('forwardPoint').onclick=()=>selectPoint(point+1);
}
function progress(){
 const ids=Object.keys(ex).filter(id=>tracksWeight(id)&&(programIds.has(id)||last(id))).sort((a,b)=>ex[a][0].localeCompare(ex[b][0],'fr'));
 const options=ids.map(i=>opt(i,ex[i][0],chartId)).join('');
 const controls=`<label>Exercice<select id="exercise">${options}</select></label>
 <div class="actions range">${[28,84,0].map((n,i)=>btn('range:'+n,['4 sem.','12 sem.','Tout'][i],windowDays===n?'on':'')).join('')}</div>`;
 const help=chartId==='pull'?'Lest ajouté uniquement. 0 kg correspond au poids du corps.':perHand(chartId)?'Pour les haltères, indique la charge par main.':chartId==='smithincl'?'Total des disques ajoutés, sans la barre.':chartId==='trap'?'Poids total, barre comprise.':'';
 const result=graph();
 const ref=reference(chartId);
 return `<div class="weights">${title('Progrès','Évolution de la charge')}<section class="card">${controls}${result}${!plotData.length&&ref.source&&ok(ref.kg)?`<p>Dernier repère · ${formatValue(num(ref.kg))} kg</p>`:''}<small>Charge la plus lourde validée par séance. ${help}</small></section></div>`
}
function rollWeek(){
 db.week++;if(db.week>8){db.week=1;db.cycle++}
 preview=db.week;selected=''
}
function syncWeek(){
 if(!db.active&&!next()){rollWeek();return true}
 return false
}
function commitSession(){
 const s=db.active;if(!s||!count(s))return;
 if(!ok($('cardio').value,600))return say('Vérifie la durée du cardio.');
 const before={...db,log:db.log.slice()};
 const finished={...s,date:new Date().toISOString(),duration:Math.max(0,Date.now()-s.start),
  cardio:num($('cardio').value),energy:+$('energy').value,notes:$('notes').value};
 db.log.push(finished);sorted(db.log);db.active=null;db.rest=0;
 finished.advanced=syncWeek();selected='';preview=db.week;
 if(!persist()){db=before;preview=db.week;return}
 $('modal').close();tick();
 const focus=finished.items.find(i=>tracksWeight(i.id)&&i.sets.some(z=>z.done));
 if(focus)chartId=focus.id;
 point=-1;windowDays=0;
 navigate('bilan-'+db.log.indexOf(finished))
}
function summaryPage(index){
 const s=db.log[index];if(!s)return journal();
 const total=count(s),planned=goal(s),items=s.items.filter(i=>i.sets.some(z=>z.done)),prior=db.log.slice(0,index);
 const groups=muscleSets(s.code,s.week,items.map(i=>[i.id,i.sets.filter(z=>z.done).length,...ex[i.id]])),records=[];
 let reps=0;
 for(const i of items){
 const done=i.sets.filter(z=>z.done);
 
 if(!measured(i.id))continue;
 reps+=done.reduce((a,z)=>a+num(z.reps),0);
 const maxKg=item=>Math.max(...item.sets.filter(z=>z.done&&z.kg!=='').map(z=>num(z.kg)));
 const prev=prior.flatMap(x=>x.items.filter(t=>t.id===i.id)).map(maxKg).filter(Number.isFinite);
 const earlier=[...(window.privateSeries?.[abKey(i.id)]||[]),...old.flatMap(x=>x.items.filter(t=>t.id===i.id).map(t=>({date:x.date,v:maxKg(t)})))];
 for(const p of earlier)if(Date.parse(p.date)<Date.parse(s.date)&&ok(p.v))prev.push(num(p.v));
 if(prev.length&&maxKg(i)>Math.max(...prev))records.push(ex[i.id][0]+' · '+formatValue(maxKg(i))+(perHand(i.id)?' kg/main':i.id==='smithincl'?' kg ajoutés':i.id==='pull'?' kg de lest':' kg'))
 }
 const previous=prior.filter(x=>x.code===s.code&&!!x.old===!!s.old).at(-1);

 const c=db.active?.code||next();
 const status=`<section class="card reviewHero"><div class="label">${s.old?'Historique':'Semaine '+(((s.cycle-1)%2)*8+s.week)+' / 16'}　/　${fmt(s.date,true)}</div>
 ${s.old?'':'<h2>'+label(s)+'</h2>'}<div class="line"><strong class="num">${total}${s.old?'':' / '+planned}</strong><b>séries validées</b></div>${track(total,planned)}
 <div class="figures"><div><b>${items.length}</b>Exercices</div><div><b>${reps}</b>Répétitions</div>${s.old?'':`<div><b>${clock(Math.floor(s.duration/1000))}</b>Durée (min:s)</div><div><b>${s.energy}/5</b>Énergie</div><div><b>${s.cardio||0} min</b>Cardio</div>`}</div>
 ${total<planned?`<p>Séance partielle · ${planned-total} série(s) non validée(s).</p>`:''}
 ${previous?`<p>${difference(total-count(previous))} série(s) par rapport à la séance ${sessionLetter(s.code)} du ${fmt(previous.date,true)}.</p>`:''}
 ${s.notes?`<p>${esc(s.notes)}</p>`:''}</section>`;
 const upcoming=c?card(db.active?'Séance en cours':'Prochaine séance',`<p>Semaine ${((db.cycle-1)%2)*8+db.week} / 16</p><h3>${sessionLetter(c)} · ${plans[c][0]}</h3><p>${weeks[db.week-1]}</p><div class="actions">${db.active?go('seance','Reprendre','dark'):btn('view:'+c,'Voir la séance','dark')}${go('progres','Mes progrès')}</div>`,'tint'):'';

 return title(s.old?'Historique':'Séance '+sessionLetter(s.code),'Bilan de séance',go('accueil','Accueil'))+grid(status+(records.length?card('Nouvelles charges maximales','<p>'+records.join('<br>')+'</p><small>Selon ton carnet, toutes plages de répétitions confondues.</small>'):'')+
 card('Détail des exercices',items.map(i=>row('',ex[i.id][0],i.id==='carry'?i.sets.filter(z=>z.done).map(z=>esc(z.kg)+' kg × '+esc(z.reps)+' m').join(' · '):measured(i.id)?record(i):i.sets.filter(z=>z.done).map(z=>z.reps+(i.id==='bike'?' s':i.id==='carry'?' m':' rép.')).join(' · '),tracksWeight(i.id)?btn('graph:'+i.id,'Courbe','text'):'')).join('')),
 upcoming+card('Répartition des séries',Object.entries(groups).sort((a,b)=>b[1]-a[1]).map(([g,n])=>`<div class="line"><span>${g}</span><b>${n}</b></div>${track(n,Math.max(...Object.values(groups)))}`).join('')+'<small>Une cible principale par série validée.</small>'))
}

