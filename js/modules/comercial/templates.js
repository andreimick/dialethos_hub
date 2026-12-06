/* Operação comercial › Templates de e-mail */
DH.register({id:'templates',group:'Operação comercial',icon:'✉',label:'Templates de e-mail',render:()=>{renderTemplates()},
html:`<div class="pagehead"><div><div class="eyebrow">Comunicação padronizada</div><h1>Templates de e-mail</h1><p class="sub">Modelos reutilizáveis para apoiar a comunicação comercial.</p></div><button class="btn" onclick="openTemplate()">＋ Novo template</button></div>
  <div class="grid two" id="templateCards"></div>`});

function renderTemplates(){$('#templateCards').innerHTML=db.templates.map(t=>`<div class="card"><h3>${esc(t.title)}</h3><p class="muted">Assunto: ${esc(t.subject)}</p><pre style="white-space:pre-wrap;font:12px/1.6 inherit;background:#f7f9fc;padding:12px;border-radius:8px">${esc(t.body)}</pre><button class="btn secondary small" onclick="copyTemplate(${t.id})">Copiar texto</button></div>`).join('')}
function openTemplate(){openModal('Novo template',[{name:'title',label:'Nome do template',required:true},{name:'subject',label:'Assunto',required:true},{name:'body',label:'Conteúdo',type:'textarea',full:true,required:true}],d=>{db.templates.push({...d,id:Date.now()});save('templates');log('Criou template','E-mail',d.title);renderTemplates()})}
function copyTemplate(id){let t=db.templates.find(x=>x.id===id);navigator.clipboard?.writeText('Assunto: '+t.subject+'\\n\\n'+t.body);alert('Texto do template copiado (se permitido pelo navegador).')}
