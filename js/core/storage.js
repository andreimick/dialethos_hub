/* Persistência em localStorage (prefixo dh_) e registro de auditoria */
const STORE_PREFIX='dh_',MAX_LOGS=500;
function load(key){try{const v=localStorage.getItem(STORE_PREFIX+key);return v===null?structuredClone(seed[key]):JSON.parse(v)}catch(e){return structuredClone(seed[key])}}
let db={};Object.keys(seed).forEach(k=>db[k]=load(k));
function save(k){try{localStorage.setItem(STORE_PREFIX+k,JSON.stringify(db[k]))}catch(e){toast('Não foi possível salvar no navegador.')}}
function saveAll(){Object.keys(seed).forEach(save)}
function log(action,entity,detail){
  db.logs.unshift({date:new Date().toLocaleString('pt-BR'),user:DH.user().name,action,entity,detail});
  if(db.logs.length>MAX_LOGS)db.logs.length=MAX_LOGS;
  save('logs');toast(action+(detail?' · '+detail:''));
}
