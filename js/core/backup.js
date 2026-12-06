/* Backup, restauração e dados de exemplo (atende RNF12) */
function exportBackup(){
  const payload={app:'dialethos-hub',version:1,exportedAt:new Date().toISOString(),data:db};
  download('dialethos-backup-'+new Date().toISOString().slice(0,10)+'.json',new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
  log('Exportou backup','Sistema','JSON');
}
function importBackup(file){
  if(!file)return;
  const r=new FileReader();
  r.onload=()=>{try{
    const d=JSON.parse(r.result).data;
    if(!d||Object.keys(seed).some(k=>!Array.isArray(d[k])))throw new Error('formato');
    Object.keys(seed).forEach(k=>db[k]=d[k]);saveAll();log('Importou backup','Sistema',file.name);DH.refresh();
  }catch(e){toast('Arquivo inválido: use um backup exportado pelo Dialethos Hub.')}};
  r.readAsText(file);
}
function resetData(){
  openModal('Restaurar dados de exemplo',[{name:'c',label:'Isto apaga os dados atuais. Digite RESTAURAR para confirmar.',required:true,full:true}],d=>{
    if(d.c.trim().toUpperCase()!=='RESTAURAR')return toast('Confirmação incorreta. Nada foi alterado.');
    Object.keys(seed).forEach(k=>db[k]=structuredClone(seed[k]));saveAll();log('Restaurou dados de exemplo','Sistema','');DH.refresh();
  });
}
