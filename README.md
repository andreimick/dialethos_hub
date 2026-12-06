# Dialethos Hub

Protótipo funcional de um sistema de apoio à operação comercial da **Dialethos Eventos**, agência de intermediação de palestrantes para eventos corporativos. O Hub atua de forma **complementar ao CRM** já utilizado pela empresa: centraliza leads, propostas e valores de palestrantes, mantém histórico e oferece indicadores à gestão.

> Projeto de Conclusão de Graduação (PCG) · Sistemas de Informação · Universidade Católica de Santos · 2026

![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?logo=javascript&logoColor=black)
![Sem dependências](https://img.shields.io/badge/depend%C3%AAncias-nenhuma-16a36a)

<!-- Adicione aqui uma captura de tela: ![Dashboard](docs/dashboard.png) -->

## Sumário

- [Problema e solução](#problema-e-solução)
- [Funcionalidades](#funcionalidades)
- [Como executar](#como-executar)
- [Perfis de acesso](#perfis-de-acesso)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como adicionar um módulo](#como-adicionar-um-módulo)
- [Persistência e backup](#persistência-e-backup)
- [Limitações do protótipo](#limitações-do-protótipo)
- [Roadmap](#roadmap)
- [Autores](#autores)

## Problema e solução

Hoje a operação comercial depende de CRM, e-mail e Telegram. A modelagem AS IS do PCG identificou os principais gargalos:

- informações descentralizadas, sem ponto único de consulta;
- valores de palestrantes atualizados manualmente, sem histórico;
- distribuição de leads feita por mensagens informais;
- ausência de indicadores gerenciais centralizados.

O Dialethos Hub propõe o processo TO BE: leads cadastrados e distribuídos de forma formal, valores com histórico rastreável, propostas com status controlado, templates de e-mail e dashboard operacional. A regra central é que **uma atualização de valor nunca sobrescreve o registro anterior**.

## Funcionalidades

| Categoria | Módulo | O que faz |
|---|---|---|
| Visão geral | Dashboard | KPIs, pipeline de propostas, leads por consultor e atividade recente |
| Operação comercial | Leads e distribuição | Cadastro de leads e atribuição a consultores |
| | Palestrantes e valores | Cadastro, busca e histórico de valores com origem e usuário |
| | Propostas | Ciclo de vida: em negociação, aguardando retorno, fechada, perdida e encerrada |
| | Templates de e-mail | Modelos padronizados com cópia rápida |
| Gestão do projeto | Quadro Kanban | Cartões por sprint com arrastar e soltar e limites WIP |
| | Sprints e cronograma | 5 sprints, 15 semanas, 105 pontos |
| | Processos AS IS / TO BE | Comparação entre o processo atual e o proposto |
| Governança | Requisitos | 21 requisitos funcionais e 14 não funcionais |
| | Usuários e permissões | Perfis de acesso (RBAC) |
| | Logs e auditoria | Registro de ações com exportação em CSV |
| | Arquitetura e dados | Três camadas, entidades do modelo de dados e segurança |

## Como executar

Não há build nem dependências. Basta clonar e abrir no navegador:

```bash
git clone https://github.com/<seu-usuario>/dialethos-hub.git
cd dialethos-hub
# abra index.html com duplo clique, ou sirva a pasta:
python3 -m http.server 8000   # opcional, depois acesse http://localhost:8000
```

Para gerar uma versão em **arquivo único** (útil para enviar por e-mail ou hospedar):

```bash
python3 tools/build_bundle.py   # gera dist/dialethos-hub.bundle.html
```

## Perfis de acesso

O seletor **Perfil** no topo da tela alterna entre os papéis definidos no PCG e mostra apenas as páginas permitidas a cada um.

| Perfil | Páginas disponíveis |
|---|---|
| Administrador | Todas |
| Equipe administrativa | Dashboard, leads, palestrantes, propostas, templates e logs |
| Consultor comercial | Dashboard, leads, palestrantes, propostas e templates |
| Gestor | Dashboard, kanban, cronograma, processos, requisitos, logs e arquitetura |

As permissões ficam em `DH.profiles`, em `js/core/registry.js`.

## Estrutura do projeto

```
dialethos-hub/
├── index.html                  casco da página e ordem de carregamento dos scripts
├── css/
│   ├── base.css                variáveis, reset e tipografia
│   ├── layout.css              sidebar, topbar, grids e seções
│   ├── components.css          cards, botões, tabelas, modal e toast
│   ├── pages.css               estilos específicos (kanban, sprints, processos…)
│   └── responsive.css          regras para telas menores
├── js/
│   ├── core/
│   │   ├── utils.js            $, $$, money, esc, pill, toast, download
│   │   ├── data.js             dados iniciais (seed) e lista de consultores
│   │   ├── storage.js          banco em memória, localStorage e log de auditoria
│   │   ├── modal.js            openModal(título, campos, aoSalvar)
│   │   ├── charts.js           gráficos em canvas
│   │   ├── registry.js         registro de módulos, menu, rotas e perfis (RBAC)
│   │   └── backup.js           exportar, importar e restaurar dados
│   ├── modules/
│   │   ├── visao-geral/        dashboard
│   │   ├── comercial/          leads · speakers · proposals · templates
│   │   ├── projeto/            kanban · roadmap · process
│   │   └── governanca/         requirements · users · logs · architecture
│   └── app.js                  inicialização
├── tools/build_bundle.py       gerador do arquivo único
└── dist/                       saída do bundle
```

## Como adicionar um módulo

1. Crie o arquivo, por exemplo `js/modules/comercial/consultants.js`:

   ```js
   DH.register({
     id: 'consultants',
     group: 'Operação comercial',
     icon: '☺',
     label: 'Consultores',
     html: `<div class="pagehead"><h1>Consultores</h1></div><div class="card" id="consultantList"></div>`,
     render: () => renderConsultants()
   });

   function renderConsultants() {
     $('#consultantList').innerHTML = CONSULTANTS.map(esc).join('<br>');
   }
   ```

2. Inclua a tag `<script src="js/modules/comercial/consultants.js"></script>` em `index.html`, antes de `js/app.js`.
3. Libere a página para os perfis desejados em `DH.profiles` (`js/core/registry.js`).

Menu, seção e rota (`#consultants`) são criados automaticamente.

## Persistência e backup

Os dados ficam no `localStorage` do navegador, com o prefixo `dh_`. No menu lateral:

- **Exportar backup**: baixa um JSON com todos os dados;
- **Importar backup**: restaura a partir de um JSON exportado pelo Hub;
- **Restaurar exemplo**: volta aos dados iniciais, com confirmação digitada.

## Limitações do protótipo

- Não há servidor nem banco de dados: os dados existem só no navegador de quem usa.
- O controle de perfis é feito na interface e **não** é segurança real. Autenticação e autorização precisam ser implementadas no back-end.
- Não há integração com o CRM, o site institucional ou envio real de e-mails.
- A descrição individual das 20 atividades do backlog não consta no material de planejamento; as atividades do quadro foram derivadas das metas das sprints.

## Roadmap

Conforme o planejamento híbrido (Kanban + Sprints) do PCG:

| Sprint | Semanas | Meta |
|---|---|---|
| 1 | 1 a 3 | Fundação: requisitos validados, banco e arquitetura |
| 2 | 4 a 6 | Acesso RBAC, cadastros e histórico de valores |
| 3 | 7 a 9 | Distribuição de leads, propostas e templates |
| 4 | 10 a 12 | Dashboard, logs de auditoria e estudo de integração com o CRM |
| 5 | 13 a 15 | Testes, homologação, implantação e relatório final |

Próximos passos naturais: API REST com banco relacional, autenticação real, integração com o CRM e envio de e-mails por template.

## Autores

- Andrei Mick Larangeira
- Gabriel Henrique Damasceno
- Gustavo Nogueira Miranda Guedes

Orientadores: Claudia Maria Sodero Salles, Fernando Campos de Macedo, Ana Lucia Pegetti e Guilherme Passos de Souza.

## Licença

Projeto acadêmico. Defina a licença antes de publicar (por exemplo, adicionando um arquivo `LICENSE`).
