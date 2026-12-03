/*
 * Personagens que o jogador pode escolher no começo.
 * Além das profissões ligadas diretamente ao tema (atendimento, transporte,
 * indústria), entram as profissões dos 10 cursos com mais matrículas no
 * Brasil segundo o Censo da Educação Superior 2024 (Inep), de áreas diferentes.
 * "exposicao" vai de 0 a 1: quanto do trabalho dessa pessoa pode ser
 * feito por máquinas ou IA nos próximos anos. É uma estimativa simplificada,
 * baseada nos estudos citados em "fontes" (não é uma probabilidade real).
 */
(function (ESF) {
  'use strict';

  ESF.PROFILES = [
    {
      id: 'atendente',
      area: 'Atendimento',
      nome: 'Atendente de call center',
      idade: 24,
      resumo: 'Responde clientes de um banco por chat e telefone, em turnos de 6 horas.',
      exposicao: 0.75,
      porque: 'Tarefas de escritório e atendimento são as mais expostas à IA generativa, segundo a OIT. É também onde já existem casos reais de substituição.',
      fontes: ['ilo2025', 'klarna'],
      inicial: { renda: 35, seg: 55, qual: 35, bem: 55 }
    },
    {
      id: 'motorista',
      area: 'Transporte',
      nome: 'Motorista de caminhão',
      idade: 41,
      resumo: 'Faz rotas longas entre São Paulo e o Sul. Trabalha por conta própria há 15 anos.',
      exposicao: 0.45,
      porque: 'Caminhões autônomos já existem em minas e em poucas rodovias dos EUA, mas em estrada aberta a tecnologia ainda é limitada e cara. O risco é real, só que mais lento.',
      fontes: ['vale', 'aurora'],
      inicial: { renda: 45, seg: 60, qual: 30, bem: 50 }
    },
    {
      id: 'dev',
      area: 'Tecnologia (Sistemas de Informação, curso nº 5)',
      nome: 'Desenvolvedora júnior',
      idade: 23,
      resumo: 'Primeiro emprego numa empresa de software, depois de um curso técnico em TI.',
      exposicao: 0.6,
      porque: 'Programação está entre as tarefas mais expostas, e os primeiros sinais de queda de vagas aparecem justamente para iniciantes. Quem sabe usar IA bem também ganha produtividade.',
      fontes: ['canaries2025', 'duque2026'],
      inicial: { renda: 50, seg: 50, qual: 60, bem: 60 }
    },
    {
      id: 'operador',
      area: 'Indústria',
      nome: 'Operador de máquinas',
      idade: 35,
      resumo: 'Trabalha numa fábrica de autopeças em São Bernardo do Campo.',
      exposicao: 0.6,
      porque: 'Robôs industriais substituem tarefas de fábrica há décadas. Os estudos mostram perda de emprego e salário concentrada nas regiões industriais.',
      fontes: ['acemoglu2020'],
      inicial: { renda: 42, seg: 55, qual: 35, bem: 52 }
    },
    {
      id: 'enfermagem',
      area: 'Saúde (Enfermagem, curso nº 4)',
      nome: 'Técnica de enfermagem',
      idade: 29,
      resumo: 'Trabalha num hospital público e faz plantão extra numa clínica de idosos.',
      exposicao: 0.15,
      porque: 'Cuidado com pessoas tem baixa exposição à automação, e a demanda cresce com o envelhecimento da população. O desafio é outro: salário baixo e cansaço.',
      fontes: ['ilo2025', 'ibgeIdosos'],
      inicial: { renda: 40, seg: 75, qual: 50, bem: 45 }
    },
    {
      id: 'professor',
      nome: 'Professora do ensino fundamental',
      idade: 33,
      area: 'Educação (Pedagogia, curso nº 1 em matrículas)',
      resumo: 'Dá aula para o 3º ano numa escola municipal e corrige provas à noite.',
      exposicao: 0.25,
      porque: 'A IA ajuda a preparar aula e corrigir exercício, mas ensinar criança depende de presença, vínculo e cuidado. A profissão tende a mudar mais do que sumir.',
      fontes: ['ilo2025', 'inep2024'],
      inicial: { renda: 38, seg: 70, qual: 55, bem: 45 }
    },
    {
      id: 'administrativo',
      nome: 'Analista administrativo',
      idade: 27,
      area: 'Negócios (Administração, curso nº 2)',
      resumo: 'Cuida de planilhas, relatórios, compras e contratos numa empresa de médio porte.',
      exposicao: 0.7,
      porque: 'Tarefas de escritório estão entre as mais expostas à IA generativa, e no Brasil a exposição é maior em serviços financeiros e administrativos.',
      fontes: ['ilo2025', 'fgv2026'],
      inicial: { renda: 48, seg: 55, qual: 50, bem: 55 }
    },
    {
      id: 'advogado',
      nome: 'Advogada',
      idade: 30,
      area: 'Direito (curso nº 3)',
      resumo: 'Trabalha num escritório pequeno com causas trabalhistas e de consumidor.',
      exposicao: 0.45,
      porque: 'A IA já escreve petições e resume processos, o que ameaça mais o trabalho de quem está começando. Mas o advogado continua responsável pelo que assina, como lembra a OAB.',
      fontes: ['oab2024', 'canaries2025'],
      inicial: { renda: 50, seg: 50, qual: 60, bem: 50 }
    },
    {
      id: 'psicologo',
      nome: 'Psicólogo',
      idade: 31,
      area: 'Saúde mental (Psicologia, curso nº 6)',
      resumo: 'Atende num consultório e faz plantão num CAPS duas vezes por semana.',
      exposicao: 0.15,
      porque: 'Atendimento psicológico depende de vínculo e responsabilidade profissional, coisas que a máquina não assume. A IA aparece mais como concorrente barata para casos leves.',
      fontes: ['ilo2025', 'inep2024'],
      inicial: { renda: 45, seg: 60, qual: 65, bem: 55 }
    },
    {
      id: 'contador',
      nome: 'Contador',
      idade: 38,
      area: 'Finanças (Contabilidade, curso nº 7)',
      resumo: 'Tem um escritório de contabilidade com três funcionários e atende pequenas empresas.',
      exposicao: 0.65,
      porque: 'Boa parte da rotina contábil já é automatizada. Em 2026, quase 60% das declarações de imposto de renda já chegaram pré-preenchidas pela Receita.',
      fontes: ['receita2026', 'ilo2025'],
      inicial: { renda: 52, seg: 55, qual: 55, bem: 50 }
    },
    {
      id: 'edfisica',
      nome: 'Personal trainer',
      idade: 26,
      area: 'Esporte (Educação Física, curso nº 8)',
      resumo: 'Dá aula numa academia de bairro e atende alunos particulares de manhã cedo.',
      exposicao: 0.1,
      porque: 'Aplicativos montam treinos, mas acompanhar o aluno, corrigir postura e motivar continua sendo trabalho presencial.',
      fontes: ['ilo2025', 'inep2024'],
      inicial: { renda: 35, seg: 50, qual: 45, bem: 65 }
    },
    {
      id: 'medico',
      nome: 'Médica',
      idade: 34,
      area: 'Saúde (Medicina, curso nº 9)',
      resumo: 'Clínica geral num posto de saúde e plantonista num pronto-socorro.',
      exposicao: 0.25,
      porque: 'A IA ajuda a ler exames e organizar prontuários, mas diagnóstico e tratamento continuam sob responsabilidade do médico. A falta de médicos em várias regiões também protege a profissão.',
      fontes: ['ilo2025', 'pl2338'],
      inicial: { renda: 72, seg: 80, qual: 80, bem: 40 }
    },
    {
      id: 'fisio',
      nome: 'Fisioterapeuta',
      idade: 28,
      area: 'Reabilitação (Fisioterapia, curso nº 10)',
      resumo: 'Atende idosos numa clínica e faz atendimento domiciliar.',
      exposicao: 0.1,
      porque: 'Trabalho com as mãos e contato direto com o paciente tem baixíssima exposição à IA. E o envelhecimento da população aumenta a procura.',
      fontes: ['ilo2025', 'ibgeIdosos'],
      inicial: { renda: 42, seg: 65, qual: 55, bem: 55 }
    },
    {
      id: 'estudante',
      area: 'Ainda vai escolher',
      nome: 'Recém-formado no ensino médio',
      idade: 18,
      resumo: 'Acabou o ensino médio em 2025 e ainda não decidiu o que vai fazer.',
      exposicao: 0.5,
      escolheCaminho: true,
      porque: 'O risco depende do caminho que você escolher agora. É a única personagem que decide a própria profissão, entre 14 cursos técnicos e faculdades.',
      fontes: ['fgv2026'],
      inicial: { renda: 15, seg: 30, qual: 35, bem: 65 }
    }
  ];
})(window.ESF = window.ESF || {});
