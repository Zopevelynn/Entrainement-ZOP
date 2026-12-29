'use strict';
const formTips={
cableCrunch:['À genoux face à la poulie haute, tiens la corde près des tempes. Expire en rapprochant les côtes du bassin, puis remonte lentement. Note la charge de la poulie.','Tirer avec les bras, reculer les hanches ou laisser les plaques retomber.'],
smithincl:['Incline le banc à environ 30°. Règle les butées et teste sans disques. Ajuste le banc pour descendre vers le haut des pectoraux, poignets au-dessus des coudes. Pousse sans décoller les épaules.','Descendre vers le cou, rebondir ou forcer une trajectoire douloureuse. Note le total des disques, sans la barre.'],
shoulderm:['Règle les poignées à hauteur des épaules. Dos au dossier, pousse vers le haut et redescends doucement.','Cambrer le dos ou laisser retomber les plaques.'],
preacher:['Pose les bras sur le pupitre, coudes alignés avec le pivot. Plie les coudes et freine la descente.','Décoller les bras du coussin ou tendre les coudes brusquement.'],
inclm:['Règle les poignées au niveau du haut des pectoraux. Garde le dos au dossier et pousse en suivant les bras de la machine.','Hausser les épaules ou décoller le bassin.'],
reversepec:['Face au dossier, poitrine en appui et mains à hauteur des épaules, écarte les bras puis reviens lentement.','Donner un élan avec le buste ou tirer les coudes trop loin derrière toi.'],
push:['Haltères aux épaules, fléchis légèrement les genoux, buste droit. Pousse dans les pieds puis tends les bras au-dessus de la tête. Redescends lentement.','Cambrer ou forcer une répétition lente. Commence léger et arrête la série dès que la vitesse baisse.'],
trap:['Au centre de la barre, saisis les poignées, gaine le tronc et pousse vite dans le sol. Redescends avec contrôle et marque un arrêt au sol.','Donner un à-coup, arrondir le dos ou rebondir. Utilise une charge modérée. Sans barre hexagonale, prends deux haltères surélevés et note la variante.'],
fast:['Mains sur un support stable, descends en bloc puis repousse vite en gardant le contact.','Laisser tomber le bassin ou continuer quand la poussée ralentit.'],
bike:['Assis, augmente la cadence pendant six secondes à résistance moyenne. Pédale doucement entre les efforts.','Rebondir sur la selle ou choisir une résistance qui bloque la cadence.'],
press:['Règle les poignées à mi-poitrine. Pousse puis reviens lentement, dos en appui.','Décoller les épaules ou faire rebondir les plaques.'],
row:['Buste stable, tire les poignées vers les côtes puis tends les bras en contrôlant le retour.','Donner un coup de reins ou hausser les épaules.'],
incl:['Sur un banc peu incliné, descends les haltères près du haut des pectoraux puis repousse-les.','Casser les poignets ou creuser excessivement le dos.'],
vert:['Tire la barre devant toi vers le haut du torse, en dirigeant les coudes vers le bas.','Tirer derrière la nuque ou se balancer.'],
lat:['Coudes souples, élève les bras légèrement devant toi jusqu’à hauteur des épaules. Redescends lentement.','Donner de l’élan avec le buste ou hausser les épaules.'],
rear:['Poitrine sur le banc, ouvre les bras vers les côtés en gardant les coudes légèrement fléchis.','Décoller le buste ou plier fortement les coudes.'],
curl:['Paumes vers le haut, fléchis les coudes puis redescends les haltères avec contrôle.','Avancer les coudes ou balancer le bassin.'],
tri:['Coudes près du buste, tends les bras vers le bas et écarte légèrement la corde en fin de geste.','Utiliser le poids du buste ou reculer les épaules.'],
lp:['Dos et bassin en appui, plie les jambes dans une amplitude confortable. Pousse avec le pied entier.','Décoller le bassin ou laisser les genoux rentrer vers l’intérieur.'],
rdl:['Genoux souples, recule les hanches en gardant la barre près des cuisses. Reviens en poussant les hanches en avant.','Arrondir le dos ou chercher à tout prix à toucher le sol.'],
singlepress:['Sur une presse adaptée au travail unilatéral, garde le bassin au dossier. Pousse sur un pied puis contrôle le retour. Commence léger, côté le moins fort, et reproduis les répétitions de l’autre côté.','Décoller le bassin, laisser le genou rentrer ou reprendre la charge de la presse à deux jambes.'],
split:['Pieds décalés et appui stable, descends verticalement puis pousse dans le pied avant. Fais les deux côtés.','Décoller le talon avant ou perdre l’alignement du genou.'],
leg:['Aligne les genoux avec le pivot. Ramène les talons sous le siège puis contrôle la remontée.','Soulever les hanches ou relâcher brutalement la charge.'],
legL:['Bassin en appui, ramène les talons vers les fesses et freine la descente.','Creuser le dos ou décoller le bassin.'],
calf:['Épaules sous les coussins, avant-pieds sur la plateforme et talons libres. Garde les genoux souples, monte sur la pointe des pieds puis redescends lentement.','Rebondir en bas ou basculer sur le bord externe des pieds.'],
pal:['De côté à la poulie, tends les bras devant toi et marque une pause sans tourner le torse. Change de côté.','Pivoter avec la charge ou cambrer pour résister.'],
abd:['Bassin stable sur le siège, écarte les genoux puis freine le retour.','Donner de l’élan ou forcer l’écartement.'],
pull:['Pars bras allongés dans une position confortable. Tire les coudes vers les côtes et redescends sans élan.','Balancer les jambes ou avancer le menton pour finir.'],
chestrow:['Poitrine contre le coussin, tire les coudes vers les hanches puis reviens lentement.','Décoller la poitrine ou remonter les épaules.'],
ohp:['Dos en appui, pousse les haltères au-dessus des épaules puis redescends avec les avant-bras verticaux.','Exagérer la cambrure ou descendre au-delà de ton amplitude confortable.'],
pec:['Garde le dos en appui. Rapproche les bras devant la poitrine puis contrôle l’ouverture.','Projeter les épaules en avant ou forcer l’étirement.'],
face:['Poulie à hauteur du visage, tire la corde vers le front en séparant les mains.','Cambrer le dos ou tirer la corde vers la poitrine.'],
hammer:['Paumes face à face, monte les haltères en gardant les poignets droits puis freine le retour.','Se balancer ou avancer les épaules.'],
ext:['Dos à la poulie, garde les bras près de la tête. Tends les coudes puis reviens lentement.','Cambrer ou écarter fortement les coudes.'],
hack:['Dos et bassin plaqués, descends en gardant les pieds à plat puis repousse la plateforme.','Décoller les talons ou rebondir en bas.'],
hip:['Haut du dos sur le banc, pousse dans les pieds jusqu’à aligner épaules, hanches et genoux.','Finir le mouvement en cambrant le bas du dos.'],
quad:['Aligne les genoux avec le pivot. Tends les jambes puis ramène le rouleau lentement.','Donner un coup de pied ou soulever le bassin.'],
sole:['Assis, genoux fléchis, monte les talons puis marque une pause en bas.','Rebondir ou raccourcir la descente.'],
abs:['Expire en rapprochant les côtes du bassin, puis déroule lentement le buste.','Tirer avec les bras ou plier uniquement les hanches.'],
carry:['Un haltère par main, marche droit à petits pas réguliers sur un trajet dégagé.','Pencher le buste ou poursuivre lorsque la prise lâche.']
};
function technique(id){
 const [cue,mistake]=formTips[id];
 return `<div class="cue"><div>${cue}</div><div><b>À éviter</b> · ${mistake}</div></div>`
}
function reference(id){
 const latest=last(id);
 const imported=old.slice().reverse().find(s=>s.items.some(i=>i.id===id));
 const oldItem=imported?.items.find(i=>i.id===id);
 const saved=window.privateLoads?.[abKey(id)];
 const archive=oldItem&&(!saved||imported.date>saved.date)?{kg:oldItem.sets.at(-1)?.kg,date:imported.date}:saved;
 if(latest&&(!archive||latest.date>=archive.date||!latest.old))return {kg:latest.sets.at(-1)?.kg,date:latest.date,source:latest.old?'archive':'ZOP+'};
 if(archive)return {...archive,source:'archive'};
 return {kg:id==='pull'||id==='split'?0:'',source:''}
}
function loadLabel(id){
 if(['bike','fast'].includes(id))return '';
 const {kg}=reference(id);
 return !ok(kg)?'À définir':num(kg)===0&&id==='smithincl'?'Barre seule':num(kg)===0?'Poids du corps':formatValue(num(kg))+(perHand(id)?' kg/main':id==='smithincl'?' kg ajoutés':' kg')
}
const machineDefaults={"pec":"6","lp":"Siège 7","press":"Siège 7","vert":"Siège 3","leg":"6-1-3","abs":"4- (- 1)","legL":"5","pal":"11","face":"18","hip":"Barre Smith"};
function machineSetting(id){
 const personal=db.machineSettings?.[id];
 if(typeof personal==='string')return personal;
 const lastNote=db.log.slice().reverse().filter(s=>!s.old).flatMap(s=>s.items).find(i=>i.id===id&&String(i.note??'').trim());
 return lastNote?.note??machineDefaults[id]??''
}
function movementRow(id,n,name,r,rest,code){
 const weight=loadLabel(id),setting=db.active?.items.find(i=>i.id===id)?.note??machineSetting(id);
 return `<div class="movement">${imageButton(id,true)}<details data-exercise="${id}"><summary><span>${name}<small>${n} × ${r} · ${rest}</small>${setting?'<small class="settingHint">Réglage · '+esc(setting)+'</small>':''}</span><strong>${weight}</strong></summary>${seriesButtons(code,id,n)}${technique(id)}</details>${demoButton(id,true)}</div>`
}
function fillMissing(){
 if(!db.active)return;
 for(const i of db.active.items){
  if(!i.note)i.note=machineSetting(i.id);
  if(['bike','fast'].includes(i.id))continue;
  const {kg}=reference(i.id);
  if(ok(kg))for(const z of i.sets)if(!z.done&&z.kg===''&&z.reps===''&&z.rir==='')z.kg=kg
 }
}
function workoutReference(id){
 const ref=reference(id),h=last(id);
 if(!ref.source||!ok(ref.kg)||!tracksWeight(id))return '';
 const source='Historique';
 return `<div class="loadRef"><div><small>${source} · ${fmt(ref.date,true)}</small><b>${loadLabel(id)}</b></div>${h&&h.date===ref.date&&id!=='carry'?`<small>${h.sets.map(z=>esc(z.reps)).join(' / ')} répétitions</small>`:''}</div>`
}
function loadPrivate(){return Promise.resolve()}
