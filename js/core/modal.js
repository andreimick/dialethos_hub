/* Modal de formulário reutilizável: openModal(título, campos, aoSalvar) */
let lastFocus=null;
function fieldHTML(f){
  const req=f.required?'required':'',v=esc(f.value??'');
  const ctl=f.type==='select'
    ?`<select name="${f.name}" ${req}>${f.options.map(o=>`<option ${o===f.value?'selected':''}>${esc(o)}</option>`).join('')}</select>`
    :f.type==='textarea'?`<textarea name="${f.name}" ${req}>${v}</textarea>`
    :`<input name="${f.name}" type="${f.type||'text'}" value="${v}" placeholder="${esc(f.placeholder||'')}" ${req}>`;
  return `<div class="field ${f.full?'full':''}"><label>${esc(f.label)}</label>${ctl}</div>`;
}
function openModal(title,fields,submit){
  lastFocus=document.activeElement;
  $('#modalTitle').textContent=title;
  $('#modalFields').innerHTML=fields.map(fieldHTML).join('');
  $('#modal').classList.add('open');
  $('#modalForm').onsubmit=e=>{e.preventDefault();submit(Object.fromEntries(new FormData(e.target).entries()));closeModal()};
  $('#modalFields').querySelector('input,select,textarea')?.focus();
}
function closeModal(){$('#modal').classList.remove('open');lastFocus?.focus?.()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#modal').classList.contains('open'))closeModal()});
$('#modal').addEventListener('mousedown',e=>{if(e.target.id==='modal')closeModal()});
