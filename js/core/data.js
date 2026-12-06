/* Dados iniciais (seed). Alterados pelo usuário, ficam no localStorage com prefixo dh_ */
const CONSULTANTS=['Marina Costa','Rafael Lima','André Souza'];
const seed={
 leads:[
 {id:1,client:'Empresa Horizonte',company:'Horizonte S.A.',topic:'Liderança e inovação',date:'2026-12-18',consultant:'Marina Costa',status:'Em atendimento'},
 {id:2,client:'Carlos Mendes',company:'Grupo Atlas',topic:'Transformação digital',date:'2027-01-22',consultant:'Rafael Lima',status:'Em atendimento'},
 {id:3,client:'Fernanda Alves',company:'Nexa Corp.',topic:'Cultura organizacional',date:'2027-02-10',consultant:'André Souza',status:'Aguardando'},
 {id:4,client:'Juliana Prado',company:'Vértice',topic:'Vendas e experiência',date:'2027-03-05',consultant:'Marina Costa',status:'Em atendimento'}
 ],
 speakers:[
 {id:1,name:'Ana Beatriz',topic:'Liderança',value:18000,date:'2026-11-15',origin:'Assessoria'},
 {id:2,name:'Ricardo Torres',topic:'Inovação e tecnologia',value:22000,date:'2026-10-28',origin:'E-mail'},
 {id:3,name:'Mariana Lopes',topic:'Cultura organizacional',value:15000,date:'2026-11-03',origin:'Assessoria'}
 ],
 values:[
 {speaker:'Ana Beatriz',value:18000,date:'2026-11-15',origin:'Assessoria',user:'Equipe administrativa'},
 {speaker:'Ricardo Torres',value:22000,date:'2026-10-28',origin:'E-mail',user:'Equipe administrativa'},
 {speaker:'Mariana Lopes',value:15000,date:'2026-11-03',origin:'Assessoria',user:'Equipe administrativa'}
 ],
 proposals:[
 {id:1,client:'Empresa Horizonte',speaker:'Ana Beatriz',consultant:'Marina Costa',value:18000,status:'Em negociação'},
 {id:2,client:'Grupo Atlas',speaker:'Ricardo Torres',consultant:'Rafael Lima',value:22000,status:'Aguardando retorno'},
 {id:3,client:'Nexa Corp.',speaker:'Mariana Lopes',consultant:'André Souza',value:15000,status:'Fechada'},
 {id:4,client:'Vértice',speaker:'Ana Beatriz',consultant:'Marina Costa',value:18000,status:'Perdida'}
 ],
 templates:[
 {id:1,title:'Envio de proposta comercial',subject:'Proposta de palestra | {{empresa}}',body:'Olá, {{cliente}}!\\n\\nConforme nossa conversa, encaminhamos a proposta para o evento {{evento}}.\\n\\nFicamos à disposição para esclarecer dúvidas.\\n\\nAtenciosamente,\\nEquipe Dialethos.'},
 {id:2,title:'Solicitação de atualização à assessoria',subject:'Atualização de valor e disponibilidade | {{palestrante}}',body:'Olá!\\n\\nPoderiam confirmar o valor vigente e a disponibilidade de {{palestrante}} para o evento em {{data}}?\\n\\nObrigado,\\nEquipe Dialethos.'}
 ],
 tasks:[
 {id:1,title:'Validar requisitos',sprint:1,points:3,status:'Em andamento',owner:'Andrei'},
 {id:2,title:'Modelo lógico e banco',sprint:1,points:5,status:'A fazer',owner:'Gabriel'},
 {id:3,title:'Arquitetura em três camadas',sprint:1,points:3,status:'A fazer',owner:'Gustavo'},
 {id:4,title:'Mapeamento AS IS / TO BE',sprint:1,points:3,status:'Concluído',owner:'Equipe'},
 {id:5,title:'Acesso RBAC e usuários',sprint:2,points:8,status:'Backlog',owner:'Equipe'},
 {id:6,title:'Cadastro e histórico de valores',sprint:2,points:8,status:'Backlog',owner:'Equipe'},
 {id:7,title:'Cadastros operacionais',sprint:2,points:5,status:'Backlog',owner:'Equipe'},
 {id:8,title:'Testes de acesso',sprint:2,points:5,status:'Backlog',owner:'Equipe'},
 {id:9,title:'Distribuição de leads',sprint:3,points:8,status:'Backlog',owner:'Equipe'},
 {id:10,title:'Gestão de propostas',sprint:3,points:8,status:'Backlog',owner:'Equipe'},
 {id:11,title:'Templates de e-mail',sprint:3,points:4,status:'Backlog',owner:'Equipe'},
 {id:12,title:'Notificações',sprint:3,points:4,status:'Backlog',owner:'Equipe'},
 {id:13,title:'Dashboard e indicadores',sprint:4,points:8,status:'Backlog',owner:'Equipe'},
 {id:14,title:'Logs de auditoria',sprint:4,points:5,status:'Backlog',owner:'Equipe'},
 {id:15,title:'Estudo de integração CRM',sprint:4,points:4,status:'Backlog',owner:'Equipe'},
 {id:16,title:'Segurança e backup',sprint:4,points:3,status:'Backlog',owner:'Equipe'},
 {id:17,title:'Testes integrados',sprint:5,points:5,status:'Backlog',owner:'Equipe'},
 {id:18,title:'Homologação',sprint:5,points:5,status:'Backlog',owner:'Equipe'},
 {id:19,title:'Implantação',sprint:5,points:6,status:'Backlog',owner:'Equipe'},
 {id:20,title:'Relatório final',sprint:5,points:5,status:'Backlog',owner:'Equipe'}
 ],
 users:[
 {name:'Andrei Mick',email:'andrei@dialethos.local',role:'Administrador',status:'Ativo'},
 {name:'Gabriel Damasceno',email:'gabriel@dialethos.local',role:'Equipe administrativa',status:'Ativo'},
 {name:'Gustavo Guedes',email:'gustavo@dialethos.local',role:'Consultor comercial',status:'Ativo'}
 ],
 logs:[]
};
