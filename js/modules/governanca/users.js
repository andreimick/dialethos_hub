/* Governança › Usuários e permissões */
DH.register({id:'users',group:'Governança',icon:'♧',label:'Usuários e permissões',render:()=>{renderUsers()},
html:`<div class="pagehead"><div><div class="eyebrow">Governança e controle</div><h1>Usuários e permissões</h1><p class="sub">Perfis de acesso baseados em RBAC (Role-Based Access Control).</p></div><button class="btn" onclick="openUser()">＋ Novo usuário</button></div>
  <div class="rolegrid">
   <div class="role"><b>Administrador</b><small>Gerencia usuários, permissões e configurações do sistema.</small></div>
   <div class="role"><b>Equipe administrativa</b><small>Cadastra leads, valida distribuição, atualiza informações e acompanha propostas.</small></div>
   <div class="role"><b>Consultor comercial</b><small>Acessa leads atribuídos, consulta palestrantes, monta propostas e atualiza status.</small></div>
   <div class="role"><b>Gestor</b><small>Visualiza dashboards, indicadores e relatórios operacionais.</small></div>
  </div>
  <div class="card" style="margin-top:16px"><div class="toolbar"><h3>Usuários cadastrados</h3></div><div class="tablewrap"><table><thead><tr><th>Nome</th><th>E-mail</th><th>Perfil</th><th>Status</th></tr></thead><tbody id="userRows"></tbody></table></div></div>`});

function renderUsers(){$('#userRows').innerHTML=db.users.map(u=>`<tr><td><b>${esc(u.name)}</b></td><td>${esc(u.email)}</td><td>${esc(u.role)}</td><td>${pill(u.status)}</td></tr>`).join('')}
function openUser(){openModal('Novo usuário',[{name:'name',label:'Nome',required:true},{name:'email',label:'E-mail',type:'email',required:true},{name:'role',label:'Perfil',type:'select',options:['Administrador','Equipe administrativa','Consultor comercial','Gestor']}],d=>{db.users.push({...d,status:'Ativo'});save('users');log('Cadastrou usuário','Usuário',d.name);renderUsers()})}
