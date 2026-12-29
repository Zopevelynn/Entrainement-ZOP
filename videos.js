'use strict';
const demoIds=new Set(["push","press","row","incl","vert","rear","curl","chestrow","ohp","rdl","carry","lat","calf","pal","pull","pec"]);
function demoButton(id,mini=false){
 if(!demoIds.has(id))return '';
 return '<button class="watch '+(mini?'compact':'')+'" data-act="demo:'+id+'" aria-label="Voir la vidéo · '+ex[id][0]+'"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6 3v18l15-9z"/></svg>'+(mini?'':'Voir le mouvement')+'</button>'
}
function demoDialog(id){
 if(!demoIds.has(id))return;
 openModal('<h2>'+ex[id][0]+'</h2><video class="demoClip" muted controls playsinline loop autoplay aria-label="'+ex[id][0]+'" src="videos/'+id+'.mp4"></video><div class="line"><span class="clipNote">Démo IA · Artlist</span><button type="button" class="text slowDemo" aria-pressed="false">Ralenti ×0,5</button></div>'+technique(id));
 const video=$('modal').querySelector('video');
 const slow=$('modal').querySelector('.slowDemo');
 slow.onclick=()=>{
  const active=video.playbackRate===1;
  video.playbackRate=active?0.5:1;
  slow.setAttribute('aria-pressed',String(active));
  slow.textContent=active?'Vitesse normale ×1':'Ralenti ×0,5';
 };
 video.onerror=()=>{const note=$('modal').querySelector('.clipNote');if(note)note.textContent='Vidéo indisponible. Vérifie ta connexion.'};
}
document.getElementById('modal').addEventListener('close',()=>{if(!$('modal').open)$('modal').querySelector('video')?.pause()});
async function restoreJournal(){
 const before=db;
 try{
  if(pendingImages&&Object.keys(pendingImages).length)await pictures.merge(pendingImages);
  db=pending;
  if(!persist()){db=before;throw Error()}
  alignWorkout();selected='';preview=db.week;pending=null;pendingImages=null;$('modal').close();navigate('accueil')
 }catch{say('Restauration impossible. Vérifie la place disponible.')}
}



