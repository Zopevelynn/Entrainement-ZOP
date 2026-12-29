const perHand=id=>['push','lat','curl','incl','rear','hammer','carry','chestrow','ohp'].includes(id);
const ex={
smithincl:['Développé incliné à la Smith','8–12','2 min','Note le total des disques des deux côtés, sans la barre. Garde la même Smith.','Pectoraux'],
shoulderm:['Développé épaules machine','8–12','2 min','Règle le siège avant de choisir la charge.','Deltoïdes antérieurs'],
preacher:['Curl machine au pupitre','10–15','90 s','Note le réglage du siège.','Biceps'],
inclm:['Développé incliné machine','8–12','2 min','Note le réglage du siège et la charge de cette machine.','Pectoraux'],
reversepec:['Oiseau à la machine','12–15','90 s','Utilise le mode inversé du pec deck.','Deltoïdes postérieurs'],
push:['Développé avec impulsion aux haltères','3','2 min','Haltères légers, kg par main. Conserve une poussée rapide et régulière.','Puissance'],
trap:['Soulevé de terre rapide à la barre hexagonale','3','2–3 min','Note le poids total, barre comprise. Repose la charge entre les répétitions.','Puissance'],
fast:['Pompes inclinées rapides','3','90 s','Support fixe. Deux essais faciles puis pousse vite en gardant les mains en contact.','Puissance'],
bike:['Accélérations sur vélo','6 s','90 s faciles','Après les 5 min, accélère progressivement, assis, résistance moyenne. Note le meilleur pic en watts ou en tr/min.','Puissance'],
press:['Développé poitrine machine','6–9','3 min','Siège 7. Ajuste dès la chauffe, sans viser un record.','Pectoraux'],
row:['Rowing horizontal','6–10','2–3 min',' Garde le buste fixe.','Dos'],
incl:['Développé incliné haltères','8–12','2 min','Banc peu incliné. Note les kg par main. Variante machine inclinée.','Pectoraux'],
vert:['Tirage vertical','8–12','2 min','Siège 3. Tire vers le haut du torse, épaules basses.','Dos'],
lat:['Élévations latérales','12–20','90 s','Monte sans élan, amplitude confortable. Haltères ou poulie.','Deltoïdes latéraux'],
rear:['Oiseau aux haltères sur banc incliné','12–15','90 s','Poitrine en appui, écarte les bras sans hausser les épaules.','Arrière des épaules'],
curl:['Curl classique · haltères en supination','10–15','90 s','Paumes vers le haut. Même charge et même nombre des deux côtés.','Biceps'],
tri:['Extension triceps à la corde','10–15','90 s','Coudes fixes près du buste.','Triceps'],
lp:['Presse à cuisses','6–10','3 min','Siège 7. Bassin en appui, amplitude stable.','Quadriceps'],
rdl:['Soulevé de terre roumain','6–10','3 min','Hanches en arrière, barre près des jambes. Garde au moins 2 RIR. Si le geste est incertain, remplace par un leg curl.','Ischio-jambiers'],
singlepress:['Presse à cuisses unilatérale','8–12 / jambe','2 min après les deux jambes','Note la charge affichée pour une jambe. Lorsque les deux jambes atteignent 12 répétitions sur toutes les séries avec la réserve prévue, passe au cran suivant.','Quadriceps'],
split:['Fentes statiques avec appui','8–12 / jambe','2 min après les deux jambes','Commence à vide, côté le moins stable en premier. Variante presse unilatérale.','Quadriceps'],
leg:['Leg curl assis · ischio-jambiers','10–15','90 s','Réglage 6-1-3. Contrôle le retour.','Ischio-jambiers'],
calf:['Mollets debout à la machine','8–15','90 s','Note la charge affichée sur la machine.','Mollets'],
pal:['Pallof press','8–12 / côté','75 s','Marque une seconde bras tendus. Ne tourne pas le bassin.','Tronc'],
abd:['Abduction machine','12–20','75 s','Amplitude confortable, sans élan.','Abducteurs'],
pull:['Tractions strictes','4–7','3 min','Commence à 4 ou 5. Assistance si nécessaire. Même prise et amplitude à chaque séance.','Dos'],
chestrow:['Rowing avec appui poitrine','8–12','2 min','Tire les coudes vers les hanches. Variante rowing habituel.','Dos'],
ohp:['Développé épaules assis aux haltères','8–12','2 min','Dossier haut, descente contrôlée. Note les kg par main.','Deltoïdes antérieurs'],
pec:['Pec deck','10–15','90 s','Garde les épaules stables et une amplitude confortable.','Pectoraux'],
face:['Face pull','12–20','90 s','Tire la corde vers le visage sans cambrer.','Arrière des épaules'],
hammer:['Curl marteau · haltères en prise neutre','10–15','90 s','Poignets neutres, buste fixe.','Biceps'],
ext:['Triceps au-dessus de la tête','10–15','90 s','À la corde. Si inconfort, reprends la variante habituelle.','Triceps'],
hack:['Hack squat','8–12','3 min','Descends sans décoller les talons. Variante presse.','Quadriceps'],
hip:['Hip thrust Smith','8–12','2–3 min','Termine par une extension de hanche sans cambrer. Variante pont fessier.','Hip thrust'],
quad:['Extension de jambes','10–15','90 s','Axe du genou aligné sur la machine. Variante presse légère si nécessaire.','Quadriceps'],
sole:['Mollets assis','12–20','90 s','Genoux fléchis, sans rebond. Garde les avant-pieds sur le support de la machine.','Mollets'],
cableCrunch:['Crunch à la poulie haute','10–15','90 s','À genoux, enroule le buste en gardant le bassin stable.','Tronc'],
abs:['Crunch machine','10–15','90 s','Expire en rapprochant les côtes du bassin. Variante au sol.','Tronc'],
carry:['Marche du fermier','20–40 m','90 s','Trajet dégagé, un haltère par main. Garde une posture haute. Variante maintien 20–30 s.','Porté']
};
const sessionLetter=code=>code==='M'?'C':code;
const plans={
A:['Haut · poitrine et dos','press3 row3 ohp2 vert2 pec2 lat2 rear2 curl2 tri2'],
B:['Bas · cuisses et fessiers','lp3 hip3 leg3 singlepress2 calf3 pal2 abs3'],
C:['Haut · dos et épaules','pull3 smithincl3 row2 ohp2 lat2 face2 hammer2 ext2'],
D:['Bas · jambes et stabilité','hack3 rdl3 leg2 quad2 sole3 abd2 cableCrunch3'],
M:['Corps entier · jambes, buste et bras','hack3 smithincl3 row2 rdl2 pull2 lat2 hammer2 tri2 sole2']};
const weeks=['Mise en route · 3 RIR. Deux séries par défaut.','Référence · 2 RIR. Note les réglages, les charges et les répétitions.','Progression · 2 RIR. Essaie de gagner une répétition propre.','Progression · 2 RIR. Garde le contrôle sur chaque répétition.','Allègement · deux séries par défaut. Réduis les charges de 10 à 15 % et garde 4 RIR.','Relance · 2 RIR. Reprends les charges maîtrisées en bloc 3.','Progression · 2 RIR. Garde le contrôle sur chaque répétition.','Bilan · 2 RIR. Compare avec le bloc 2, sans test maximal.'];
function moves(code,w){return plans[code][1].split(' ').map(item=>{
 const id=item.slice(0,-1),n=Number(item.slice(-1));return [id,w===1||w===5?2:n,...ex[id]]})}


const machineMap={shoulderm:'ohp',preacher:'curl'};
function abKey(id){return id==='shoulderm'||id==='preacher'?'':id}
function mapAB(data){
 data.mode=4;
 for(const session of data.log||[])if(session.old)for(const item of session.items){
  if(Object.hasOwn(machineMap,item.id))item.id=machineMap[item.id]
 }
 return data
}
const programIds=new Set(Object.keys(plans).flatMap(code=>moves(code,2).map(([id])=>id)));
function muscleSets(code,week,rows=moves(code,week)){
 const main={push:'Deltoïdes antérieurs',ohp:'Deltoïdes antérieurs',trap:'Fessiers',hip:'Fessiers',pal:'Obliques',cableCrunch:'Abdominaux',abs:'Abdominaux',carry:'Avant-bras',rear:'Deltoïdes postérieurs',face:'Deltoïdes postérieurs',abd:'Abducteurs de hanche'};
 const totals={};
 for(const [id,n,,,,,group] of rows){
  const muscle=main[id]||group;
  totals[muscle]=(totals[muscle]||0)+n
 }
 return totals
}
