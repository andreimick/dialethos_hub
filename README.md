# Dialethos Hub — protótipo modular

Abra `index.html` no navegador (duplo clique, sem servidor). Para um arquivo único: `python3 tools/build_bundle.py` → `dist/dialethos-hub.bundle.html`.

## Estrutura
```
index.html                 casco da página (sidebar, topbar, modal) e ordem dos scripts
css/    base · layout · components · pages · responsive
js/core/
  utils.js      $, $$, money, esc, pill, toast, download, debounce
  data.js       dados iniciais (seed) e lista CONSULTANTS
  storage.js    db, load/save (localStorage "dh_*"), log() de auditoria
  modal.js      openModal(título, campos, aoSalvar) — Esc e clique fora fecham
  charts.js     gráficos em canvas
  registry.js   DH.register, menu, rotas (#página) e perfis de acesso (RBAC)
  backup.js     exportar / importar backup JSON, restaurar exemplo
js/modules/
  visao-geral/  dashboard
  comercial/    leads · speakers · proposals · templates
  projeto/      kanban · roadmap · process
  governanca/   requirements · users · logs · architecture
js/app.js       inicialização
tools/build_bundle.py
```

## Adicionar um módulo (ex.: Consultores)
1. Crie `js/modules/comercial/consultants.js` com
   `DH.register({id:'consultants',group:'Operação comercial',icon:'☺',label:'Consultores',html:`<div class="pagehead">…</div>`,render:()=>renderConsultants()})` e a função `renderConsultants()`.
2. Inclua o `<script>` em `index.html`, antes de `js/app.js`.
3. Libere a página para os perfis desejados em `DH.profiles` (`registry.js`).
Menu, seção e rota `#consultants` são criados automaticamente.

## Melhorias em relação ao arquivo original
- Código dividido por categoria; menu e seções gerados pelo registro de módulos.
- Perfis de acesso (Administrador, Equipe administrativa, Consultor, Gestor) controlam as páginas visíveis. É controle de interface, não segurança real.
- Rota por hash (`#kanban`): recarregar mantém a página.
- Log registra o usuário do perfil ativo e mostra aviso na tela; limite de 500 registros.
- Backup/restauração em JSON (RNF12) e restauração dos dados de exemplo com confirmação.
- Correções: valores dos campos do modal agora são escapados; select do modal respeita o valor atual; exportação CSV de logs gerava `\n` literal em vez de quebra de linha; consultores centralizados em `CONSULTANTS`.
