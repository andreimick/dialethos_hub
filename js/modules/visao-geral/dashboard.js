/* Visão geral › Dashboard */
DH.register({id:'dashboard',group:'Visão geral',icon:'▦',label:'Dashboard',redraw:true,render:()=>{renderDashboard()},
html:`<div class="pagehead"><div><div class="eyebrow">Visão executiva</div><h1>Dashboard operacional</h1><p class="sub">Acompanhamento da operação comercial em um só lugar.</p></div><button class="btn" onclick="go('leads');openLead()">＋ Novo lead</button></div>
  <div class="grid stats">
   <div class="card stat"><div><div class="label">Leads cadastrados</div><div class="num" id="kLeads">0</div><div class="hint">Demandas registradas</div></div><div class="symbol">◎</div></div>
   <div class="card stat"><div><div class="label">Propostas em andamento</div><div class="num" id="kOpen">0</div><div class="hint">Negociação e aguardando</div></div><div class="symbol">▤</div></div>
   <div class="card stat"><div><div class="label">Propostas fechadas</div><div class="num" id="kWon">0</div><div class="hint">Status fechada</div></div><div class="symbol">✓</div></div>
   <div class="card stat"><div><div class="label">Palestrantes cadastrados</div><div class="num" id="kSpeakers">0</div><div class="hint">Base operacional</div></div><div class="symbol">♙</div></div>
  </div>
  <div class="grid two">
   <div class="card"><h3>Pipeline de propostas</h3><div class="muted">Distribuição por status atual</div><div class="chartbox"><canvas id="pipelineChart"></canvas></div><div class="legend"><span><i class="dot" style="background:#2563eb"></i>Negociação</span><span><i class="dot" style="background:#e6a23c"></i>Aguardando</span><span><i class="dot" style="background:#16a36a"></i>Fechada</span><span><i class="dot" style="background:#d84b55"></i>Perdida</span><span><i class="dot" style="background:#9aa8ba"></i>Encerrada</span></div></div>
   <div class="card"><h3>Leads por consultor</h3><div class="muted">Responsáveis pelas demandas</div><div class="chartbox"><canvas id="consultantChart"></canvas></div></div>
  </div>
  <div class="grid two" style="margin-top:16px">
   <div class="card"><h3>Atividade recente</h3><div id="recentLogs"></div></div>
   <div class="card"><h3>Visão rápida do projeto</h3><div class="grid three" style="margin-top:16px">
    <div><div class="label muted">Atividades</div><div class="num" style="font-size:23px">20</div></div><div><div class="label muted">Pontos</div><div class="num" style="font-size:23px">105</div></div><div><div class="label muted">Duração</div><div class="num" style="font-size:23px">15 sem.</div></div></div>
    <div class="progress"><span style="width:27.6%"></span></div><p class="footnote">29 pontos entregues no quadro de referência; 105 pontos planejados no roadmap. Progresso demonstrativo do planejamento.</p><button class="btn secondary small" onclick="go('roadmap')">Ver cronograma →</button>
   </div>
  </div>`});

function renderDashboard(){ $('#kLeads').textContent=db.leads.length;$('#kOpen').textContent=db.proposals.filter(p=>['Em negociação','Aguardando retorno'].includes(p.status)).length;$('#kWon').textContent=db.proposals.filter(p=>p.status==='Fechada').length;$('#kSpeakers').textContent=db.speakers.length;let statuses=['Em negociação','Aguardando retorno','Fechada','Perdida','Encerrada'];chart('pipelineChart',statuses, statuses.map(s=>db.proposals.filter(p=>p.status===s).length),['#2563eb','#e6a23c','#16a36a','#d84b55','#9aa8ba'],'doughnut');let names=['Marina Costa','Rafael Lima','André Souza'];chart('consultantChart',['Marina','Rafael','André'],names.map(n=>db.leads.filter(l=>l.consultant===n).length),['#2563eb','#14b8c8','#8064cf']);$('#recentLogs').innerHTML=db.logs.slice(0,5).map(l=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)"><b>${esc(l.action)}</b><div class="muted">${esc(l.entity)} • ${esc(l.date)}</div></div>`).join('')||'<div class="empty">As atividades realizadas aparecerão aqui.</div>'}
