'use strict';
const $=id=>document.getElementById(id), K='zop.plus.v1';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const paths={accueil:'M3 10L12 3 21 10V21H15V14H9V21H3Z',programme:'M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21M8 14H9M14 14H15M8 17H9',seance:'M2 10V14M5 6V18M8 8V16M8 12H16M16 8V16M19 6V18M22 10V14',progres:'M3 20H21M4 15L10 9 14 13 21 5M15 5H21V11',journal:'M3 11A9 9 0 1 1 6 19M3 5V11H9M12 7V12L16 14',reglages:'M3 6H10M14 6H21M3 18H6M10 18H21M3 12H15M19 12H21M10 4V8H14V4ZM6 16V20H10V16ZM15 10V14H19V10Z',check:'M4 12L9 17 20 6',arrow:'M3 12H21M14 5L21 12 14 19'};
const icon=id=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
paths.download='M12 3V15M7 10L12 15L17 10M4 16V21H20V16';
paths.camera='M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13';
paths.upload='M3 4H21V20H3ZM3 17L9 11L13 15L16 12L21 17M16 8H16.1';
const nav={accueil:'Accueil',seance:'Séance',progres:'Progrès'};

const legacy={presse:'lp',hipThrust:'hip',pecsMachine:'press',tirageVertical:'vert',legCurlAssis:'leg',epaulesMachine:'ohp',triceps:'tri',crunchMachine:'abs',hackSquat:'hack',abduction:'abd',rowing:'row',tractions:'pull',pecDeck:'pec',elevations:'lat',curl:'curl',mollets:'calf',molletsAssis:'sole',pallofPress:'pal',facePull:'face',rdl:'rdl',legCurlAllonge:'legL'};
ex.legL=['Leg curl allongé','10–15','90 s','','Ischio-jambiers'];
const dateKey=(d=new Date())=>new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const shift=(day,n)=>{let d=new Date(day+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)};
const fmt=(d,full=false)=>new Date(d.length===10?d+'T12:00:00':d).toLocaleDateString('fr-FR',{day:'numeric',month:'short',...(full?{year:'numeric'}:{})});
const num=v=>Number(String(v).replace(',','.')), ok=(v,max=2000)=>v!==''&&v!=null&&Number.isFinite(num(v))&&num(v)>=0&&num(v)<=max;
const safeId=id=>Object.hasOwn(ex,id);
const sorted=list=>list.sort((a,b)=>a.date.localeCompare(b.date));
function fromOld(log){
 return log.filter(x=>x&&Number.isFinite(Date.parse(x.date))&&Array.isArray(x.exercises)).map(x=>({
 date:new Date(x.date).toISOString(),code:x.type==='A'?'A':'B',old:true,notes:String(x.notes||''),items:x.exercises.filter(e=>e&&Object.hasOwn(legacy,e.id)&&Array.isArray(e.sets)).map(e=>({id:legacy[e.id],note:String(e.reglage||''),sets:e.sets.filter(v=>ok(v,999)&&num(v)>0).map(v=>({kg:ok(e.charge)?num(e.charge):'',reps:num(v),rir:ok(e.rir,10)?num(e.rir):'',done:true}))})).filter(i=>i.sets.length)
 })).filter(x=>x.items.length)
}
const blank=()=>({week:1,cycle:1,mode:4,log:[],body:[],active:null,rest:0,backed:0});
let db=blank(),old=[],locked=false,chartId='press',preview=1,selected='',notice;
try{const raw=localStorage.getItem(K);if(raw)db=mapAB(JSON.parse(raw));old=fromOld(JSON.parse(localStorage.getItem('zop:log')||'[]'))}catch{locked=true}
preview=db.week;
function say(msg){($('modal').open?$('modal'):document.body).append($('toast'));$('toast').hidden=false;$('toast').textContent=msg;clearTimeout(notice);notice=setTimeout(()=>$('toast').hidden=true,3600)}
function persist(){try{if(locked)throw Error();localStorage.setItem(K,JSON.stringify(db));return true}catch{say('Sauvegarde impossible. Garde cette page ouverte et vérifie le stockage.');return false}}
const btn=(a,t,c='')=>`<button class="${c}" data-act="${a}">${t}</button>`;
const go=(a,t,c='')=>`<button class="${c}" data-go="${a}">${t}</button>`;
const opt=(v,t,s)=>`<option value="${esc(v)}" ${String(s)===String(v)?'selected':''}>${esc(t)}</option>`;
const title=(label,t,side='')=>`<div class="line top"><div><div class="label">${label}</div><h1>${t}</h1></div>${side}</div>`;
const card=(t,content,cl='')=>`<section class="card ${cl}"><h2>${t}</h2>${content}</section>`;
const grid=(a,b)=>`<div class="grid"><div class="stack">${a}</div><div class="stack">${b}</div></div>`;
const track=(n,max)=>`<div class="track"><i style="width:${Math.min(100,100*n/max)}%"></i></div>`;
const row=(badge,a,b,c='')=>`<div class="row">${badge?`<span class="badge">${badge}</span>`:''}<div class="grow"><b>${a}</b><br><small>${b}</small></div>${c}</div>`;
const codes=()=>['A','B',db.active?.code==='M'?'M':'C','D'];
const thisWeek=()=>db.log.filter(x=>x.cycle===db.cycle&&x.week===db.week&&!x.old);
const completed=c=>thisWeek().some(s=>sessionLetter(s.code)===sessionLetter(c));
const next=()=>codes().find(c=>!completed(c));
const label=s=>s.old?'Historique':plans[s.code][0];
const count=s=>s.items.reduce((a,i)=>a+i.sets.filter(z=>z.done).length,0);
const goal=s=>s.items.reduce((a,i)=>a+i.sets.length,0);
const history=id=>db.log.flatMap(s=>s.items.filter(i=>i.id===id&&i.sets.some(z=>z.done)).map(i=>({...i,date:s.date,sets:i.sets.filter(z=>z.done)})));
const last=id=>history(id).at(-1);
const record=i=>i.sets.filter(x=>x.done).map(z=>`${z.kg!==''?esc(z.kg)+' kg × ':''}${esc(z.reps)}${z.rir!==''?' ('+esc(z.rir)+' RIR)':''}`).join(' · ');
function aim(id){
 const h=last(id), range=ex[id][1].match(/\d+/g).map(Number),sets=h?.sets||[];
 if(['bike','fast','carry'].includes(id))return ex[id][3];
 if(!h)return '';
 if(db.week===5)return 'Allège de 10 à 15 % si possible et garde 4 répétitions en réserve.';
 const target=db.week===1?3:2;
 if(sets.some(z=>!ok(z.rir,10)))return 'Vérifie ta réserve avant de modifier la charge.';
 const r=Math.min(...sets.map(z=>num(z.rir)));
 if(sets.every(z=>num(z.reps)>=range[1])&&num(r)<2)return 'Consolide ces répétitions avant de monter la charge.';
 if(sets.some(z=>num(z.kg)!==num(sets[0].kg))||String(h.note||'').trim()!==String(machineSetting(id)).trim())return 'Compare la technique et la réserve avant de modifier la charge.';
 if(num(r)<target||sets.some(z=>num(z.reps)<range[0]))return id==='pull'?'Garde de la marge, utilise une assistance si nécessaire.':'Garde la charge ou réduis-la pour respecter la réserve.';
 if(sets.length>=plannedMoves(db.active?.code||next()||'A',db.week).find(m=>m[0]===id)?.[1]&&sets.every(z=>num(z.reps)>=range[1])&&num(r)>=Math.max(target,2))return 'Si le geste et le réglage sont identiques, essaie le plus petit incrément disponible.';
 if(sets.every(z=>num(z.reps)>=range[1]))return 'Conserve la charge et valide toutes les séries prévues.';
 return 'Même charge. Essaie une répétition de plus sur une série si ta réserve le permet.'
}
function plannedMoves(code,w){
 return moves(code,w).map(([id,n,...rest])=>{
  const preferred=db.setCounts?.[code+'_'+id];
  return [id,[2,3,4].includes(preferred)?preferred:n,...rest]
 })
}
function seriesButtons(code,id,n){
 const key=code+'_'+id;
 const custom=[2,3,4].includes(db.setCounts?.[key]);
 return '<div class="seriesChoice" role="group" aria-label="Nombre de séries · '+ex[id][0]+'"><span>Séries</span>'+[2,3,4].map(k=>'<button type="button" aria-pressed="'+(k===n)+'" data-act="series:'+key+'_'+k+'">'+k+'</button>').join('')+(custom?'<button type="button" title="Revenir au programme" aria-label="Revenir aux séries prévues" data-act="series:'+key+'_auto">↺</button>':'')+'</div>'
}
function adjustSeries(value){
 const [code,id,choice]=value.split('_');
 if(!codes().includes(code)||!safeId(id)||!['2','3','4','auto'].includes(choice))return;
 const base=moves(code,db.week).find(row=>row[0]===id);
 const item=db.active?.code===code?db.active.items.find(it=>it.id===id):null;
 if(!base&&!item)return;
 const n=choice==='auto'?(base?.[1]||2):Number(choice);
 const key=code+'_'+id,prev=db.setCounts,sets=item?.sets;
 if(item){
  const fresh=freshItem(id,1).sets[0];
  if(sets.slice(n).some(z=>z.done||z.reps!==fresh.reps||z.rir!==''||(z.kg!==''&&z.kg!==fresh.kg&&!z.autoKg)))return say('Série déjà renseignée. Efface sa saisie avant de la retirer.');
  item.sets=sets.slice(0,n);
  while(item.sets.length<n){
   const kg=sets.at(-1)?.kg;
   item.sets.push({...fresh,kg:kg===''?fresh.kg:kg??fresh.kg,autoKg:true})
  }
 }
 db.setCounts={...prev};
 if(choice==='auto')delete db.setCounts[key];else db.setCounts[key]=n;
 if(!persist()){db.setCounts=prev;if(item)item.sets=sets;return}
 const open=[...document.querySelectorAll('.movement details[open]')].map(d=>d.dataset.exercise);
 render();
 document.querySelectorAll('.movement details').forEach(d=>{if(open.includes(d.dataset.exercise))d.open=true})
}
function freshItem(id,n){
 const light=['fast','bike'].includes(id);
 return {id,note:machineSetting(id),sets:Array.from({length:n},()=>({kg:light?'':reference(id).kg,reps:light||['push','trap'].includes(id)?Number(ex[id][1].split(' ')[0]):'',rir:'',done:false}))}
}
function untouched(item){
 const base=freshItem(item.id,item.sets.length);
 return (!item.note||item.note===base.note)&&item.sets.every((z,j)=>!z.done&&z.rir===''&&z.reps===base.sets[j].reps&&(z.kg===''||z.kg===base.sets[j].kg))
}
function alignWorkout(){
 const a=db.active;
 if(!a||locked)return;
 const target=plannedMoves(a.code,a.week);
 const obsolete=a.items.some((it,k)=>it.id!==target[k]?.[0]||it.sets.length!==target[k]?.[1])||target.length!==a.items.length;
 if(!obsolete)return;
 const current=a.items[a.index].id;
 if(a.items.every(untouched)){
  a.items=target.map(([id,n])=>freshItem(id,n));
  a.index=Math.max(0,a.items.findIndex(it=>it.id===current));
 }else{
  const planned=target.find(([id])=>id==='smithincl');
  const k=a.items.findIndex(it=>['incl','inclm'].includes(it.id)&&untouched(it));
  if(!planned||k<0||a.items.some(it=>it.id==='smithincl'))return;
  a.items[k]=freshItem(...planned)
 }
 persist()
}
function visibleMoves(code,w){
 const a=db.active;
 return a&&a.code===code&&a.week===w?a.items.map(it=>[it.id,it.sets.length,...ex[it.id]]):plannedMoves(code,w)
}
function agenda(){
 return codes().map(c=>row(completed(c)?icon('check'):sessionLetter(c),plans[c][0],completed(c)?'Terminée':db.active?.code===c?'En cours':moves(c,db.week).length+' exercices',btn('view:'+c,'Voir','text'))).join('')
}

