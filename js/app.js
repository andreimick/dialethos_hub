/* Inicialização: relógio, módulos, rota inicial e redesenho responsivo */
$('#today').textContent=new Date().toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'});
DH.mount();
$('#importFile').addEventListener('change',e=>{importBackup(e.target.files[0]);e.target.value=''});
window.addEventListener('hashchange',()=>DH.show(location.hash.slice(1)));
window.addEventListener('resize',debounce(()=>{const p=DH.pages[DH.current];if(p?.redraw)p.render()}));
DH.show(location.hash.slice(1)||'dashboard');
