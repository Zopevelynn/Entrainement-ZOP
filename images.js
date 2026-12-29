'use strict';
// Une image redimensionnée par mouvement. Les photos ne passent pas par localStorage.
const pictures = (()=>{
 const data=new Map();
 let storage,failed=false;
 const ready=new Promise((resolve,reject)=>{
  const req=indexedDB.open('zop-plus-images',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('pictures');
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{
   storage=req.result;
   const cursor=storage.transaction('pictures').objectStore('pictures').openCursor();
   cursor.onerror=()=>reject(cursor.error);
   cursor.onsuccess=()=>{const c=cursor.result;if(!c)return resolve();data.set(c.key,c.value);c.continue()};
  };
 }).catch(()=>{failed=true});
 const check=async()=>{await ready;if(failed)throw Error('Stockage photo indisponible')};
 function write(fn){
  return new Promise((resolve,reject)=>{
   const tx=storage.transaction('pictures','readwrite');
   tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error);
   fn(tx.objectStore('pictures'));
  });
 }
 async function resize(file){
  if(file.size>35*1024*1024)throw Error('Choisis une image de moins de 35 Mo.');
  if(!file.size||file.type==='image/svg+xml')throw Error('Choisis une photo JPEG, PNG ou WebP.');
  const url=URL.createObjectURL(file),img=new Image();
  try{
   img.src=url;await img.decode();
   const ratio=Math.min(1,1440/Math.max(img.naturalWidth,img.naturalHeight));
   const canvas=document.createElement('canvas');
   canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));
   canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio));
   const ctx=canvas.getContext('2d',{alpha:false});
   ctx.fillStyle='#111';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const result=canvas.toDataURL('image/jpeg',.84);
   if(!result.startsWith('data:image/jpeg;base64,'))throw Error();
   return result
  }finally{URL.revokeObjectURL(url)}
 }
 function validate(obj){
  return !!obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.entries(obj).every(([k,v])=>Object.hasOwn(ex,k)&&typeof v==='string'&&v.length<6000000&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/=]+$/.test(v))
 }
 return {
 ready,has:id=>data.has(id),get:id=>data.get(id),
 async save(id,file){
  await check();const image=await resize(file);
  await write(s=>s.put(image,id));data.set(id,image)
 },
 async remove(id){await check();await write(s=>s.delete(id));data.delete(id)},
 async backup(){await check();return Object.fromEntries(data)},
 validate,
 async merge(obj){
  await check();if(!validate(obj))throw Error();
  await write(s=>{for(const [id,p] of Object.entries(obj))s.put(p,id)});
  for(const [id,p] of Object.entries(obj))data.set(id,p)
 }
 };
})();
const illustrations=new Set(["push","trap","incl","rear","rdl","split","pal","chestrow","face","hammer","ext","quad","carry"]);

function imageSource(id){
 const key={shoulderm:'epaulesMachine',preacher:'curl',singlepress:'presse'}[id]||Object.keys(legacy).find(k=>legacy[k]===id);
 return pictures.get(id)||window.ZOP_STILLS[id]||window.ZOP_PHOTOS[key]||(id==='cableCrunch'?'img/cableCrunch.png':illustrations.has(id)?'img/'+id+'.webp':null)
}
function photoNote(id){
 if(pictures.has(id))return 'Ta photo personnelle. Tu peux la remplacer ou la retirer.';
 if(window.ZOP_STILLS[id])return 'Image de la démo IA · '+(id==='calf'?'Vue des pieds uniquement.':'Artlist');
 if(id==='hip')return 'Repère sur machine dédiée. Pour la Smith, ajoute une photo de ton installation.';
 if(id==='singlepress')return 'Presse de référence. Vérifie que ton modèle convient au travail une jambe à la fois.';
 if(id==="cableCrunch"||illustrations.has(id))return 'Illustration générée par IA.';
 return imageSource(id)?'Visuel d’origine.':'Ajoute une photo du matériel de ta salle.'
}
function imageButton(id,mini=false){
 const src=imageSource(id);

 return '<button class="thumb '+(mini?'miniPic':'')+'" data-act="photo:'+id+'" aria-label="Photo · '+ex[id][0]+'">'+(src?'<img loading="lazy" alt="" src="'+src+'">':icon('camera'))+'</button>'
}
function imageControls(id){
 return '<div class="pictureActions">'+['Prendre une photo','Importer'].map((text,j)=>
 '<label class="picker">'+icon(j?'upload':'camera')+text+'<input type="file" aria-label="'+(j?'Importer une image':'Prendre une photo')+'" data-picture="'+id+'" accept="image/*" '+(j?'':'capture="environment"')+'></label>').join('')+'</div>'
}
function imageDialog(id){
 const src=imageSource(id);
 openModal('<h2>'+ex[id][0]+'</h2>'+(src?'<img class="photo" src="'+src+'" alt="'+ex[id][0]+'">':'')+
 '<p>'+photoNote(id)+'</p>'+
 imageControls(id)+demoButton(id)+'<p>Tes photos restent sur cet appareil et sont exclues de l’export.</p>'+
 (pictures.has(id)?btn('removePhoto:'+id,'Retirer ma photo','danger'):''))
}
document.addEventListener('change',async e=>{
 const input=e.target,id=input.dataset.picture;
 if(!id||!safeId(id)||!input.files?.length)return;
 const f=input.files[0];input.value='';input.disabled=true;
 try{
  await pictures.save(id,f);
  if($('modal').open)$('modal').close();
  render();say('Photo enregistrée · '+ex[id][0])
 }catch(err){
  say(f.size>35*1024*1024?'Photo trop grande (35 Mo maximum).':'Enregistrement impossible. Vérifie le stockage ou choisis un JPEG ou PNG.')
 }finally{input.disabled=false}
});
async function removePhoto(id){
 try{await pictures.remove(id);$('modal').close();render();say('Photo personnelle retirée.')}
 catch{say('Impossible de retirer la photo.')}
}