const weeklyTarget=4,monthTarget=weeklyTarget*4,monthsPerProgram=6,programTarget=monthTarget*monthsPerProgram;
function calendarData(){
 const entries=[];
 db.log.forEach((s,index)=>{if(!s.old&&count(s)>0)entries.push(index)});
 const start=Math.max(0,Math.floor((entries.length-1)/programTarget))*programTarget;
 const sessions=entries.slice(start);
 return {sessions,current:Math.min(monthsPerProgram-1,Math.floor(sessions.length/monthTarget)),round:start/programTarget+1,weeklyTarget,monthTarget,programTarget}
}
function calendar(month=null){
 const {sessions,current,round}=calendarData(),total=sessions.length;
 const m=month??current;
 const months=Array.from({length:monthsPerProgram},(_,k)=>`<button data-act="month:${k}" aria-pressed="${m===k}" aria-label="Mois ${k+1}, ${Math.max(0,Math.min(monthTarget,total-k*monthTarget))} séances sur ${monthTarget}">Mois ${k+1}</button>`).join('');
 const weeksHtml=[0,1,2,3].map(k=>{
  const week=m*4+k,active=Math.floor(total/weeklyTarget)===week;
  const cells=Array.from({length:weeklyTarget},(_,j)=>{
   const pos=week*weeklyTarget+j,desc='Semaine '+(week+1)+', séance '+(j+1);
   if(pos<total)return `<button class="calDone" data-act="report:${sessions[pos]}" aria-label="${desc} terminée, ouvrir le bilan">${icon('check')}</button>`;
   if(pos===total)return `<button class="calNext" data-go="seance" aria-label="${desc}, ${db.active?'reprendre':'ouvrir'} la séance">${icon('arrow')}</button>`;
   return `<span class="calEmpty" role="img" aria-label="${desc} à venir"></span>`
  }).join('');
  return `<div class="calWeek${active?' calCurrent':''}"><span>Semaine ${week+1}</span>${cells}</div>`
 }).join('');
 const footer=total===programTarget?programTarget+' séances terminées ✓':m===current?weeklyTarget+' séances par semaine':btn('month:'+current,'Revenir au mois en cours','text');
 return `<div class="line"><h2>Progression</h2><b>${total} / ${programTarget}</b></div>${track(total,programTarget)}<div class="calMonths" role="group" aria-label="Mois du programme">${months}</div><div aria-live="polite">${weeksHtml}</div><div class="calFoot">${round>1?'Parcours '+round+' · ':''}${footer}</div>`
}
function home(){

 const a=db.active,c=a?.code||next(),recent=db.log.at(-1);
 const cover={A:1,B:2,C:3,M:3,D:4}[c];
 const hero=`<section class="hero" data-cover="${cover}"><img class="sessionArt" src="covers/${cover}.jpg" alt="" fetchpriority="high"><div class="label">${a?'En cours':'Prochaine séance'} · ${sessionLetter(c)}</div><h2>${plans[c][0].replace(' · ','<br>')}</h2><p>${a?count(a)+' / '+goal(a)+' séries validées':moves(c,db.week).length+' exercices'}</p>${a?go('seance','Reprendre '+icon('arrow'),'primary'):btn('start:'+c,'Démarrer '+icon('arrow'),'primary')}</section>`;
 const stats='<section class="card calendar" id="calendar">'+calendar()+'</section>';
 const latestDate=Object.values(window.privateLoads||{}).map(x=>x.date).filter(Boolean).sort().at(-1);
 const info=old.some(o=>!db.log.some(s=>s.date===o.date))?btn('old','Retrouver mon historique'):recent?card('Dernière séance',`<p>${fmt(recent.date,true)} · ${count(recent)} séries</p><b>${label(recent)}</b><br>${btn('report:'+(db.log.length-1),'Ouvrir le bilan →','text')}`):latestDate?card('Historique','<p>'+fmt(latestDate,true)+'</p>') :'';
 return title('Accueil','Entraînement')+grid(hero+card('Ton programme',agenda()),stats+info+'<div class="actions">'+go('journal','Journal','text')+go('reglages','Mon carnet','text')+'</div>')
}
function program(){
 const c=codes().includes(selected)?selected:db.active?.code||next()||'A', w=db.week;
 const rows=visibleMoves(c,w),volume=muscleSets(c,w,rows);
 const action=db.active?go('seance','Reprendre la séance '+sessionLetter(db.active.code),'dark'):completed(c)?go('journal','Séance enregistrée'):btn('start:'+c,'Démarrer '+sessionLetter(c)+' →','dark');
 return title('Séance '+sessionLetter(c),'Programme',go('accueil','Retour','text'))+grid(
 `<section class="card"><h2>${plans[c][0]}</h2><small>Touche la photo pour la changer, le nom pour ajuster les séries ou ▶ pour la vidéo.</small>${rows.map(([id,n,name,r,rest])=>movementRow(id,n,name,r,rest,c)).join('')}<div class="actions launch">${action}</div></section>`,
 `<section class="card"><h2>Muscles · séance ${sessionLetter(c)}</h2><small>Séries par muscle principal</small>${Object.entries(volume).map(([g,n])=>row('',g,'',`<b>${n}</b>`)).join('')}</section>`)
}
function start(code){
 if(db.active||!codes().includes(code)||completed(code))return;
 const items=plannedMoves(code,db.week).map(([id,n])=>{
 return freshItem(id,n)
 });
 db.active={code,cycle:db.cycle,week:db.week,items,index:0,start:Date.now(),notes:'',energy:3};persist();navigate('seance')
}
const restSec=r=>r.includes('min')?Math.max(...r.match(/\d+/g).map(Number))*60:parseInt(r);
const clock=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
let wasRest=false;
function tick(){
 if($('elapsed')&&db.active){
  const seconds=Math.max(0,Math.floor((Date.now()-db.active.start)/1000));
  $('elapsed').textContent=clock(seconds)+' / 75:00';
  $('elapsed').className=seconds>=4500?'overtime':seconds>=3900?'nearLimit':'';
 }
 const left=Math.ceil((db.rest-Date.now())/1000);
 $('rest').hidden=left<=0;
 if(left>0){if(!wasRest)$('rest').innerHTML=`<div class="line"><strong id="remaining"></strong>${btn('more','+15 s','dark')+btn('stop','Passer','primary')}</div>`;$('remaining').textContent='Repos '+clock(left)}
 else if(wasRest&&db.rest){navigator.vibrate?.([100,100,100]);say('Repos terminé')}
 wasRest=left>0
}
function session(){
 const a=db.active;if(!a){const c=next();return title('Entraînement','Séance')+grid(card('Prochaine séance','<p>'+sessionLetter(c)+' · '+plans[c][0]+'</p>'+btn('start:'+c,'Démarrer →','dark'),'tint'),card('Ton programme',agenda()+btn('view:'+c,'Voir le programme','text')))}
 const i=a.items[a.index],id=i.id,[name,r,rest,hint,g]=ex[id],h=last(id),power=g==='Puissance',unloaded=['bike','fast'].includes(id),carry=id==='carry';
 const setRows=i.sets.map((z,j)=>`<div class="set ${z.done?'checked':''}"><b>${j+1}</b>${['kg','reps','rir'].map((f,k)=>(unloaded&&k!==1||(power||carry)&&k===2)?'<span>—</span>':`<input aria-label="${f} série ${j+1}" inputmode="${k===1?'numeric':'decimal'}" data-field="${j}:${f}" value="${esc(z[f])}" placeholder="${k===1?r.split(' ')[0]:'–'}" ${z.done?'disabled':''}>`).join('')}<button class="square ${z.done?'done':'dark'}" aria-label="${z.done?'Modifier':'Valider'} série ${j+1}" data-act="set:${j}">${icon('check')}</button></div>`).join('');
 const advice=power||carry?hint:aim(id);
 const panel=`<section class="card"><div class="line"><span class="label">${g}</span><b>${a.index+1} / ${a.items.length}</b></div><h2>${name}</h2><p>${i.sets.length} × ${r}　·　Repos ${rest}</p><div class="pictureRow">${imageButton(id)}<div class="mediaTools">${demoButton(id)}${imageControls(id)}</div></div>${technique(id)}${power&&!unloaded?'<p class="speed">'+hint+'</p>':''}
 ${workoutReference(id)}${seriesButtons(a.code,id,i.sets.length)}
 <div class="set mini"><span>N°</span><span>${unloaded?'':perHand(id)?'kg/main':id==='smithincl'?'kg ajoutés':'kg'}</span><span>${carry?'m':id==='bike'?'sec':'Rép.'}</span><span>${power||carry?'':'RIR'}</span><span>OK</span></div>${setRows}
 <section class="help"><h3>Charge et réglages</h3>${advice?'<p>'+advice+'</p>':''}${id==='pull'?'<p>0 kg = poids du corps. Note uniquement le lest.</p>':id==='smithincl'?'<p>'+hint+'</p>':''}
 <label>Réglages et repères<input id="exerciseNote" value="${esc(i.note)}" placeholder="Siège, variante, sensations…"></label></section>
 <div class="actions">${btn('timer','Repos '+rest)}${a.index<a.items.length-1?btn('move:'+(a.index+1),'Exercice suivant →','dark'):btn('finish','Faire le bilan','dark')}</div></section>`;
 const previous=a.items.some((it,j)=>it.id!==moves(a.code,a.week)[j]?.[0])||a.items.length!==moves(a.code,a.week).length;
 const navlist=a.items.map((it,j)=>{
  const n=it.sets.filter(z=>z.done).length,done=n>0&&n===it.sets.length;
  return '<button type="button" class="exerciseTab'+(done?' complete':'')+'" data-act="move:'+j+'" '+(a.index===j?'aria-current="step"':'')+'><span class="marker">'+(done?icon('check'):j+1)+'</span><span>'+ex[it.id][0]+'</span><small>'+(done?'<span class="srOnly">Terminé </span>':'')+n+'/'+it.sets.length+'</small></button>'
 }).join('');
 const total=a.items.filter(it=>it.sets.length&&it.sets.every(z=>z.done)).length;
 const list='<section class="card exerciseList"><div class="line"><h2>Exercices</h2><b>'+total+' / '+a.items.length+'</b></div><div class="exerciseTabs">'+navlist+'</div></section>';
 const progress=card(count(a)+' / '+goal(a)+' séries',track(count(a),goal(a))+(previous?'<p>Ancienne séance · les saisies sont conservées. Le programme actuel s’applique aux nouvelles séances.</p>':'') ,'compact');
 return title(plans[a.code][0],'Séance '+sessionLetter(a.code),'<b id="elapsed"></b>')+grid(progress+panel,list+btn('finish','Terminer et enregistrer','dark')+btn('cancel','Abandonner la séance','danger'))
}
function review(){
 const a=db.active;if(!count(a))return say('Valide au moins une série.');
 openModal(`<h2>Bilan de séance</h2><p>${count(a)} / ${goal(a)} séries. Seules les séries validées seront comptées. Même partielle, cette séance fera avancer le programme.</p>
 <label>Énergie après la séance<select id="energy">${[1,2,3,4,5].map(v=>opt(v,v+' / 5',a.energy)).join('')}</select></label>
 <label>Cardio effectué (min)<input id="cardio" type="number" min="0" max="600" value="${a.cardio||0}"></label>
 <label>Notes<textarea id="notes" placeholder="Sensations, fatigue, prochaine cible…">${esc(a.notes)}</textarea></label><hr>${btn('commit','Clôturer et voir mon bilan','dark')}`);
}
function journal(){
 return title('Historique','Journal',go('accueil','← Accueil'))+`<div class="stack">${[...db.log].reverse().map((s,j)=>`<details><summary>${s.old?'Historique · '+fmt(s.date,true):fmt(s.date,true)+' · '+label(s)+' · '+count(s)+' séries'}</summary>${btn('report:'+(db.log.length-1-j),'Voir le bilan →','text')}<p>${s.old?'':`Cycle ${s.cycle} · S${s.week} · ${Math.round(s.duration/60000)} min · Énergie ${s.energy}/5 · Cardio ${s.cardio||0} min`}</p>${s.items.filter(i=>i.sets.some(z=>z.done)).map(i=>row('',ex[i.id][0],record(i)+' '+esc(i.note))).join('')}<p>${esc(s.notes)}</p></details>`).join('')||card('Ton carnet est prêt','<p>Les séances terminées apparaîtront ici.</p>')}</div>`
}
let refreshing=false;
async function refreshZop(){
 if(refreshing)return;
 refreshing=true;
 try{
  if(location.protocol!=='file:'&&'serviceWorker' in navigator){
   say('Recherche de mises à jour…');
   const reg=await navigator.serviceWorker.getRegistration();
   if(reg){
    await reg.update();
    const worker=reg.installing||reg.waiting||reg.active;
    if(worker&&worker.state!=='activated'){
     await new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>done(false),20000);
      function done(ok){clearTimeout(timer);worker.removeEventListener('statechange',check);ok?resolve():reject(Error())}
      function check(){if(worker.state==='activated')done(true);else if(worker.state==='redundant')done(false)}
      worker.addEventListener('statechange',check);check()
     })
    }
   }
  }
  if(persist())location.reload()
 }catch{say('Actualisation impossible. Vérifie ta connexion et réessaie.')}
 finally{refreshing=false}
}
function settings(){
 return '<section class="card exportCard"><h1>Mon carnet</h1><p>Évolution des charges et des répétitions, séries validées, records et mensurations. Un fichier JSON sans photos.</p>'+btn('export',icon('download')+'Exporter ma progression','dark')+'<small id="exportStatus" role="status"></small></section>'
}
const pages={accueil:home,programme:program,seance:session,progres:progress,journal,reglages:settings};
function render(){
 if(syncWeek())persist();
 const page=location.hash.slice(1)||'accueil',report=page.match(/^bilan-(\d+)$/);
 $('nav').innerHTML=Object.entries(nav).map(([k,t])=>`<a href="#${k}" class="${(page==='programme'?'accueil':page==='journal'||report?'progres':page)===k?'on':''}">${icon(k)}${t}</a>`).join('');
 $('root').innerHTML=(locked?'<p class="warn">Stockage illisible. Exporte tes données avant de quitter.</p>':'')+(report?summaryPage(+report[1]):(Object.hasOwn(pages,page)?pages[page]:home)());if(page==='progres')wireGraph();
 const current=$('root').querySelector('.exerciseTab[aria-current]');
 if(current){const rail=current.parentElement;rail.scrollLeft=current.offsetLeft-(rail.clientWidth-current.offsetWidth)/2}
 tick()
}
function navigate(p){if(location.hash==='#'+p)render();else location.hash=p;window.scrollTo(0,0)}
function openModal(html){document.body.append($('toast'));$('modal').innerHTML='<div class="line"><b>ZOP+</b>'+btn('close','Fermer','text')+'</div>'+html;$('modal').showModal()}
function mergeOld(log){
 const dates=new Set(db.log.map(s=>s.date));let n=0;
 for(const s of log)if(!dates.has(s.date)){db.log.push(s);dates.add(s.date);n++}
 sorted(db.log);fillMissing();if(persist()){render();say(n+' séance(s) ajoutée(s). '+db.log.length+' dans le carnet.')}
}
function trainingAnalysis(){
 const byExercise=new Map(),series=[],sessions=[];
 function historyFor(id){
  if(!byExercise.has(id))byExercise.set(id,new Map());
  return byExercise.get(id)
 }
 const stamp=date=>new Date(date).toISOString();
 for(const id of Object.keys(ex)){
  if(!tracksWeight(id))continue;
  for(const entry of window.privateSeries?.[abKey(id)]||[]){
   if(ok(entry.v)&&Number.isFinite(Date.parse(entry.date))){
    const date=stamp(entry.date);
    historyFor(id).set(date,{date,chargeMaxKg:num(entry.v),repsAChargeMax:null,source:'repère historique'})
   }
  }
 }
 const unique=new Map();
 for(const s of [...old,...db.log])if(count(s))unique.set(stamp(s.date)+'|'+s.code,s);
 for(const s of sorted([...unique.values()])){
  const date=stamp(s.date),code=sessionLetter(s.code);
  sessions.push({date,code,origine:s.old?'historique':'ZOP+',seriesValidees:count(s),seriesPrevues:s.old?null:goal(s),dureeMinutes:s.duration==null?null:Math.round(s.duration/6000)/10,energieSur5:s.energy??null,cardioMinutes:s.cardio??null});
  for(const {id,sets,note} of s.items){
   const valid=sets.flatMap((z,i)=>z.done?[{date,code,id,exercice:ex[id][0],serie:i+1,chargeKg:tracksWeight(id)&&ok(z.kg)?num(z.kg):null,valeur:num(z.reps),unite:id==='carry'?'m':id==='bike'?'s':ex[id][1].includes('/ jambe')?'répétitions par jambe':ex[id][1].includes('/ côté')?'répétitions par côté':'répétitions',rir:ok(z.rir,10)?num(z.rir):null,reglage:note||''}]:[]);
   series.push(...valid);
   const kg=valid.map(z=>z.chargeKg).filter(v=>v!==null);
   if(!kg.length)continue;
   const max=Math.max(...kg);
   historyFor(id).set(date,{date,source:s.old?'historique':'ZOP+',chargeMaxKg:max,repsAChargeMax:id==='carry'?null:Math.max(...valid.filter(z=>z.chargeKg===max).map(z=>z.valeur)),series:valid.length});
  }
 }
 const exercices=Array.from(byExercise,([id,entries])=>{
  const points=sorted([...entries.values()]);
  points.forEach((v,i)=>{
   const prev=points[i-1];
   v.ecartKg=prev?Number((v.chargeMaxKg-prev.chargeMaxKg).toFixed(3)):null;
   v.ecartRepsMemeCharge=v.ecartKg===0&&v.repsAChargeMax!=null&&prev.repsAChargeMax!=null?v.repsAChargeMax-prev.repsAChargeMax:null
  });
  return {id,exercice:ex[id][0],charge:perHand(id)?'kg par main':id==='pull'?'kg de lest':id==='smithincl'?'kg de disques hors barre':'kg',recordKg:Math.max(...points.map(v=>v.chargeMaxKg)),evolutionKg:Number((points.at(-1).chargeMaxKg-points[0].chargeMaxKg).toFixed(3)),points}
 });
 return {sessions,seriesValidees:series,exercices}
}
function backupPayload(now){
 return {app:'zop-plus',version:1,exportedAt:now.toISOString(),data:db,
  analyse:trainingAnalysis(),
  machineSettings:Object.fromEntries([...programIds].map(id=>[id,db.active?.items.find(i=>i.id===id)?.note??machineSetting(id)]).filter(([,v])=>v)),
  history:{sessions:old,loads:window.privateLoads||{},series:window.privateSeries||{}},
  program:{exercises:ex,plans,weeks},
  calendar:calendarData()}
}
async function exportDB(){
 const control=document.querySelector('[data-act="export"]'),status=$('exportStatus');
 if(!control||control.disabled)return;
 control.disabled=true;
 status.textContent='Préparation du fichier…';
 try{
  if(locked)throw Error('Carnet illisible. Le téléchargement est suspendu pour éviter une copie incomplète.');
  const now=new Date(),payload=backupPayload(now);
  const file=new Blob([JSON.stringify(payload)],{type:'application/json'});
  const link=document.createElement('a'),url=URL.createObjectURL(file);
  try{
   link.href=url;
   link.download='ZOP-Progression-'+dateKey()+'-'+now.toTimeString().slice(0,8).replaceAll(':','')+'.json';
   document.body.append(link);link.click();
   status.textContent='Téléchargement demandé.'+' Vérifie le dossier Téléchargements.';
  }finally{link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
 }catch(e){status.textContent=locked?e.message:'Export impossible. Vérifie l’espace libre et réessaie.'}
 finally{control.disabled=false}
}
const validDay=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
const validMeasure=m=>validDay(m.date)&&['weight','waist','fat','muscle'].every(k=>m[k]===''||ok(m[k],k==='fat'?100:700));
function checkBackup(v){
 const integer=n=>Number.isSafeInteger(n)&&n>0;
 const validSession=s=>Object.hasOwn(plans,s.code)&&Array.isArray(s.items)&&s.items.length&&s.items.every(i=>safeId(i.id)&&Array.isArray(i.sets)&&i.sets.every(z=>typeof z.done==='boolean'&&['kg','rir','reps'].every(f=>z[f]===''||ok(z[f])||(!z.done&&typeof z[f]==='string'))));
 return [3,4].includes(v.mode)&&integer(v.week)&&v.week<=8&&integer(v.cycle)&&Array.isArray(v.log)&&v.log.every(s=>validSession(s)&&typeof s.date==='string'&&Number.isFinite(Date.parse(s.date))&&(s.old||integer(s.cycle)&&integer(s.week)&&ok(s.energy,5)&&ok(s.cardio,600)&&Number.isFinite(s.duration)))&&Array.isArray(v.body)&&v.body.every(validMeasure)&&Number.isFinite(v.rest)&&Number.isFinite(v.backed)&&(!v.active||validSession(v.active)&&Number.isFinite(v.active.start)&&Number.isInteger(v.active.index)&&v.active.items[v.active.index]&&ok(v.active.energy,5)&&(!v.active.cardio||ok(v.active.cardio,600)))
}
let pending,pendingImages;
async function loadFile(f){
 if(!f)return;
 try{
 const raw=(await f.text()).replace(/^\uFEFF/,'').trim();
 if(f.name.toLowerCase().endsWith('.csv')){
 const [head,...lines]=raw.split(/\r?\n/).map(x=>x.split(',').map(y=>y.replaceAll('"','').trim()));
 const measures=lines.map(r=>{
 const val=k=>r[head.indexOf(k)]||'',ds=val('Date'),get=k=>ok(val(k))?num(val(k)):'';
 return {date:ds.slice(0,4)+'-'+ds.slice(4,6)+'-'+ds.slice(6,8),weight:get('Weight(kg)'),waist:get('Waist Circumference(cm)'),muscle:get('Skeletal Muscle Mass(kg)'),fat:get('Percent Body Fat(%)')}
 }).filter(m=>validMeasure(m)&&m.weight!=='');
 if(!measures.length)throw Error();
 let n=0;for(const m of measures)if(!db.body.some(x=>x.date===m.date)){db.body.push(m);n++}
 sorted(db.body);if(persist())say(n+' relevé(s) InBody ajouté(s).')
 }else{
 const data=JSON.parse(raw);
 if(data.app==='zop-plus'&&data.version===1&&checkBackup(data.data)){if(data.images!==undefined&&!pictures.validate(data.images))throw Error();pendingImages=data.images;pending=mapAB(data.data);openModal(`<h2>Restaurer ${pending.log.length} séances ?</h2><p>Cette opération remplace tout le carnet ZOP+ de ce navigateur, y compris la séance en cours. ${pendingImages&&Object.keys(pendingImages).length?'Les photos importées remplaceront celles des mêmes exercices.':'Tes photos seront conservées.'} Exporte d’abord le carnet actuel si tu veux le conserver.</p>${btn('restore','Remplacer mon carnet','danger')}`)}
 else if(Array.isArray(data.data?.['zop:log'])){const l=fromOld(data.data['zop:log']);if(!l.length)throw Error();mergeOld(l)}
 else throw Error()
 }
 }catch{say('Fichier invalide. Choisis un export JSON ZOP ou un CSV InBody compatible.')}
}
const fields=['weight','waist','fat','muscle'];
function bodyForm(){
 const m=db.body.find(v=>v.date===dateKey());
 openModal(`<h2>Bilan corporel</h2><p>Remplis au moins une mesure. Une saisie le même jour actualise le relevé existant.</p><label>Date<input type="date" id="when" max="${dateKey()}" value="${dateKey()}"></label><div class="fields">${fields.map((f,j)=>`<label>${['Poids (kg)','Tour de taille (cm)','Masse grasse (%)','Muscle (kg)'][j]}<input inputmode="decimal" id="${f}" value="${esc(m?.[f])}"></label>`).join('')}</div>${btn('saveBody','Enregistrer','dark')}`)
}
function act(action){
 const [a,v]=action.split(':'),s=db.active,i=s?.items[s.index];
 switch(a){
 case 'month':{
  const panel=$('calendar');
  if(!panel||!/^d$/.test(v)||Number(v)>=monthsPerProgram)return;
  const viewedMonth=Number(v);
  panel.innerHTML=calendar(viewedMonth);
  panel.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  return
 }
 case 'series':return adjustSeries(v);
 case 'start':return start(v);
 case 'close':return $('modal').close();
 case 'view':preview=db.week;selected=v;return navigate('programme');


 case 'move':s.index=+v;window.scrollTo(0,0);break;
 case 'timer':db.rest=Date.now()+1000*restSec(ex[i.id][2]);break;
 case 'more':db.rest+=15000;break;
 case 'stop':db.rest=0;break;
 case 'set':{
 const z=i.sets[v];if(!z.done){
 if(!ok(z.reps,999)||!Number.isInteger(num(z.reps))||num(z.reps)<1||(!['bike','fast'].includes(i.id)&&(!ok(z.kg)||(['push','trap'].includes(i.id)&&num(z.kg)===0)))||(z.rir!==''&&!ok(z.rir,10)))return say(['push','trap'].includes(i.id)?'Saisis une charge positive et un nombre de répétitions entier.':'Vérifie les kg, les répétitions entières et la réserve de 0 à 10.');
 for(const k of ['reps','kg','rir'])if(z[k]!=='')z[k]=num(z[k]);
 i.sets.slice(+v+1).forEach(t=>{if(!t.done&&t.kg===''){t.kg=z.kg;t.autoKg=true}});
 db.rest=Date.now()+restSec(ex[i.id][2])*1000
 }else db.rest=0;
 z.done=!z.done;break}
 case 'cancel':return openModal('<h2>Abandonner la séance ?</h2><p>Les séries en cours seront perdues.</p>'+btn('discard','Abandonner','danger'));
 case 'discard':selected='';preview=db.week;db.active=null;db.rest=0;$('modal').close();persist();return navigate('accueil');
 case 'finish':return review();
 case 'commit':return commitSession();
 case 'report':return navigate('bilan-'+v);
 case 'range':windowDays=+v;point=-1;return render();
 case 'graph':chartId=v;point=-1;windowDays=0;return navigate('progres');
 case 'old':return mergeOld(old);
 case 'export':return exportDB();
 case 'restore':return restoreJournal();
 case 'refreshZop':return refreshZop();
 case 'photo':return imageDialog(v);
 case 'removePhoto':return openModal('<h2>Retirer ma photo ?</h2><p>Le visuel par défaut sera rétabli pour cet exercice.</p>'+btn('deletePhoto:'+v,'Retirer ma photo','danger'));
 case 'deletePhoto':return removePhoto(v);
 case 'demo':return demoDialog(v);



 case 'body':return bodyForm();
 case 'saveBody':{
 const date=$('when').value,m={date};let filled=false;
 for(const f of fields){const val=$(f).value.trim();m[f]=val===''?'':num(val);if(val!=='')filled=true}
 if(!validMeasure(m)||date>dateKey()||!filled||fields.some(f=>m[f]!==''&&m[f]<=0))return say('Vérifie la date et les mesures positives.');
 point=-1;db.body=sorted([...db.body.filter(b=>b.date!==date),m]);$('modal').close();break}
 }
 persist();render()
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b?.dataset.go)navigate(b.dataset.go);else if(b?.dataset.act)act(b.dataset.act)});
document.addEventListener('input',e=>{
 const t=e.target,a=db.active;if(!a)return;
 if(t.dataset.field){const [j,f]=t.dataset.field.split(':');const set=a.items[a.index].sets[j];set[f]=t.value.trim();if(f==='kg')set.autoKg=false}
 else if(t.id==='exerciseNote'){const item=a.items[a.index];item.note=t.value;db.machineSettings={...db.machineSettings,[item.id]:t.value}}
 else if(t.id==='notes')a.notes=t.value;
 else if(t.id==='energy')a.energy=+t.value;
 else if(t.id==='cardio')a.cardio=t.value;
 else return;
 persist()
});
document.addEventListener('change',e=>{
 const t=e.target;
 switch(t.id){



 case 'exercise':chartId=t.value;point=-1;break;
 case 'import':loadFile(t.files[0]);t.value='';return;
 case 'when':{const m=db.body.find(x=>x.date===t.value);for(const f of fields)$(f).value=m?.[f]??'';return}
 default:return
 }
 render()
});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
window.addEventListener('storage',e=>{if(e.key===K&&e.newValue){db=mapAB(JSON.parse(e.newValue));selected='';preview=db.week;alignWorkout();render()}});
setInterval(tick,500);Promise.all([pictures.ready,loadPrivate()]).then(()=>{alignWorkout();fillMissing();render()});
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>say('Mode hors ligne indisponible.'));

