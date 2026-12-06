/* Utilitários de DOM e formatação */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function money(v){return Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function pill(s){let c=({'Fechada':'green','Em negociação':'blue','Aguardando retorno':'amber','Aguardando':'amber','Perdida':'red','Encerrada':'','Concluído':'green','Em andamento':'blue','Em revisão':'purple'})[s]||'';return `<span class="pill ${c}">${esc(s)}</span>`}
function toast(msg){let t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
function download(name,blob){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}
function debounce(fn,ms=150){let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms)}}
