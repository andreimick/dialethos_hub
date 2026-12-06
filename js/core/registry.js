/* Registro de módulos, perfis de acesso (RBAC) e roteador.
   Cada módulo chama DH.register({id,group,icon,label,html,render}) e ganha menu, seção e rota. */
const DH={
  pages:{},order:[],current:null,
  profiles:{
    'Administrador':{name:'Andrei Mick',initials:'AM',pages:'*'},
    'Equipe administrativa':{name:'Gabriel Damasceno',initials:'GD',pages:['dashboard','leads','speakers','proposals','templates','logs']},
    'Consultor comercial':{name:'Gustavo Guedes',initials:'GG',pages:['dashboard','leads','speakers','proposals','templates']},
    'Gestor':{name:'Gestão Comercial',initials:'GC',pages:['dashboard','kanban','roadmap','process','requirements','logs','architecture']}
  },
  profile:(()=>{try{return localStorage.getItem(STORE_PREFIX+'profile')||'Administrador'}catch(e){return 'Administrador'}})(),
  user(){return this.profiles[this.profile]||this.profiles['Administrador']},
  can(id){const p=this.user().pages;return p==='*'||p.includes(id)},
  register(p){this.pages[p.id]=p;this.order.push(p.id)},
  mount(){
    $('#views').innerHTML=this.order.map(id=>`<section class="section" id="${id}">${this.pages[id].html}</section>`).join('');
    $('#profile').innerHTML=Object.keys(this.profiles).map(r=>`<option ${r===this.profile?'selected':''}>${r}</option>`).join('');
    $('#profile').onchange=e=>this.setProfile(e.target.value);
    this.buildNav();
  },
  buildNav(){
    let html='',group=null;
    this.order.filter(id=>this.can(id)).forEach(id=>{const p=this.pages[id];
      if(p.group!==group){group=p.group;html+=`<div class="navlabel">${group}</div>`}
      html+=`<button data-page="${id}" class="${id===this.current?'active':''}"><span class="ico">${p.icon}</span>${p.label}</button>`});
    $('#nav').innerHTML=html;
    $$('#nav button').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
    $('#avatar').textContent=this.user().initials;$('#avatar').title=this.user().name;
  },
  setProfile(r){
    this.profile=r;try{localStorage.setItem(STORE_PREFIX+'profile',r)}catch(e){}
    this.buildNav();if(!this.can(this.current))go('dashboard');else this.refresh();
    toast('Perfil ativo: '+r);
  },
  refresh(){this.show(this.current||'dashboard')},
  show(id){
    if(!this.pages[id]||!this.can(id))id='dashboard';
    this.current=id;
    $$('.section').forEach(x=>x.classList.toggle('active',x.id===id));
    $$('#nav button').forEach(x=>x.classList.toggle('active',x.dataset.page===id));
    $('#crumb').textContent=this.pages[id].label;$('#sidebar').classList.remove('show');
    this.pages[id].render?.();
  }
};
function go(id){history.replaceState(null,'','#'+id);DH.show(id)}
