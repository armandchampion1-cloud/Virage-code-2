/* Persistance cloisonnée par profil : aucun secret ni synchronisation distante. */
(function(){
 const INDEX='virage-profiles-index-v1', LEGACY='virage-progress-v1'; let memory={};
 const defaults=()=>({stats:{answered:0,correct:0,byTheme:{},questionHistory:{}},errors:[],mockExams:[],xp:0,badges:[],preferences:{dark:false,sound:false},lastUsed:null});
 function storage(){try{const s=window.localStorage;const k='__virage_probe';s.setItem(k,'1');s.removeItem(k);return s}catch(e){return null}}
 function read(key){const s=storage();try{const raw=s?s.getItem(key):memory[key];return raw?JSON.parse(raw):null}catch(e){return null}}
 function write(key,val){const s=storage();if(s){try{s.setItem(key,JSON.stringify(val));return true}catch(e){memory[key]=JSON.stringify(val);return false}}memory[key]=JSON.stringify(val);return false}
 function getIndex(){const d=read(INDEX);return d&&Array.isArray(d.profiles)?d:{profiles:[],activeId:null}}
 function setIndex(x){return write(INDEX,x)}
 function key(id){return 'virage-profile-'+id+'-v1'}
 function normId(s){return String(s||'').trim().toLocaleLowerCase('fr')}
 function uid(){try{if(crypto&&crypto.randomUUID)return crypto.randomUUID()}catch(e){}return 'p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}
 function create(name,identifier){name=String(name||'').trim();identifier=String(identifier||'').trim();if(!name||!identifier)throw Error('Renseignez le pseudo et l’identifiant.');let ix=getIndex();if(ix.profiles.some(p=>normId(p.identifier)===normId(identifier)))throw Error('Cet identifiant existe déjà. Choisissez-en un autre.');const p={internalId:uid(),name,identifier,createdAt:new Date().toISOString()};ix.profiles.push(p);ix.activeId=p.internalId;setIndex(ix);write(key(p.internalId),defaults());return p}
 function profile(id){return getIndex().profiles.find(p=>p.internalId===id)||null}
 function activate(id){let ix=getIndex();if(!ix.profiles.some(p=>p.internalId===id))throw Error('Profil introuvable.');ix.activeId=id;setIndex(ix);let d=data(id);d.lastUsed=new Date().toISOString();write(key(id),d);return ix}
 function active(){return getIndex().activeId}
 function data(id=active()){const d=read(key(id));return d&&typeof d==='object'?Object.assign(defaults(),d):defaults()}
 function save(d,id=active()){return write(key(id),d)}
 function rename(id,name){const ix=getIndex(),p=ix.profiles.find(x=>x.internalId===id);if(!p)throw Error('Profil introuvable.');p.name=String(name||'').trim()||p.name;setIndex(ix);return p}
 function remove(id){const ix=getIndex();ix.profiles=ix.profiles.filter(p=>p.internalId!==id);if(ix.activeId===id)ix.activeId=ix.profiles[0]?.internalId||null;setIndex(ix);const s=storage();try{s&&s.removeItem(key(id))}catch(e){}}
 function exported(id){const p=profile(id);if(!p)throw Error('Profil introuvable.');return JSON.stringify({format:'virage-profile-v1',profile:p,data:data(id)},null,2)}
 function validateImport(obj){if(!obj||obj.format!=='virage-profile-v1'||!obj.profile||typeof obj.profile.name!=='string'||!obj.data||typeof obj.data!=='object'||!Array.isArray(obj.data.errors)||!obj.data.stats||typeof obj.data.stats!=='object')throw Error('Fichier de profil invalide ou incompatible.');return obj}
 function importNew(obj){validateImport(obj);const p=create(obj.profile.name,obj.profile.identifier+' (importé)');write(key(p.internalId),Object.assign(defaults(),obj.data));return p}
 function importOverwrite(id,obj){validateImport(obj);if(!profile(id))throw Error('Profil cible introuvable.');const d=Object.assign(defaults(),obj.data);write(key(id),d);return profile(id)}
 function inspectLegacy(){const raw=read(LEGACY);if(!raw||typeof raw!=='object')return null;return raw}
 function importLegacy(id){const raw=inspectLegacy();if(!raw)throw Error('Aucune donnée legacy lisible.');const d=data(id);const src=raw.stats||raw.progress||raw; if(src&&typeof src==='object'){if(Number.isFinite(src.xp))d.xp=Math.max(d.xp,src.xp);if(Array.isArray(src.errors))d.errors=src.errors.filter(x=>x&&typeof x==='object').slice(0,500);if(src.byTheme&&typeof src.byTheme==='object')d.stats.byTheme=src.byTheme; if(src.answered!=null&&Number.isFinite(src.answered))d.stats.answered=src.answered;if(src.correct!=null&&Number.isFinite(src.correct))d.stats.correct=src.correct;}save(d,id);return d}
 window.VirageProfiles={INDEX,LEGACY,defaults,getIndex,create,profile,activate,active,data,save,rename,remove,exported,validateImport,importNew,importOverwrite,inspectLegacy,importLegacy,normId,key,storageAvailable:()=>!!storage()};
})();
