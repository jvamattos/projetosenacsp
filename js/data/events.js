/*
 * Acontecimentos inesperados. Em cada espaço de evento, o jogo sorteia um
 * que ainda não apareceu e cuja condição é verdadeira para o estado atual.
 * "peso" aumenta a chance de sorteio.
 */
(function (ESF) {
  'use strict';

  ESF.EVENTS = [
    {
      id: 'nova-geracao',
      peso: 3,
      cond: function (s) { return s.ano <= 2033; },
      ator: 'mundo',
      papel: 'Notícia do dia.',
      titulo: 'Uma nova geração de agentes de IA',
      situacao: [
        'Uma empresa lança agentes de IA capazes de executar tarefas longas sozinhos: preencher sistemas, conferir documentos, responder e-mails, fazer compras.',
        'Empresas do mundo todo começam testes. Seu país precisa reagir.'
      ],
      opcoes: [
        {
          id: 'regras',
          texto: 'Exigir que empresas avisem quando um cliente está falando com IA e mantenham um humano responsável',
          efeitos: { aut: 2, coesao: 2, prod: 1 },
          perfil: { design: { efeitos: { seg: 4 }, texto: 'Com a regra de transparência, clientes passaram a valorizar trabalho assinado por gente. Isso te deu um respiro.' } },
          ritmo: { mult: 1.3, periodos: 1 },
          resultado: 'A tecnologia chegou do mesmo jeito, só que com regras de transparência. Algumas empresas reclamaram do custo extra, mas a confiança das pessoas aguentou melhor.',
          ganham: ['Consumidores', 'Trabalhadores que viram supervisores'],
          perdem: ['Empresas, com custo extra de conformidade'],
          realidade: { nivel: 'plausivel', texto: 'Agentes de IA já existem em versão inicial. O Marco Legal da IA, em discussão no Brasil, prevê supervisão humana para usos de alto risco.', fontes: ['pl2338', 'ilo2025'] }
        },
        {
          id: 'liberar',
          texto: 'Liberar geral para atrair investimento',
          efeitos: { aut: 4, prod: 3, coesao: -1 },
          ritmo: { mult: 1.6, periodos: 1 },
          perfil: { design: { efeitos: { seg: -14, renda: -6 }, texto: 'Os novos agentes passaram a gerar campanhas inteiras sozinhos. Metade dos seus clientes pequenos sumiu.' } },
          resultado: 'Empresas estrangeiras escolheram o país para testar seus agentes. A produtividade subiu, e a automação acelerou bem mais rápido do que a capacidade das pessoas de se adaptar.',
          ganham: ['Empresas de tecnologia', 'Investidores'],
          perdem: ['Trabalhadores de escritório'],
          realidade: { nivel: 'plausivel', texto: 'Países competem por investimento em IA. O FMI alerta que o ritmo de adoção pode ser maior do que a capacidade de adaptação dos trabalhadores.', fontes: ['imf2024'] }
        }
      ]
    },
    {
      id: 'erro-ia',
      peso: 2,
      cond: function (s) { return s.flags.callcenter === 'substituir' || s.world.aut > 38; },
      ator: 'governo',
      papel: 'Você trabalha na agência que regula bancos.',
      titulo: 'Um chatbot erra feio',
      situacao: [
        'O assistente de IA de um banco grande deu informações erradas sobre empréstimos para milhares de clientes. Muita gente pagou juros que não devia.',
        'O banco diz que "a IA errou sozinha".'
      ],
      opcoes: [
        {
          id: 'supervisao',
          texto: 'Responsabilizar o banco e exigir revisão humana em decisões financeiras',
          efeitos: { coesao: 3, aut: -1, adapt: 1 },
          perfil: {
            advogado: { efeitos: { renda: 8, seg: 10 }, texto: 'Choveu cliente no seu escritório: processos contra o banco e empresas querendo revisar o uso de IA para não passar pelo mesmo.' },
            direito: { efeitos: { renda: 8, seg: 10 }, texto: 'Abriu uma nova área no mercado: advogados que entendem de responsabilidade por IA. Você entrou nela.' }
          },
          resultado: 'O banco devolveu o dinheiro e contratou equipes para revisar decisões importantes. Isso criou vagas novas e deixou um recado para o setor inteiro: a empresa responde pelo que a máquina faz.',
          ganham: ['Clientes', 'Trabalhadores contratados para supervisão'],
          perdem: ['O banco'],
          realidade: { nivel: 'acontece', texto: 'Em 2024 a Air Canada foi condenada a pagar por um erro do seu chatbot. O tribunal recusou a tese de que o chatbot responderia por si.', fontes: ['aircanada', 'pl2338'] }
        },
        {
          id: 'multa',
          texto: 'Aplicar uma multa e deixar o banco seguir do jeito que estava',
          efeitos: { contas: 1, coesao: -2 },
          resultado: 'A multa saiu barata perto da economia que o banco teve com a IA. Nada mudou no processo, e a confiança das pessoas nos atendimentos automáticos caiu.',
          ganham: ['O banco'],
          perdem: ['Clientes'],
          realidade: { nivel: 'plausivel', texto: 'Quando a punição custa menos do que o ganho, a empresa tende a manter o comportamento.', fontes: ['aircanada'] }
        }
      ]
    },
    {
      id: 'data-centers',
      peso: 1.5,
      cond: function () { return true; },
      ator: 'governo',
      papel: 'Você trabalha no Ministério de Minas e Energia.',
      titulo: 'Data centers e a conta de luz',
      situacao: [
        'Grandes empresas querem construir data centers no país para rodar IA. Eles geram investimento, mas consomem energia como uma cidade inteira.',
        'Moradores de regiões próximas temem a conta de luz mais cara.'
      ],
      opcoes: [
        {
          id: 'renovavel',
          texto: 'Aprovar, mas exigindo que tragam energia renovável nova junto',
          efeitos: { prod: 2, contas: 1, coesao: 1 },
          perfil: { energia: { efeitos: { renda: 10, seg: 12 }, texto: 'Cada data center novo veio com um parque solar. Faltou técnico, e você foi disputado(a).' } },
          resultado: 'Parte dos projetos desistiu, outros vieram com parques solares e eólicos próprios. Menos investimento do que o esperado, sem pesar na conta de quem já estava aqui.',
          ganham: ['Consumidores de energia', 'O setor de renováveis'],
          perdem: ['Parte do investimento, que foi para outro país'],
          realidade: { nivel: 'acontece', texto: 'O consumo de eletricidade dos data centers deve mais que dobrar até 2030, segundo a Agência Internacional de Energia.', fontes: ['iea2025'] }
        },
        {
          id: 'liberar',
          texto: 'Liberar sem exigências para atrair o máximo de investimento',
          efeitos: { prod: 3, contas: 2, coesao: -3, aut: 1 },
          perfil: { energia: { efeitos: { renda: 5, seg: 5 }, texto: 'As obras de rede elétrica para os data centers garantiram trabalho para você por alguns anos.' } },
          resultado: 'O investimento veio, e com ele empregos na construção. Depois que os data centers ficaram prontos, sobraram poucas vagas e a conta de luz da região subiu.',
          ganham: ['Empresas de tecnologia', 'Empregos temporários na obra'],
          perdem: ['Moradores, na conta de luz'],
          realidade: { nivel: 'plausivel', texto: 'O impacto local na rede elétrica já é discutido em vários países. Data centers geram muitos empregos na obra e poucos depois de prontos.', fontes: ['iea2025'] }
        }
      ]
    },
    {
      id: 'juventude',
      peso: 2,
      cond: function (s) { return s.world.aut > 30; },
      ator: 'trabalhadores',
      papel: 'Você representa um movimento de jovens trabalhadores.',
      titulo: 'Cadê o primeiro emprego?',
      situacao: [
        'As vagas de entrada estão sumindo: as tarefas que os novatos faziam para aprender agora são feitas pela IA. Os jovens não conseguem experiência porque não conseguem o primeiro emprego.',
        'O governo abriu uma consulta pública.'
      ],
      opcoes: [
        {
          id: 'aprendizagem',
          texto: 'Defender cotas de aprendizagem em empresas que automatizam',
          efeitos: { adapt: 3, prod: -1, desig: -1 },
          perfil: { estudante: { efeitos: { seg: 8 }, texto: 'A cota abriu uma vaga de aprendiz para você na sua área.' } },
          resultado: 'Empresas que automatizam passaram a ter que formar jovens. Elas reclamaram do custo, mas o país manteve um caminho para quem está começando ganhar experiência.',
          ganham: ['Jovens no primeiro emprego'],
          perdem: ['Empresas, com custo de formação'],
          realidade: { nivel: 'acontece', texto: 'Os primeiros dados mostram que a IA atinge principalmente jovens em funções de entrada, nos EUA e no Brasil. O Brasil já tem lei de aprendizagem para jovens.', fontes: ['canaries2025', 'duque2026'] }
        },
        {
          id: 'mercado',
          texto: 'Deixar o mercado resolver',
          efeitos: { desig: 2, coesao: -2 },
          resultado: 'Os jovens com contatos e boa formação conseguiram se virar. Os outros foram para a informalidade ou para os aplicativos, e a frustração de uma geração inteira virou assunto político.',
          ganham: ['Empresas, no curto prazo'],
          perdem: ['Jovens sem contatos', 'A mobilidade social'],
          realidade: { nivel: 'acontece', texto: 'A queda de vagas de entrada em funções expostas à IA já aparece nos dados dos EUA.', fontes: ['canaries2025'] }
        }
      ]
    },
    {
      id: 'cuidadores',
      peso: function (s) { var k = ESF.Engine.perfilKeys(s); return ['enfermagem', 'fisio', 'psicologo', 'edfisica', 'medico'].some(function (x) { return k.indexOf(x) >= 0; }) ? 10 : 2; },
      cond: function (s) { return s.ano >= 2032; },
      ator: 'governo',
      papel: 'Você trabalha no Ministério da Saúde.',
      titulo: 'Falta gente para cuidar',
      situacao: [
        'O número de idosos cresce rápido e as famílias não dão conta. Clínicas e hospitais têm fila por cuidadores e técnicos de enfermagem.',
        'Uma empresa estrangeira oferece robôs de cuidado.'
      ],
      opcoes: [
        {
          id: 'formar',
          texto: 'Formar e contratar cuidadores, com salário melhor',
          efeitos: { des: -1, contas: -3, desig: -1, coesao: 2 },
          flags: { cuidado: true },
          perfil: {
            enfermagem: { efeitos: { renda: 10, seg: 10 }, texto: 'Sua profissão foi valorizada: piso maior e mais vagas.' },
            cuidado: { efeitos: { renda: 10, seg: 10 }, texto: 'Sua profissão foi valorizada: piso maior e mais vagas.' },
            fisio: { efeitos: { renda: 10, seg: 10 }, texto: 'Reabilitação de idosos virou prioridade. Você foi contratado(a) pela rede pública com salário melhor.' },
            psicologo: { efeitos: { renda: 6, seg: 8 }, texto: 'O plano incluiu apoio psicológico para cuidadores e famílias. Mais vagas na sua área.' },
            edfisica: { efeitos: { renda: 6, seg: 8 }, texto: 'Programas de atividade física para idosos se espalharam pelos bairros, e você virou instrutor(a) de um deles.' },
            medico: { efeitos: { bem: 6 }, texto: 'Com mais cuidadores e técnicos, os plantões ficaram um pouco menos sobrecarregados.' }
          },
          resultado: 'O cuidado virou uma das maiores fontes de emprego do país, absorvendo muita gente que tinha perdido trabalho em outras áreas. Custou caro e exigiu formação rápida.',
          ganham: ['Idosos e famílias', 'Trabalhadores que migraram para o cuidado'],
          perdem: ['As contas públicas'],
          realidade: { nivel: 'acontece', texto: 'O Brasil envelhece rápido e aprovou em 2024 a Política Nacional de Cuidados. Cuidado é uma das áreas com menor exposição à automação.', fontes: ['lei15069', 'ibgeIdosos', 'ilo2025'] }
        },
        {
          id: 'robos',
          texto: 'Comprar robôs de cuidado em grande escala',
          efeitos: { aut: 2, contas: -2, coesao: -2 },
          resultado: 'Os robôs ajudaram em tarefas como levantar pacientes e lembrar remédios. Mas o cuidado continuou precisando de gente, e muitas famílias rejeitaram a ideia de deixar os pais com uma máquina.',
          ganham: ['Fabricantes estrangeiros de robôs'],
          perdem: ['Idosos que precisavam de atenção humana'],
          realidade: { nivel: 'especulacao', texto: 'Existem robôs de apoio em testes, mas nenhum país substituiu cuidadores em grande escala. O cuidado tem pouca exposição à automação justamente por depender de contato humano.', fontes: ['ilo2025'] }
        }
      ]
    },
    {
      id: 'crise-global',
      peso: 1.2,
      cond: function (s) { return s.ano >= 2032; },
      ator: 'governo',
      papel: 'Você está na equipe econômica do governo.',
      titulo: 'Crise econômica mundial',
      situacao: [
        'Uma crise financeira começou em outro continente e se espalhou. Exportações caem, empresas cancelam investimentos.',
        'Nada a ver com IA, mas o desemprego vai subir de qualquer jeito.'
      ],
      efeitosEntrada: { des: 1.5, contas: -3 },
      opcoes: [
        {
          id: 'gastar',
          texto: 'Gastar para segurar empregos: obras públicas e crédito',
          efeitos: { des: -1, contas: -4, coesao: 1 },
          resultado: 'O desemprego subiu menos do que poderia. A dívida aumentou, e isso vai limitar o que dá para fazer nos próximos anos.',
          ganham: ['Trabalhadores que mantiveram o emprego'],
          perdem: ['As contas públicas'],
          realidade: { nivel: 'acontece', texto: 'Crises econômicas sem relação com tecnologia acontecem e afetam o emprego. No Brasil, a pandemia levou o desemprego a quase 15% em 2021.', fontes: ['ibge2025'] }
        },
        {
          id: 'segurar',
          texto: 'Segurar os gastos e esperar passar',
          efeitos: { des: 0.5, contas: 1, coesao: -2 },
          resultado: 'As contas ficaram protegidas, mas a crise durou mais e as empresas aproveitaram o momento para cortar e automatizar ao mesmo tempo.',
          ganham: ['As contas públicas'],
          perdem: ['Trabalhadores demitidos na crise'],
          realidade: { nivel: 'plausivel', texto: 'Em crises, empresas costumam reorganizar processos e acelerar mudanças que já estavam planejadas.', fontes: ['imf2024'] }
        }
      ]
    },
    {
      id: 'novas-profissoes',
      peso: 2,
      cond: function (s) { return s.world.adapt >= 48; },
      ator: 'educacao',
      papel: 'Você trabalha no Ministério da Educação.',
      titulo: 'Profissões que não existiam',
      situacao: [
        'Começam a aparecer funções novas: auditor de algoritmos, técnico de manutenção de robôs, especialista em dados de saúde, instrutor de IA para pequenas empresas.',
        'Ninguém sabe ainda que diploma essas pessoas deveriam ter.'
      ],
      opcoes: [
        {
          id: 'certificar',
          texto: 'Criar certificações rápidas junto com as empresas',
          efeitos: { des: -1, adapt: 3 },
          resultado: 'As novas profissões ganharam nome, curso e porta de entrada. Muita gente que tinha perdido emprego encontrou um caminho de volta.',
          ganham: ['Trabalhadores em transição', 'Empresas que precisavam de gente'],
          perdem: ['Quase ninguém, além do custo de organizar'],
          realidade: { nivel: 'acontece', texto: 'Cerca de 6 em cada 10 empregos dos EUA em 2018 eram de tipos que não existiam em 1940. Empresas esperam criar 170 milhões de vagas até 2030.', fontes: ['autor2024', 'wef2025'] }
        },
        {
          id: 'esperar',
          texto: 'Esperar o mercado definir as regras',
          efeitos: { des: -0.5, desig: 1 },
          resultado: 'As vagas novas existiram, mas foram para quem já tinha diploma e contatos. Quem vinha de funções automatizadas teve mais dificuldade para entrar.',
          ganham: ['Quem já tinha formação alta'],
          perdem: ['Trabalhadores que tentavam mudar de área'],
          realidade: { nivel: 'acontece', texto: 'Desde 1980, as novas ocupações nos EUA surgiram principalmente em funções de alta qualificação e em serviços mal pagos.', fontes: ['autor2024'] }
        }
      ]
    },
    {
      id: 'protestos',
      peso: 4,
      cond: function (s) { return s.world.coesao < 42 || s.world.des > 11; },
      ator: 'governo',
      papel: 'Você é governador(a) de um estado industrial.',
      titulo: 'Protestos nas ruas',
      situacao: [
        'Manifestações contra o desemprego e a automação tomaram as capitais. Fábricas e centros de distribuição foram bloqueados.',
        'A pressão é para uma resposta rápida.'
      ],
      opcoes: [
        {
          id: 'dialogo',
          texto: 'Abrir uma mesa de negociação com movimentos, empresas e sindicatos',
          efeitos: { coesao: 4, contas: -2, adapt: 1 },
          resultado: 'Demorou, mas saiu um plano regional com frentes de trabalho e cursos. Não resolveu tudo, mas baixou a tensão.',
          ganham: ['Trabalhadores das regiões atingidas'],
          perdem: ['As contas do estado'],
          realidade: { nivel: 'acontece', texto: 'Quando os custos da automação se concentram em algumas regiões, a reação política costuma vir dessas regiões.', fontes: ['acemoglu2020'] }
        },
        {
          id: 'endurecer',
          texto: 'Endurecer e esperar a onda passar',
          efeitos: { coesao: -4 },
          depois: [{ periodos: 1, efeitos: { coesao: -3, prod: -1 }, texto: 'Consequência de endurecer: os protestos voltaram mais fortes e empresas adiaram investimentos por causa da instabilidade.' }],
          resultado: 'Os bloqueios acabaram, mas o problema que gerou os protestos continuou lá.',
          ganham: ['Ninguém, no médio prazo'],
          perdem: ['A confiança nas instituições'],
          realidade: { nivel: 'plausivel', texto: 'Ignorar perdas concentradas tende a aumentar a desconfiança e a instabilidade.', fontes: ['imf2024'] }
        }
      ]
    },
    {
      id: 'escritorios',
      peso: function (s) { var k = ESF.Engine.perfilKeys(s); return ['contador', 'advogado', 'administrativo'].some(function (x) { return k.indexOf(x) >= 0; }) ? 10 : 2; },
      cond: function (s) { return s.world.aut > 26; },
      ator: 'empresa',
      papel: 'Você é sócio(a) de um escritório que faz contabilidade e serviços jurídicos para pequenas empresas.',
      titulo: 'A IA chega aos escritórios',
      situacao: [
        'Um software novo faz em minutos o que a equipe júnior fazia em dias: conferir notas, preencher obrigações fiscais, revisar contratos simples.',
        'Os clientes já perguntam por que ainda pagam o mesmo preço.'
      ],
      opcoes: [
        {
          id: 'cortar-juniores',
          texto: 'Automatizar as rotinas e não contratar mais assistentes nem estagiários',
          efeitos: { aut: 3, prod: 2, desig: 2 },
          perfil: {
            administrativo: { efeitos: { seg: -12 }, texto: 'Outras empresas fizeram o mesmo com o administrativo. Sua área encolheu.' },
            contador: { efeitos: { renda: 6, seg: -6 }, texto: 'Você ganhou margem, mas os clientes perceberam que o serviço básico ficou barato e começaram a fazer sozinhos.' },
            advogado: { efeitos: { seg: -8 }, texto: 'Os escritórios grandes cortaram vagas de entrada. Ficou mais difícil para quem está começando.' },
            direito: { efeitos: { seg: -10 }, texto: 'Os estágios que você estava disputando simplesmente sumiram.' }
          },
          resultado: 'O lucro subiu rápido. O problema aparece depois: sem juniores, ninguém aprende o ofício, e daqui a dez anos vai faltar gente experiente para os casos difíceis.',
          ganham: ['Sócios do escritório', 'Clientes, com serviço mais barato'],
          perdem: ['Jovens que precisavam do primeiro emprego', 'O próprio setor, no longo prazo'],
          realidade: { nivel: 'acontece', texto: 'Quase 60% das declarações de imposto de renda de 2026 já chegaram pré-preenchidas, e os primeiros cortes ligados à IA aparecem justamente em vagas de entrada.', fontes: ['receita2026', 'canaries2025'] }
        },
        {
          id: 'consultoria',
          texto: 'Automatizar as rotinas e treinar a equipe para virar consultoria',
          efeitos: { aut: 2, prod: 2, adapt: 2 },
          perfil: {
            administrativo: { efeitos: { qual: 8, seg: 4 }, texto: 'Na sua empresa, o administrativo passou a analisar números em vez de digitar. Você aprendeu coisa nova.' },
            contador: { efeitos: { qual: 10, seg: 8 }, texto: 'Você deixou de vender guia de imposto e passou a vender planejamento. Menos clientes, mas mais fiéis.' },
            advogado: { efeitos: { qual: 8, seg: 6 }, texto: 'Você usa IA para o rascunho e gasta o tempo em estratégia e atendimento. Seus clientes perceberam a diferença.' }
          },
          resultado: 'A equipe ficou do mesmo tamanho, mas fazendo outro trabalho: análise, orientação, negociação. Exigiu investimento em curso e alguns meses de faturamento menor.',
          ganham: ['A equipe, que se requalificou', 'Clientes que precisam de orientação'],
          perdem: ['O lucro no curto prazo'],
          realidade: { nivel: 'acontece', texto: 'Usar IA como apoio e manter o profissional responsável é o que a OAB recomenda. Na contabilidade, a automação da Receita já empurra o setor para consultoria.', fontes: ['oab2024', 'receita2026'] }
        }
      ]
    }
  ];
})(window.ESF = window.ESF || {});
