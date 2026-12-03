/*
 * Capítulos do jogo: as decisões principais, em ordem.
 *
 * Chaves de efeito
 *   País:   des (desemprego, em pontos percentuais), aut (automação), prod (produtividade),
 *           desig (desigualdade), coesao (coesão social), contas (contas públicas),
 *           adapt (qualificação da força de trabalho)
 *   Pessoa: renda, seg (segurança no emprego), qual (qualificação), bem (bem-estar)
 *
 * Campos de uma opção
 *   efeitos   efeito imediato
 *   ritmo     muda a velocidade com que a tecnologia avança sozinha {mult, periodos}
 *   flags     marcas que outras partes do jogo consultam
 *   perfil    efeito extra para a personagem do jogador, por id de perfil
 *   depois    consequências que aparecem em períodos futuros
 *   ganham / perdem   quem sai ganhando e quem sai perdendo
 *   realidade nível: 'acontece' | 'plausivel' | 'especulacao', explicação e fontes
 */
(function (ESF) {
  'use strict';

  ESF.CHAPTERS = {

    /* ---------------------------------------------------------- 2026 */
    caminho: {
      ano: 2026,
      ator: 'voce',
      papel: 'Você tem 18 anos e acabou o ensino médio.',
      titulo: 'Que caminho seguir?',
      situacao: [
        'Todo mundo tem uma opinião: a tia diz que "computação dá dinheiro", um amigo já está fazendo entregas de moto, a escola técnica do bairro abriu inscrições.',
        'Você sabe que a IA está mudando o trabalho, mas ninguém sabe dizer direito como vai estar daqui a dez anos.',
        'São 14 caminhos possíveis, de cursos técnicos de dois anos até Medicina. Quanto mais longo o curso, mais tempo você fica sem renda, e mais preparado(a) chega.'
      ],
      opcoes: [
        {
          id: 'cuidado',
          curto: 'Técnico em enfermagem',
          texto: 'Curso técnico em enfermagem',
          efeitos: { qual: 15, renda: -5, bem: -3 },
          pessoa: { ocupacao: 'Técnico(a) de enfermagem', exposicao: 0.15, formadoEm: 2029 },
          resultado: 'Dois anos de curso e estágio em hospital. O salário inicial não é alto, mas vaga não falta: o país está envelhecendo e alguém precisa cuidar das pessoas.',
          ganham: ['Você, em segurança no emprego', 'Hospitais e clínicas com falta de pessoal'],
          perdem: ['Sua renda nos primeiros anos', 'Seu tempo livre: plantões são puxados'],
          realidade: {
            nivel: 'acontece',
            texto: 'Ocupações de cuidado têm baixa exposição à IA e a população idosa cresce rápido no Brasil.',
            fontes: ['ilo2025', 'ibgeIdosos']
          }
        },
        {
          id: 'computacao',
          curto: 'Computação',
          texto: 'Faculdade de computação',
          efeitos: { qual: 22, renda: -10, bem: -5 },
          pessoa: { ocupacao: 'Desenvolvedor(a) de software', exposicao: 0.55, formadoEm: 2030 },
          resultado: 'Quatro anos de faculdade. Você aprende a programar já usando IA, o que ajuda e atrapalha: o mercado para iniciantes ficou mais difícil, mas quem entende de sistemas continua sendo procurado.',
          ganham: ['Você, no longo prazo, se continuar estudando'],
          perdem: ['Sua renda durante a faculdade', 'Sua tranquilidade: as vagas de entrada estão encolhendo'],
          realidade: {
            nivel: 'acontece',
            texto: 'Vagas de entrada em programação caíram em ocupações expostas à IA, segundo dados dos EUA. No Brasil os primeiros sinais apontam o mesmo para jovens.',
            fontes: ['canaries2025', 'duque2026']
          }
        },
        {
          id: 'trabalhar',
          curto: 'Trabalhar já',
          texto: 'Começar a trabalhar já, no atendimento de uma loja',
          efeitos: { renda: 15, qual: -3, bem: 3 },
          pessoa: { ocupacao: 'Atendente de loja', exposicao: 0.65 },
          resultado: 'Dinheiro no bolso desde o primeiro mês. O problema é que boa parte do atendimento ao cliente é justamente o que a IA faz melhor e mais barato.',
          ganham: ['Você, agora: renda imediata', 'Sua família, que precisava da ajuda'],
          perdem: ['Você, depois: função bem exposta à automação'],
          realidade: {
            nivel: 'acontece',
            texto: 'Funções administrativas e de atendimento são as mais expostas à IA generativa.',
            fontes: ['ilo2025', 'fgv2026']
          }
        },
        {
          id: 'direito',
          texto: 'Faculdade de Direito',
          efeitos: { qual: 20, renda: -10, bem: -4 },
          pessoa: { ocupacao: 'Advogado(a)', exposicao: 0.45, formadoEm: 2031 },
          resultado: 'É o terceiro curso com mais alunos no país, então a concorrência é grande. A IA já faz pesquisa de leis e rascunho de petição, justamente o trabalho que os estagiários faziam para aprender.',
          ganham: ['Você, se souber usar a IA a seu favor'],
          perdem: ['Sua renda nos anos de faculdade', 'Estágios de entrada, que estão diminuindo'],
          realidade: {
            nivel: 'acontece',
            texto: 'Direito está entre os três cursos com mais matrículas no Brasil. A OAB já criou regras para uso de IA generativa por advogados.',
            fontes: ['inep2024', 'oab2024']
          }
        },
        {
          id: 'pedagogia',
          texto: 'Licenciatura em Pedagogia',
          efeitos: { qual: 15, renda: -5 },
          pessoa: { ocupacao: 'Professor(a) do ensino fundamental', exposicao: 0.25, formadoEm: 2030 },
          resultado: 'É o curso com mais alunos do Brasil. O salário não é dos maiores, mas ensinar criança é uma das tarefas mais difíceis de automatizar.',
          ganham: ['Você, em estabilidade', 'Escolas que precisam de professores'],
          perdem: ['Sua renda, que tende a ser modesta'],
          realidade: {
            nivel: 'acontece',
            texto: 'Pedagogia é o curso com mais matrículas no país. Ensino com crianças tem exposição baixa à IA, que entra mais como ferramenta de apoio.',
            fontes: ['inep2024', 'ilo2025']
          }
        },
        {
          id: 'administracao',
          texto: 'Faculdade de Administração',
          efeitos: { qual: 18, renda: -6 },
          pessoa: { ocupacao: 'Analista administrativo(a)', exposicao: 0.65, formadoEm: 2030 },
          resultado: 'É o segundo curso com mais alunos do Brasil, então você vai disputar vaga com muita gente. E boa parte das tarefas de escritório que um recém-formado faz é exatamente o que a IA já faz bem: relatório, planilha, e-mail.',
          ganham: ['Você, se for para gestão de pessoas ou negociação'],
          perdem: ['Você, se ficar só nas tarefas de rotina'],
          realidade: {
            nivel: 'acontece',
            texto: 'Administração é o segundo curso com mais matrículas, e tarefas administrativas estão entre as mais expostas à IA generativa.',
            fontes: ['inep2024', 'ilo2025']
          }
        },
        {
          id: 'contabeis',
          texto: 'Faculdade de Ciências Contábeis',
          efeitos: { qual: 18, renda: -6 },
          pessoa: { ocupacao: 'Contador(a)', exposicao: 0.6, formadoEm: 2030 },
          resultado: 'Contabilidade sempre teve vaga. O que mudou é o tipo de trabalho: a parte de preencher e conferir está sendo automatizada, e o que sobra é interpretar números e orientar clientes.',
          ganham: ['Você, se virar consultor(a)'],
          perdem: ['Você, se só fizer escrituração'],
          realidade: {
            nivel: 'acontece',
            texto: 'Em 2026, quase 60% das declarações de imposto de renda já chegaram pré-preenchidas pela Receita.',
            fontes: ['receita2026', 'inep2024']
          }
        },
        {
          id: 'psicologia',
          texto: 'Faculdade de Psicologia',
          efeitos: { qual: 20, renda: -10, bem: -3 },
          pessoa: { ocupacao: 'Psicólogo(a)', exposicao: 0.15, formadoEm: 2031 },
          resultado: 'Cinco anos de faculdade e estágio. É uma profissão em que a máquina tem pouca chance de substituir, mas o começo de carreira costuma ser financeiramente apertado.',
          ganham: ['Você, em estabilidade no longo prazo'],
          perdem: ['Sua renda nos primeiros anos'],
          realidade: {
            nivel: 'acontece',
            texto: 'Psicologia está entre os 10 cursos com mais alunos. Atendimento clínico depende de vínculo e tem baixa exposição à automação.',
            fontes: ['inep2024', 'ilo2025']
          }
        },
        {
          id: 'medicina',
          curto: 'Medicina',
          texto: 'Faculdade de Medicina (passou no vestibular!)',
          efeitos: { qual: 25, renda: -12, bem: -8 },
          pessoa: { ocupacao: 'Médico(a)', exposicao: 0.25, formadoEm: 2032 },
          resultado: 'Seis anos de faculdade, muito estudo e quase nenhuma renda até a formatura. Depois, é uma das profissões mais seguras do país. A IA vai estar no seu trabalho, mas como ferramenta.',
          ganham: ['Você, depois de formado(a)'],
          perdem: ['Seu tempo, sua renda e seu sono durante seis anos'],
          realidade: {
            nivel: 'acontece',
            texto: 'Medicina está entre os 10 cursos com mais alunos. A IA ajuda em exames e prontuários, mas a responsabilidade pelo diagnóstico continua sendo do médico.',
            fontes: ['inep2024', 'ilo2025']
          }
        },
        {
          id: 'fisioterapia',
          texto: 'Faculdade de Fisioterapia',
          efeitos: { qual: 18, renda: -8 },
          pessoa: { ocupacao: 'Fisioterapeuta', exposicao: 0.1, formadoEm: 2030 },
          resultado: 'Uma das profissões menos expostas à automação: o trabalho é com as mãos e com o paciente. Com o país envelhecendo, a procura tende a crescer.',
          ganham: ['Você, em segurança no emprego'],
          perdem: ['Sua renda durante a faculdade'],
          realidade: {
            nivel: 'acontece',
            texto: 'Fisioterapia é o 10º curso com mais alunos, e a população idosa cresce rápido no Brasil.',
            fontes: ['inep2024', 'ibgeIdosos']
          }
        },
        {
          id: 'educacaofisica',
          texto: 'Faculdade de Educação Física',
          efeitos: { qual: 15, renda: -5, bem: 3 },
          pessoa: { ocupacao: 'Profissional de educação física', exposicao: 0.1, formadoEm: 2029 },
          resultado: 'Aplicativo de treino existe, mas não corrige postura nem motiva aluno. O desafio da área é outro: salário baixo no começo e muita gente se formando.',
          ganham: ['Você, em estabilidade', 'Seu bem-estar'],
          perdem: ['Sua renda no início da carreira'],
          realidade: {
            nivel: 'acontece',
            texto: 'Educação Física é o 8º curso com mais alunos e é uma área de baixa exposição à IA.',
            fontes: ['inep2024', 'ilo2025']
          }
        },
        {
          id: 'design',
          texto: 'Faculdade de Design Gráfico',
          efeitos: { qual: 18, renda: -8, bem: 2 },
          pessoa: { ocupacao: 'Designer gráfico', exposicao: 0.6, formadoEm: 2030 },
          resultado: 'Você gosta de criar, e a área é bonita. Só que os geradores de imagem ficaram muito bons, muito rápido, e os trabalhos mais simples (post, banner, logotipo barato) estão sumindo.',
          ganham: ['Você, se usar IA como ferramenta e investir em ideia e direção de arte'],
          perdem: ['Você, se competir em preço com a máquina'],
          realidade: {
            nivel: 'acontece',
            texto: 'A OIT aponta que a capacidade da IA de gerar imagem e vídeo aumentou o potencial de automação dessas tarefas.',
            fontes: ['ilo2025']
          }
        },
        {
          id: 'energia',
          curto: 'Técnico em energia solar',
          texto: 'Curso técnico em energia solar e eletrotécnica',
          efeitos: { qual: 16, renda: -4 },
          pessoa: { ocupacao: 'Técnico(a) em energia solar', exposicao: 0.2, formadoEm: 2029 },
          resultado: 'Um curso curto ligado a uma área que cresce: painéis solares, redes elétricas, e os próprios data centers, que precisam de muita energia. Trabalho de campo, difícil de automatizar.',
          ganham: ['Você, se a transição energética andar'],
          perdem: ['Você, se o setor desacelerar'],
          realidade: {
            nivel: 'plausivel',
            texto: 'A transição energética está entre as tendências que mais devem criar vagas até 2030, e a demanda de energia dos data centers vai mais que dobrar.',
            fontes: ['wef2025', 'iea2025']
          }
        },
        {
          id: 'manutencao',
          curto: 'Técnico em mecatrônica',
          texto: 'Curso técnico em mecatrônica (manutenção de robôs e máquinas)',
          efeitos: { qual: 18, renda: -5 },
          pessoa: { ocupacao: 'Técnico(a) em mecatrônica', exposicao: 0.25, formadoEm: 2029 },
          resultado: 'Você aposta em trabalhar com as máquinas em vez de competir com elas. Quanto mais a indústria automatiza, mais gente ela precisa para instalar, ajustar e consertar.',
          ganham: ['Você, se a automação avançar', 'Indústrias que precisam de técnicos'],
          perdem: ['Sua renda durante o curso'],
          realidade: {
            nivel: 'plausivel',
            texto: 'Novas tarefas costumam surgir junto com novas tecnologias. Mas quanto vai sobrar para técnicos depende de quanto o país vai automatizar.',
            fontes: ['autor2024', 'wef2025']
          }
        }
      ]
    },

    atendimento: {
      ano: 2026,
      ator: 'empresa',
      papel: 'Você é diretor(a) de operações da Conecta, uma central de atendimento com 2.000 atendentes (empresa fictícia).',
      titulo: 'A IA chegou na central',
      situacao: [
        'Um fornecedor oferece agentes de IA que respondem sozinhos boa parte dos chamados simples: segunda via, troca de senha, status de pedido. O custo por atendimento cai muito.',
        'Os concorrentes estão de olho no que você vai fazer. O que a Conecta decidir vai virar referência para o setor.'
      ],
      opcoes: [
        {
          id: 'substituir',
          texto: 'Substituir a maior parte da equipe pela IA em um ano',
          efeitos: { aut: 7, prod: 4, desig: 3, coesao: -3 },
          flags: { callcenter: 'substituir' },
          perfil: {
            atendente: { efeitos: { seg: -40 }, texto: 'A central onde você trabalha seguiu o mesmo caminho. Seu nome está na lista de demissões.' },
            trabalhar: { efeitos: { seg: -15 }, texto: 'A loja onde você trabalha passou a usar o mesmo tipo de chatbot. Metade da equipe de atendimento foi cortada.' },
            administrativo: { efeitos: { seg: -12 }, texto: 'Na sua empresa, a diretoria viu o resultado e começou a testar IA também no administrativo: relatórios, compras e cobranças.' }
          },
          depois: [{
            periodos: 2,
            efeitos: { prod: -2, coesao: -1 },
            texto: 'Consequência da Conecta em 2026: clientes com problemas complicados reclamaram da IA, uma empresa foi condenada por informação errada do chatbot e parte do setor voltou a contratar humanos, agora como terceirizados e ganhando menos.'
          }],
          resultado: 'O custo despencou e o lucro subiu no primeiro ano. Os chamados simples ficaram mais rápidos. Só que 1.400 pessoas perderam o emprego de uma vez, quase todas jovens e mulheres, e as outras centrais copiaram a ideia.',
          ganham: ['Acionistas e a empresa, no curto prazo', 'Clientes com dúvidas simples'],
          perdem: ['Atendentes, principalmente iniciantes', 'Clientes com problemas complicados'],
          realidade: {
            nivel: 'acontece',
            texto: 'A Klarna fez algo parecido em 2024 e em 2025 admitiu que a qualidade caiu e voltou a contratar pessoas. Empresas também já respondem na Justiça pelo que o chatbot fala.',
            fontes: ['klarna', 'aircanada', 'ilo2025']
          }
        },
        {
          id: 'assistente',
          texto: 'Usar a IA como assistente dos atendentes, sem demitir',
          efeitos: { aut: 3, prod: 3, adapt: 3, desig: -1 },
          flags: { callcenter: 'assistente' },
          perfil: {
            atendente: { efeitos: { qual: 10, seg: 5 }, texto: 'Na sua central fizeram o mesmo. Você aprendeu a usar o assistente e passou a resolver mais chamados por hora.' }
          },
          resultado: 'Cada atendente passou a resolver mais chamados, e os novatos aprenderam muito mais rápido porque a IA sugeria o que os melhores colegas fariam. O lucro cresceu menos do que com a substituição, mas ninguém foi para a rua.',
          ganham: ['Atendentes, principalmente os novatos', 'Clientes, com atendimento melhor'],
          perdem: ['A margem de lucro, que sobe menos', 'A empresa, se um concorrente cobrar mais barato'],
          realidade: {
            nivel: 'acontece',
            texto: 'Um estudo com cerca de 5 mil atendentes mediu 14% mais chamados resolvidos por hora, e 34% entre os novatos.',
            fontes: ['brynjolfsson2025']
          }
        },
        {
          id: 'adiar',
          texto: 'Esperar a tecnologia amadurecer antes de mexer em qualquer coisa',
          efeitos: { prod: -1 },
          flags: { callcenter: 'adiar' },
          depois: [{
            periodos: 2,
            efeitos: { aut: 4, coesao: -2 },
            perfil: { atendente: { efeitos: { seg: -20 }, texto: 'A Conecta perdeu contratos para concorrentes mais baratos e cortou de uma vez o que não cortou antes. Sua central foi uma das atingidas.' } },
            texto: 'Consequência da Conecta em 2026: concorrentes mais baratos tomaram clientes. A empresa encolheu e demitiu tudo de uma vez, sem tempo para preparar ninguém.'
          }],
          resultado: 'Nada mudou no primeiro ano, o que parece bom. Mas esperar não para a tecnologia: o setor andou sem você e a decisão difícil só foi adiada.',
          ganham: ['Atendentes, por enquanto'],
          perdem: ['A empresa, que perde competitividade', 'Atendentes, mais tarde, sem preparo'],
          realidade: {
            nivel: 'plausivel',
            texto: 'Tecnologias novas costumam se espalhar devagar, ao longo de anos. Mas quem fica muito para trás perde mercado. É um padrão comum, não um caso específico.',
            fontes: ['yale2025']
          }
        }
      ]
    },

    /* ---------------------------------------------------------- 2027 */
    resposta: {
      ano: 2027,
      ator: 'governo',
      papel: 'Você faz parte da equipe do Ministério do Trabalho.',
      titulo: 'O primeiro plano do governo',
      situacao: [
        'As notícias de demissões por IA em centrais de atendimento e bancos viraram assunto nacional. Ainda assim, o desemprego geral continua baixo.',
        'O orçamento só comporta uma prioridade grande neste ano.'
      ],
      opcoes: [
        {
          id: 'requalificacao',
          texto: 'Programa nacional de requalificação com empresas e escolas técnicas',
          efeitos: { contas: -5, adapt: 4, desig: -1 },
          flags: { requalificacao: true },
          perfil: {
            professor: { efeitos: { renda: 6, qual: 5 }, texto: 'Você foi chamada para dar aulas no programa à noite. Mais trabalho, mas também mais renda e formação.' },
            pedagogia: { efeitos: { renda: 6, qual: 5 }, texto: 'O programa abriu vagas de monitor para quem estuda Pedagogia. Você conseguiu uma.' }
          },
          depois: [{
            periodos: 1,
            efeitos: { adapt: 6 },
            texto: 'Consequência do programa de 2027: as primeiras turmas se formaram e boa parte foi contratada pelas empresas parceiras.'
          }],
          resultado: 'O programa só funciona porque os cursos são feitos junto com empresas que têm vaga de verdade, com bolsa para o aluno conseguir estudar. Custa caro e demora: o resultado só aparece daqui a uns anos.',
          ganham: ['Trabalhadores que conseguem fazer o curso', 'Empresas que precisavam de técnicos'],
          perdem: ['As contas públicas', 'Quem trabalha em escala 6x1 e não tem tempo de estudar'],
          realidade: {
            nivel: 'acontece',
            texto: 'Programas de formação ligados a setores com vaga aumentaram a renda dos participantes entre 14% e 39%. Cursos genéricos, sem contato com empregadores, funcionam bem menos.',
            fontes: ['jpal2022', 'wef2025']
          }
        },
        {
          id: 'imposto-robos',
          texto: 'Cortar os incentivos fiscais para quem automatiza (o chamado "imposto sobre robôs")',
          efeitos: { contas: 4, prod: -3 },
          ritmo: { mult: 0.5, periodos: 3 },
          flags: { impostoRobos: true },
          resultado: 'As empresas passaram a pensar duas vezes antes de automatizar e o governo arrecadou mais. Por outro lado, parte da indústria ficou menos competitiva e alguns investimentos foram para outros países.',
          ganham: ['O caixa do governo', 'Trabalhadores de setores que automatizaram mais devagar'],
          perdem: ['Indústrias que competem com o exterior', 'Consumidores, com produtos um pouco mais caros'],
          realidade: {
            nivel: 'acontece',
            texto: 'A Coreia do Sul fez isso em 2017-2018 e a instalação de robôs caiu cerca de 28% em relação ao Japão. Um imposto direto sobre robôs nunca foi adotado por nenhum país.',
            fontes: ['korea2017', 'itif2026']
          }
        },
        {
          id: 'mercado',
          texto: 'Não intervir: o mercado se ajusta sozinho',
          efeitos: { contas: 1 },
          depois: [{
            periodos: 1,
            efeitos: { desig: 3, coesao: -3 },
            texto: 'Consequência de não intervir em 2027: quem perdeu o emprego na primeira onda ficou sem apoio. Muitos foram para trabalhos piores ou para a informalidade, e a revolta cresceu nas regiões mais atingidas.'
          }],
          resultado: 'O governo economizou e as empresas tiveram liberdade total. Novos empregos de fato apareceram, mas em outras cidades, pedindo outras habilidades, para outras pessoas.',
          ganham: ['As contas públicas, no curto prazo', 'Empresas que automatizaram'],
          perdem: ['Trabalhadores demitidos, principalmente os mais velhos', 'Regiões dependentes das funções automatizadas'],
          realidade: {
            nivel: 'acontece',
            texto: 'Já aconteceu em ondas anteriores: nos EUA, a chegada dos robôs industriais reduziu emprego e salário com força em algumas regiões, mesmo com a economia crescendo no geral.',
            fontes: ['acemoglu2020', 'autor2024']
          }
        }
      ]
    },

    /* ---------------------------------------------------------- 2029 */
    voce1: {
      ano: 2029,
      ator: 'voce',
      titulo: 'Seu trabalho mudou',
      variantes: [
        {
          cond: 'estudando',
          papel: 'Você ainda está na faculdade, estudando para ser {ocupacao}.',
          situacao: [
            'Metade da turma usa IA para fazer trabalho, a outra metade acha que isso é trapaça. Os professores também não chegaram a um acordo.',
            'Você precisa decidir como usar os anos que faltam até a formatura.'
          ],
          opcoes: [
            {
              id: 'estudar-ia',
              texto: 'Aprender a usar IA como ferramenta da sua futura profissão',
              efeitos: { qual: 14, bem: -4 },
              escalaExposicao: { seg: 14 },
              resultado: 'Você aprendeu a usar IA para pesquisar e revisar, sem deixar ela pensar por você. Vai chegar no mercado sabendo coisas que muita gente formada antes não sabe.',
              ganham: ['Você, na hora de procurar emprego'],
              perdem: ['Algumas horas de descanso'],
              realidade: { nivel: 'acontece', texto: 'Saber trabalhar com IA está entre as habilidades que mais crescem na procura dos empregadores.', fontes: ['wef2025'] }
            },
            {
              id: 'estagio',
              texto: 'Fazer estágio desde já, mesmo atrasando um pouco o curso',
              efeitos: { qual: 8, renda: 8, bem: -6, seg: 10 },
              resultado: 'O estágio é justamente o tipo de vaga que a IA mais ameaça, então conseguir um agora vale ouro: você aprende o ofício na prática e já conhece gente da área.',
              ganham: ['Você, em experiência e contatos'],
              perdem: ['Seu tempo livre'],
              realidade: { nivel: 'acontece', texto: 'Os primeiros efeitos da IA aparecem em vagas de entrada e em jovens, nos EUA e no Brasil.', fontes: ['canaries2025', 'duque2026'] }
            },
            {
              id: 'so-estudar',
              texto: 'Focar só nas aulas e deixar o mercado para depois da formatura',
              efeitos: { qual: 6, bem: 5 },
              escalaExposicaoDepois: { periodos: 1, efeitos: { seg: -14 }, texto: 'Consequência de 2029: você se formou sem experiência, num mercado com menos vagas de entrada.' },
              resultado: 'Notas boas e mais tranquilidade. O risco é chegar na formatura sem experiência, num mercado que está cortando justamente as vagas para iniciantes.',
              ganham: ['Seu bem-estar agora'],
              perdem: ['Você, se sua área for muito exposta à automação'],
              realidade: { nivel: 'plausivel', texto: 'A dificuldade de conseguir o primeiro emprego em áreas expostas à IA já aparece nos dados, mas varia muito por profissão.', fontes: ['canaries2025'] }
            }
          ]
        },
        {
          cond: 'todos',
          papel: 'Você é {ocupacao}.',
          situacao: [
            'A automação já faz parte da sua rotina. Algumas tarefas sumiram, outras apareceram. Colegas falam em curso, outros dizem que é tudo exagero.',
            'Você tem pouco tempo livre e precisa decidir onde colocar sua energia nos próximos anos.'
          ],
          opcoes: [
            {
              id: 'aprender-ia',
              texto: 'Aprender a usar as novas ferramentas no seu próprio trabalho',
              efeitos: { qual: 15, bem: -5 },
              escalaExposicao: { seg: 18 },
              resultado: 'No começo foi frustrante, depois virou rotina. Você passou a fazer mais em menos tempo e virou referência para colegas. Quanto mais exposta é sua função, mais isso ajuda.',
              ganham: ['Você, em produtividade e segurança'],
              perdem: ['Seu tempo livre por alguns meses'],
              realidade: {
                nivel: 'acontece',
                texto: 'Quem usa IA como apoio costuma ganhar produtividade, principalmente quem tem menos experiência.',
                fontes: ['brynjolfsson2025', 'imf2024']
              }
            },
            {
              id: 'mudar-area',
              texto: 'Fazer um curso técnico em outra área, à noite',
              efeitos: { qual: 20, renda: -5, bem: -10 },
              depois: [{
                periodos: 1,
                efeitos: { seg: 22 },
                exposicaoMult: 0.6,
                texto: 'Consequência do curso noturno de 2029: você terminou o curso e conseguiu migrar para uma função bem menos exposta à automação.'
              }],
              resultado: 'Dois anos de cansaço: trabalho de dia, aula à noite. A renda caiu um pouco porque você parou com os bicos. A aposta é de longo prazo.',
              ganham: ['Você, daqui a alguns anos'],
              perdem: ['Seu descanso e sua renda agora'],
              realidade: {
                nivel: 'acontece',
                texto: 'Formação ligada a uma área com vagas aumenta renda. Mas fazer isso trabalhando em tempo integral é muito difícil, e muita gente desiste no meio.',
                fontes: ['jpal2022']
              }
            },
            {
              id: 'sindicato',
              texto: 'Entrar na associação ou sindicato da sua categoria',
              efeitos: { bem: 5 },
              flags: { sindicalizado: true },
              resultado: 'Você não fica mais forte sozinho, mas a categoria fica. O que isso vale depende de como as negociações coletivas vão andar nos próximos anos.',
              ganham: ['Você, se a categoria negociar bem', 'Colegas da mesma função'],
              perdem: ['Um pouco do seu tempo e uma mensalidade'],
              realidade: {
                nivel: 'acontece',
                texto: 'Acordos coletivos sobre IA já existem, como o dos roteiristas de Hollywood em 2023. Mas valem só para quem está coberto pelo contrato.',
                fontes: ['wga2023']
              }
            },
            {
              id: 'seguir',
              texto: 'Seguir como está. Já é cansativo o suficiente',
              efeitos: { bem: 6 },
              escalaExposicaoDepois: { periodos: 1, efeitos: { seg: -22 }, texto: 'Consequência de 2029: sem atualização, sua função ficou mais fácil de substituir.' },
              resultado: 'Você descansou e cuidou da vida. Se sua função é pouco exposta à automação, isso faz pouca diferença. Se é muito exposta, o risco só cresceu.',
              ganham: ['Seu bem-estar agora'],
              perdem: ['Você, mais tarde, se sua função for automatizada'],
              realidade: {
                nivel: 'plausivel',
                texto: 'Estima-se que perto de 40% das habilidades usadas no trabalho mudem até 2030. O impacto depende muito da profissão.',
                fontes: ['wef2025', 'ilo2025']
              }
            }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------- 2031 */
    sindicato: {
      ano: 2031,
      ator: 'trabalhadores',
      papel: 'Você coordena o sindicato dos bancários e atendentes.',
      titulo: 'Os bancos querem IA em tudo',
      situacao: [
        'Os grandes bancos anunciaram que agentes de IA vão cuidar de quase todo o atendimento e boa parte do back-office. A categoria está com medo.',
        'A assembleia espera uma proposta sua.'
      ],
      opcoes: [
        {
          id: 'greve',
          texto: 'Greve geral contra a automação',
          efeitos: { coesao: -4, prod: -2, aut: -2 },
          depois: [{
            periodos: 1,
            cond: 'coesaoAlta',
            efeitos: { adapt: 3, desig: -2 },
            texto: 'Consequência da greve de 2031: com apoio da população, a greve terminou em acordo. A automação continua, mas com regras e tempo de transição.',
            senao: {
              efeitos: { aut: 4, coesao: -2 },
              texto: 'Consequência da greve de 2031: sem apoio da população, a greve perdeu força. Os bancos aceleraram a automação para depender menos dos grevistas.'
            }
          }],
          resultado: 'Agências fechadas, aplicativos lentos, muita gente irritada. A greve mostrou força, mas sozinha não impede uma tecnologia de avançar. O resultado vai depender de quanto apoio ela tiver.',
          ganham: ['A categoria, se a greve terminar em acordo'],
          perdem: ['Clientes, durante a greve', 'Os grevistas, se a greve fracassar'],
          realidade: {
            nivel: 'acontece',
            texto: 'Os roteiristas de Hollywood fizeram 148 dias de greve em 2023 e conseguiram limites ao uso de IA. Na história, greves contra tecnologia raramente barram a tecnologia, mas mudam as condições.',
            fontes: ['wga2023']
          }
        },
        {
          id: 'negociar',
          texto: 'Negociar: IA liberada, com aviso prévio, requalificação paga e parte dos ganhos para os trabalhadores',
          efeitos: { aut: 3, desig: -3, adapt: 3, coesao: 2, prod: 1 },
          flags: { acordoColetivo: true },
          perfil: {
            atendente: { efeitos: { seg: 10 }, texto: 'Se você ainda está na área, o acordo te garante aviso prévio maior e curso pago.' },
            administrativo: { efeitos: { seg: 8 }, texto: 'O acordo virou referência e chegou ao administrativo de outras empresas, inclusive a sua: mudanças com aviso e curso pago.' }
          },
          resultado: 'Ninguém saiu cem por cento feliz. Os bancos automatizaram, mas com prazo, e quem saiu teve curso e indenização maior. O detalhe que pesa: terceirizados e informais ficaram de fora do acordo.',
          ganham: ['Bancários com carteira assinada', 'Os bancos, que evitaram greve'],
          perdem: ['Terceirizados e informais, que não entram no acordo'],
          realidade: {
            nivel: 'acontece',
            texto: 'O contrato dos roteiristas de 2023 é um exemplo real de acordo sobre IA. No Brasil, cerca de 38% dos ocupados são informais e não seriam cobertos por um acordo assim.',
            fontes: ['wga2023', 'ibge2025']
          }
        },
        {
          id: 'aceitar',
          texto: 'Aceitar sem confronto para tentar salvar os empregos que restam',
          efeitos: { aut: 6, desig: 3, coesao: -1, prod: 2 },
          perfil: {
            atendente: { efeitos: { seg: -10 }, texto: 'Sem acordo, os cortes chegaram a outras centrais, incluindo a sua.' },
            administrativo: { efeitos: { seg: -14 }, texto: 'O back-office dos bancos foi automatizado sem regra, e outras empresas copiaram. Sua função ficou bem mais ameaçada.' },
            contador: { efeitos: { seg: -8 }, texto: 'Os bancos passaram a oferecer contabilidade automática para pequenas empresas, que são justamente os seus clientes.' }
          },
          resultado: 'Os bancos fizeram do jeito deles. Alguns postos foram mantidos por um tempo, mas sem nenhuma garantia. A sensação na categoria foi de derrota.',
          ganham: ['Os bancos'],
          perdem: ['Bancários e atendentes', 'A confiança no sindicato'],
          realidade: {
            nivel: 'plausivel',
            texto: 'Sem negociação, a empresa decide sozinha o ritmo e a forma da automação. É um cenário possível, sem um caso único para citar.',
            fontes: ['imf2024']
          }
        }
      ]
    },

    /* ---------------------------------------------------------- 2033 */
    estrada: {
      ano: 2033,
      ator: 'empresa',
      papel: 'Você é dono(a) da Rota Sul, uma transportadora com 800 caminhoneiros (empresa fictícia).',
      titulo: 'Caminhões sem motorista',
      situacao: [
        'Caminhões autônomos já rodam em minas desde 2016 e em algumas rodovias dos EUA desde 2025. Agora um fornecedor oferece frota autônoma para rotas de rodovia no Brasil.',
        'Ninguém sabe ao certo como essa tecnologia vai se comportar em estrada brasileira, com buraco, chuva e acostamento ruim.'
      ],
      opcoes: [
        {
          id: 'trocar',
          texto: 'Trocar a frota nas rotas de rodovia',
          efeitos: { aut: 6, prod: 4, desig: 2 },
          flags: { caminhoes: 'trocar' },
          perfil: {
            motorista: { efeitos: { seg: -35, renda: -10 }, texto: 'As grandes transportadoras foram atrás. O frete que você pegava sumiu, e o que sobrou paga menos.' }
          },
          resultado: 'Os caminhões rodam quase 24 horas e o frete ficou mais barato. Mas 800 motoristas, a maioria com mais de 40 anos e sem outra formação, perderam o trabalho, e as cidades de beira de estrada que viviam deles sentiram.',
          ganham: ['A transportadora', 'Quem compra frete, como indústria e comércio'],
          perdem: ['Caminhoneiros, principalmente os mais velhos', 'Postos e restaurantes de estrada'],
          realidade: {
            nivel: 'plausivel',
            texto: 'A tecnologia existe, mas hoje só funciona em locais controlados, como minas, ou em poucas rotas escolhidas a dedo. Rodar em escala no Brasil até 2033 é possível, não garantido.',
            fontes: ['vale', 'aurora']
          }
        },
        {
          id: 'misto',
          texto: 'Modelo misto: autônomo na rodovia, motoristas viram operadores remotos e fazem o trecho urbano',
          efeitos: { aut: 3, prod: 2, adapt: 2 },
          flags: { caminhoes: 'misto' },
          perfil: {
            motorista: { efeitos: { seg: -8, qual: 10 }, texto: 'Você fez o treinamento e passou a fazer os trechos de cidade e a monitorar caminhões à distância. Menos estrada, mais tela.' }
          },
          resultado: 'O ganho foi menor do que trocar tudo, mas a empresa manteve gente experiente para as partes difíceis, como entrar na cidade e lidar com imprevistos. Parte dos motoristas não se adaptou e saiu.',
          ganham: ['Motoristas que topam se requalificar', 'A empresa, com menos risco'],
          perdem: ['Motoristas que não conseguem se adaptar'],
          realidade: {
            nivel: 'plausivel',
            texto: 'Os primeiros serviços autônomos nos EUA funcionam de centro de distribuição a centro de distribuição, com pessoas cuidando das pontas. Na Vale, operadores também foram treinados para trabalhar com a frota autônoma.',
            fontes: ['aurora', 'vale']
          }
        },
        {
          id: 'manter',
          texto: 'Manter os motoristas: a tecnologia não está pronta para a estrada brasileira',
          efeitos: { prod: -1 },
          depois: [{
            periodos: 1,
            cond: 'automacaoAlta',
            efeitos: { coesao: -1, prod: -1 },
            texto: 'Consequência de 2033: com o resto do país automatizando rápido, a Rota Sul ficou mais cara que a concorrência e perdeu contratos.',
            senao: {
              efeitos: { coesao: 1 },
              texto: 'Consequência de 2033: a automação nas estradas andou devagar e a Rota Sul não perdeu nada por ter esperado.'
            }
          }],
          resultado: 'Você preservou os empregos e evitou o risco de acidente com tecnologia ainda imatura. O preço depende do que os concorrentes fizerem.',
          ganham: ['Caminhoneiros, por enquanto'],
          perdem: ['A empresa, se ficar para trás'],
          realidade: {
            nivel: 'plausivel',
            texto: 'Desconfiar da tecnologia em estrada aberta é razoável: mesmo nos EUA, a operação começou com um único caminhão e uma rota.',
            fontes: ['aurora']
          }
        }
      ]
    },

    /* ---------------------------------------------------------- 2034 */
    escolas: {
      ano: 2034,
      ator: 'educacao',
      papel: 'Você coordena a rede de escolas técnicas de um estado.',
      titulo: 'O que ensinar agora?',
      situacao: [
        'Os alunos perguntam se vale a pena estudar o que a IA já sabe fazer. As empresas reclamam que os formados chegam despreparados.',
        'Você tem verba para uma grande reforma no currículo.'
      ],
      opcoes: [
        {
          id: 'ia-todos',
          texto: 'IA e dados em todos os cursos, do técnico em logística ao de enfermagem',
          efeitos: { adapt: 4, contas: -2 },
          perfil: {
            professor: { efeitos: { qual: 12, bem: -6 }, texto: 'Você passou por meses de formação para usar IA em sala. Cansativo, mas agora corrige e planeja em metade do tempo.' },
            pedagogia: { efeitos: { qual: 12, bem: -6 }, texto: 'Sua formação passou a incluir IA em sala de aula. Mais matéria, mas você sai mais preparada.' }
          },
          depois: [{ periodos: 1, efeitos: { adapt: 4, prod: 2 }, texto: 'Consequência da reforma de 2034: a primeira geração formada no novo currículo chegou ao mercado sabendo usar IA no próprio trabalho.' }],
          resultado: 'Professores precisaram ser treinados primeiro, o que atrasou tudo um ano. Depois, os alunos passaram a sair sabendo usar IA como ferramenta da própria profissão, e não como disciplina separada.',
          ganham: ['Os alunos, na hora de conseguir emprego', 'Empresas que adotam IA'],
          perdem: ['As contas públicas', 'Professores, com mais carga de trabalho na transição'],
          realidade: {
            nivel: 'acontece',
            texto: 'IA e análise de dados aparecem no topo das habilidades que mais crescem segundo os empregadores.',
            fontes: ['wef2025']
          }
        },
        {
          id: 'cuidado',
          texto: 'Foco em profissões de cuidado: saúde, educação e cuidado de idosos',
          efeitos: { adapt: 2, desig: -1, contas: -2 },
          flags: { cuidado: true },
          perfil: {
            enfermagem: { efeitos: { seg: 8 }, texto: 'Mais gente formada na sua área e mais vagas abertas: sua profissão ganhou visibilidade.' },
            fisio: { efeitos: { seg: 8, renda: 4 }, texto: 'Os cursos de cuidado de idosos aumentaram a procura por reabilitação. Sua agenda encheu.' },
            psicologo: { efeitos: { seg: 6 }, texto: 'Saúde mental entrou no pacote das profissões de cuidado, e abriram mais vagas em serviços públicos.' }
          },
          resultado: 'Você apostou onde a máquina tem mais dificuldade e onde a demanda só cresce. O ponto fraco: essas profissões ainda pagam pouco, e formar gente não resolve isso sozinho.',
          ganham: ['Famílias com idosos e crianças', 'Quem busca emprego estável'],
          perdem: ['Alunos que queriam áreas de salário maior'],
          realidade: {
            nivel: 'acontece',
            texto: 'O Brasil envelhece rápido e criou em 2024 uma Política Nacional de Cuidados. Cuidado tem baixa exposição à IA.',
            fontes: ['lei15069', 'ibgeIdosos', 'ilo2025']
          }
        },
        {
          id: 'cursos-curtos',
          texto: 'Cursos online curtos, de três meses, para o máximo de gente possível',
          efeitos: { adapt: 3, contas: -1 },
          perfil: { professor: { efeitos: { bem: -6 }, texto: 'Você virou tutora de uma turma online com 300 alunos. Quase ninguém respondia.' } },
          depois: [{ periodos: 1, efeitos: { adapt: -2 }, texto: 'Consequência de 2034: muitos alunos não terminaram os cursos online, e um certificado de três meses pesou pouco na hora da contratação.' }],
          resultado: 'Os números de matrícula ficaram lindos na propaganda. Na prática, sem acompanhamento e sem ligação com empresas, muita gente desistiu no meio.',
          ganham: ['Quem já tinha disciplina e base para estudar sozinho'],
          perdem: ['Quem mais precisava de apoio para estudar'],
          realidade: {
            nivel: 'plausivel',
            texto: 'As avaliações mostram que os programas de formação que funcionam combinam curso, apoio ao aluno e contato com empregadores. Curso curto e solto tende a render menos.',
            fontes: ['jpal2022']
          }
        }
      ]
    },

    /* ---------------------------------------------------------- 2036 */
    voce2: {
      ano: 2036,
      ator: 'voce',
      titulo: 'Uma encruzilhada',
      variantes: [
        {
          cond: 'desempregado',
          papel: 'Você está sem emprego.',
          situacao: [
            'Faz alguns meses que você foi desligado(a). As contas continuam chegando.',
            'Você tem três caminhos na mesa.'
          ],
          opcoes: [
            {
              id: 'app',
              texto: 'Trabalhar por aplicativo enquanto procura algo melhor',
              efeitos: { renda: 18, bem: -10, seg: 5 },
              resultado: 'O dinheiro voltou a entrar, mas com jornadas longas, sem férias e sem garantia nenhuma. Sobra pouco tempo para procurar outra coisa.',
              ganham: ['Sua renda imediata', 'As plataformas, com mão de obra disponível'],
              perdem: ['Seu descanso e sua proteção social'],
              realidade: {
                nivel: 'acontece',
                texto: 'Cerca de 1,7 milhão de brasileiros tinham aplicativos como trabalho principal em 2024. Ganhavam um pouco acima da média, trabalhando mais horas.',
                fontes: ['ibgeApps']
              }
            },
            {
              id: 'requalificar',
              texto: 'Usar o seguro-desemprego para fazer um curso',
              efeitos: { qual: 18, bem: -3 },
              recontratacao: true,
              resultado: 'Você apertou o cinto e estudou. Se o país tiver programa de requalificação e vagas na área, isso costuma dar certo. Se não tiver, o curso sozinho não resolve.',
              ganham: ['Você, se houver vagas na nova área'],
              perdem: ['Sua renda durante o curso'],
              realidade: {
                nivel: 'acontece',
                texto: 'Formação com ligação ao mercado aumenta a renda, mas depende de existirem vagas na área.',
                fontes: ['jpal2022']
              }
            },
            {
              id: 'negocio',
              texto: 'Abrir um pequeno negócio com o que sobrou da rescisão',
              efeitos: { bem: 3 },
              aposta: true,
              resultado: 'Abrir um negócio é uma aposta. Se a economia estiver bem e as pessoas estiverem gastando, dá para crescer. Se não, o dinheiro some rápido.',
              ganham: ['Você, se der certo'],
              perdem: ['Sua reserva, se não der'],
              realidade: {
                nivel: 'acontece',
                texto: 'Empreender por necessidade é comum no Brasil, onde um quarto dos ocupados trabalha por conta própria.',
                fontes: ['ibge2025']
              }
            }
          ]
        },
        {
          cond: 'empregado',
          papel: 'Você é {ocupacao}.',
          situacao: [
            'Abriu uma vaga para supervisionar os sistemas automatizados da sua área. Paga mais, mas exige estudo e responsabilidade.',
            'Ao mesmo tempo, você está cansado(a) e pensa em diminuir o ritmo.'
          ],
          opcoes: [
            {
              id: 'supervisao',
              texto: 'Disputar a vaga de supervisão dos sistemas',
              efeitos: { bem: -5 },
              exigeQualificacao: 50,
              resultado: 'Esse tipo de vaga aparece quando a automação avança: alguém precisa conferir, corrigir e responder pelo que a máquina faz. Mas ela vai para quem tem formação.',
              ganham: ['Você, se estiver preparado(a)'],
              perdem: ['Seu tempo livre'],
              realidade: {
                nivel: 'acontece',
                texto: 'Novas tarefas surgem junto com novas tecnologias, e leis como o Marco Legal da IA preveem supervisão humana em sistemas de alto risco.',
                fontes: ['autor2024', 'pl2338']
              }
            },
            {
              id: 'manter',
              texto: 'Continuar na função atual',
              efeitos: { bem: 2 },
              escalaExposicaoDepois: { periodos: 1, efeitos: { seg: -15 }, texto: 'Consequência de 2036: sua função continuou encolhendo com a automação.' },
              resultado: 'Você ficou onde estava. Se sua função é pouco automatizável, tudo bem. Se não, o espaço dela continua diminuindo.',
              ganham: ['Sua rotina'],
              perdem: ['Você, se a função for muito exposta'],
              realidade: {
                nivel: 'plausivel',
                texto: 'O impacto da automação varia muito de profissão para profissão.',
                fontes: ['ilo2025']
              }
            },
            {
              id: 'reduzir',
              texto: 'Pedir redução de jornada, mesmo ganhando menos',
              efeitos: { bem: 15, renda: -10 },
              resultado: 'Menos dinheiro, mais vida. Você voltou a dormir direito e a ter tempo para a família.',
              ganham: ['Sua saúde e sua família'],
              perdem: ['Sua renda'],
              realidade: {
                nivel: 'acontece',
                texto: 'Jornadas menores melhoram bem-estar e reduzem esgotamento nos testes feitos até agora.',
                fontes: ['uk4day']
              }
            }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------- 2038 */
    protecao: {
      ano: 2038,
      ator: 'governo',
      papel: 'Você é ministro(a) do Desenvolvimento Social.',
      titulo: 'Como proteger quem ficou para trás?',
      situacao: [
        'Com a automação avançando há mais de uma década, o governo precisa decidir como vai ser a rede de proteção social nos próximos anos.',
        '{contextoDesemprego}'
      ],
      opcoes: [
        {
          id: 'renda-basica',
          texto: 'Renda básica para todos, paga com impostos sobre lucros e grandes fortunas',
          efeitos: { contas: -10, desig: -8, coesao: 6, prod: -1 },
          flags: { rendaBasica: true },
          resultado: 'Ninguém mais ficou sem o mínimo, e a revolta diminuiu. A conta é alta: o imposto subiu para os mais ricos e para empresas, parte delas reclamou e algumas mudaram de país. O valor ficou longe de substituir um salário.',
          ganham: ['Desempregados e informais', 'Quem cuida da família sem salário'],
          perdem: ['As contas públicas', 'Os mais ricos e as grandes empresas'],
          realidade: {
            nivel: 'especulacao',
            texto: 'Existem experiências pequenas: na Finlândia, o efeito no emprego foi pequeno e o bem-estar melhorou; Maricá (RJ) paga renda básica desde 2013, mas com dinheiro de royalties de petróleo. Uma renda básica para um país inteiro nunca foi feita.',
            fontes: ['finland2020', 'marica']
          }
        },
        {
          id: 'transicao',
          texto: 'Seguro-desemprego mais longo, ligado a requalificação e busca de vaga',
          efeitos: { contas: -5, desig: -3, coesao: 3, adapt: 3 },
          flags: { seguroTransicao: true },
          resultado: 'Quem perde o emprego por automação recebe por mais tempo, desde que esteja estudando ou procurando vaga. Funciona bem para quem tinha carteira assinada. Os informais, de novo, ficam mais descobertos.',
          ganham: ['Trabalhadores formais demitidos'],
          perdem: ['As contas públicas', 'Informais, que recebem pouco ou nada'],
          realidade: {
            nivel: 'acontece',
            texto: 'O Brasil já tem seguro-desemprego. Ligar o benefício à formação é uma ideia antiga, e o que funciona é formação conectada a vagas reais.',
            fontes: ['jpal2022', 'ibge2025']
          }
        },
        {
          id: 'cortar',
          texto: 'Cortar gastos para equilibrar as contas',
          efeitos: { contas: 7, desig: 5, coesao: -6 },
          resultado: 'As contas melhoraram e o mercado financeiro aprovou. Mas quem perdeu o emprego ficou por conta própria, e as filas por ajuda aumentaram nos bairros mais pobres.',
          ganham: ['As contas públicas', 'Quem paga menos imposto'],
          perdem: ['Desempregados e famílias pobres'],
          realidade: {
            nivel: 'acontece',
            texto: 'Cortes de gastos em períodos de desemprego alto costumam pesar mais sobre os mais pobres. O FMI recomenda redes de proteção justamente por causa da IA.',
            fontes: ['imf2024']
          }
        }
      ]
    },

    /* ---------------------------------------------------------- 2041 */
    ganhos: {
      ano: 2041,
      ator: 'sociedade',
      papel: 'Você é relator(a) de uma lei no Congresso.',
      titulo: 'Para quem vão os ganhos das máquinas?',
      situacao: [
        'As máquinas produzem mais do que nunca. A pergunta agora é quem fica com esse ganho: as empresas, os trabalhadores ou o país inteiro.',
        'Você precisa escolher uma proposta para levar à votação.'
      ],
      opcoes: [
        {
          id: 'jornada',
          texto: 'Semana de 4 dias, sem corte de salário, implantada em etapas',
          efeitos: { des: -1.5, prod: -1, coesao: 4, bem: 10 },
          flags: { jornada: true },
          resultado: 'Com menos horas por pessoa, o trabalho que existe foi dividido entre mais gente. Muitas empresas conseguiram manter a produção; as pequenas, com margem apertada, sofreram mais na transição.',
          ganham: ['Trabalhadores com carteira', 'Desempregados, com mais vagas'],
          perdem: ['Pequenas empresas na transição', 'Informais, que não são cobertos pela lei'],
          realidade: {
            nivel: 'plausivel',
            texto: 'No Reino Unido, 56 de 61 empresas mantiveram a semana de 4 dias depois do teste, mas elas entraram por vontade própria. No Brasil, a Câmara aprovou em 2026 a redução de 44 para 40 horas.',
            fontes: ['uk4day', 'pec6x1']
          }
        },
        {
          id: 'fundo',
          texto: 'Criar um fundo nacional com parte dos lucros da IA, que paga um dividendo anual a cada pessoa',
          efeitos: { contas: 4, desig: -5, coesao: 3, prod: -1 },
          flags: { fundo: true },
          depois: [{ periodos: 1, efeitos: { desig: -2, coesao: 2 }, texto: 'Consequência do fundo de 2041: o fundo cresceu e o primeiro dividendo anual foi pago. Pouco dinheiro por pessoa, mas ninguém ficou de fora.' }],
          resultado: 'Os lucros continuam com as empresas, mas uma parte vai para um fundo que é de todos. O risco é político: qualquer governo futuro pode querer usar o dinheiro para outra coisa.',
          ganham: ['Toda a população, aos poucos'],
          perdem: ['Empresas de tecnologia, com menos lucro'],
          realidade: {
            nivel: 'especulacao',
            texto: 'Não existe um fundo assim ligado à IA. A inspiração vem de fundos de recursos naturais, como o fundo soberano de Maricá, feito com royalties de petróleo.',
            fontes: ['marica']
          }
        },
        {
          id: 'imposto-global',
          texto: 'Apoiar um acordo internacional para taxar os lucros das grandes empresas de tecnologia',
          efeitos: { contas: 5, desig: -2 },
          flags: { acordoGlobal: true },
          resultado: 'Sozinho, um país que taxa demais perde empresas para outro. Junto com outros países, isso fica mais difícil. A arrecadação subiu, mas a lei não muda nada diretamente no trabalho de ninguém.',
          ganham: ['As contas públicas', 'Países que perdiam arrecadação'],
          perdem: ['Grandes empresas de tecnologia'],
          realidade: {
            nivel: 'acontece',
            texto: 'Isso já existe em versão menor: o Brasil adotou em 2024 o imposto mínimo global de 15% sobre o lucro de grandes multinacionais.',
            fontes: ['lei15079']
          }
        }
      ]
    }
  };
})(window.ESF = window.ESF || {});
