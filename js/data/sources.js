/*
 * Fontes usadas no jogo.
 * Cada escolha e cada evento aponta para um ou mais ids daqui.
 * A tela "Sobre o projeto" e o arquivo docs/FONTES.md listam tudo.
 * Datas de acesso: dezembro de 2026.
 */
(function (ESF) {
  'use strict';

  ESF.SOURCES = {
    imf2024: {
      ref: 'GEORGIEVA, Kristalina. AI will transform the global economy. Let\'s make sure it benefits humanity. Fundo Monetário Internacional (blog), 14 jan. 2024.',
      curto: 'FMI (2024)',
      url: 'https://www.imf.org/en/Blogs/Articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity',
      resumo: 'Cerca de 40% do emprego mundial está exposto à IA; nas economias avançadas, cerca de 60%. Metade dos empregos expostos pode ganhar produtividade, a outra metade pode perder tarefas.'
    },
    ilo2025: {
      ref: 'GMYREK, Paweł et al. Generative AI and Jobs: a refined global index of occupational exposure. Genebra: Organização Internacional do Trabalho, 2025. (ILO Working Paper 140).',
      curto: 'OIT (2025)',
      url: 'https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure',
      resumo: 'Um em cada quatro trabalhadores no mundo está em ocupação com alguma exposição à IA generativa. Ocupações administrativas são as mais expostas. A maior parte dos empregos tende a ser transformada, e não eliminada.'
    },
    wef2025: {
      ref: 'WORLD ECONOMIC FORUM. The Future of Jobs Report 2025. Genebra: WEF, jan. 2025.',
      curto: 'Fórum Econômico Mundial (2025)',
      url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/',
      resumo: 'Projeção feita a partir de pesquisa com mais de mil empregadores: 170 milhões de vagas criadas e 92 milhões deslocadas até 2030. É uma expectativa das empresas, não uma medição.'
    },
    brynjolfsson2025: {
      ref: 'BRYNJOLFSSON, Erik; LI, Danielle; RAYMOND, Lindsey. Generative AI at Work. The Quarterly Journal of Economics, v. 140, n. 2, p. 889-942, 2025.',
      curto: 'Brynjolfsson, Li e Raymond (2025)',
      url: 'https://www.nber.org/papers/w31161',
      resumo: 'Em uma central de atendimento com cerca de 5 mil atendentes, um assistente de IA aumentou em 14% os chamados resolvidos por hora, e em 34% entre os novatos.'
    },
    canaries2025: {
      ref: 'BRYNJOLFSSON, Erik; CHANDAR, Bharat; CHEN, Ruyu. Canaries in the Coal Mine? Six facts about the recent employment effects of Artificial Intelligence. Stanford Digital Economy Lab, 2025 (versões atualizadas em 2026).',
      curto: 'Stanford Digital Economy Lab (2025)',
      url: 'https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/',
      resumo: 'Nos EUA, jovens de 22 a 25 anos nas ocupações mais expostas à IA tiveram queda relativa de emprego (16% na versão de nov. 2025), enquanto trabalhadores experientes ficaram estáveis. Os autores tratam isso como sinal de alerta, não como prova de causa.'
    },
    yale2025: {
      ref: 'GIMBEL, Martha et al. Evaluating the Impact of AI on the Labor Market: current state of affairs. The Budget Lab at Yale, out. 2025.',
      curto: 'Budget Lab de Yale (2025)',
      url: 'https://budgetlab.yale.edu/research/evaluating-impact-ai-labor-market-current-state-affairs',
      resumo: '33 meses depois do lançamento do ChatGPT, o mercado de trabalho dos EUA como um todo não mostrava ruptura visível. Mudanças grandes por tecnologia costumam levar décadas.'
    },
    acemoglu2020: {
      ref: 'ACEMOGLU, Daron; RESTREPO, Pascual. Robots and Jobs: evidence from US labor markets. Journal of Political Economy, v. 128, n. 6, 2020.',
      curto: 'Acemoglu e Restrepo (2020)',
      url: 'https://www.nber.org/papers/w23285',
      resumo: 'Nos EUA (1990-2007), cada robô a mais por mil trabalhadores reduziu a relação emprego/população em cerca de 0,2 ponto percentual e os salários em 0,42%. O efeito foi muito maior em algumas regiões.'
    },
    autor2024: {
      ref: 'AUTOR, David; CHIN, Caroline; SALOMONS, Anna; SEEGMILLER, Bryan. New Frontiers: the origins and content of new work, 1940-2018. The Quarterly Journal of Economics, v. 139, n. 3, 2024.',
      curto: 'Autor et al. (2024)',
      url: 'https://www.nber.org/papers/w30389',
      resumo: 'Cerca de 6 em cada 10 empregos dos EUA em 2018 estavam em tipos de trabalho que não existiam em 1940. A automação destrói tarefas, e novas tarefas também aparecem, mas não para as mesmas pessoas nem no mesmo ritmo.'
    },
    frey2013: {
      ref: 'FREY, Carl Benedikt; OSBORNE, Michael. The Future of Employment: how susceptible are jobs to computerisation? Oxford Martin School, 2013.',
      curto: 'Frey e Osborne (2013)',
      url: 'https://www.oxfordmartin.ox.ac.uk/opinion/view/404',
      resumo: 'Estimou que 47% dos empregos dos EUA tinham alto risco de automação. Os próprios autores explicam que isso mede o que seria tecnicamente possível, não quantos empregos iriam sumir.'
    },
    arntz2016: {
      ref: 'ARNTZ, Melanie; GREGORY, Terry; ZIERAHN, Ulrich. The Risk of Automation for Jobs in OECD Countries: a comparative analysis. Paris: OCDE, 2016. (Working Paper n. 189).',
      curto: 'OCDE (2016)',
      url: 'https://doi.org/10.1787/5jlz9h56dvq7-en',
      resumo: 'Olhando tarefa por tarefa em vez de profissão inteira, chegou a cerca de 9% dos empregos automatizáveis nos países da OCDE. A diferença com os 47% mostra como a metodologia muda tudo.'
    },
    klarna: {
      ref: 'KLARNA recua e volta a contratar atendentes humanos depois de apostar em IA. Entrepreneur, maio 2025; CMSWire, 20 maio 2025.',
      curto: 'Caso Klarna (2024-2025)',
      url: 'https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/491396',
      url2: 'https://www.cmswire.com/contact-center/klarna-ceo-were-giving-ai-more-customer-service-work-not-less/',
      resumo: 'Em 2024 a Klarna disse que seu assistente de IA fazia o trabalho de 700 atendentes. Em 2025 o CEO admitiu que focar só no custo piorou a qualidade e voltou a contratar humanos, mas manteve a IA em boa parte dos chats.'
    },
    aircanada: {
      ref: 'MOFFATT v. Air Canada, 2024 BCCRT 149. Tribunal de Resolução Civil da Colúmbia Britânica, 14 fev. 2024.',
      curto: 'Moffatt v. Air Canada (2024)',
      url: 'https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/',
      resumo: 'A companhia aérea foi condenada a pagar por uma informação errada dada pelo seu chatbot. O tribunal recusou a ideia de que o chatbot seria responsável por si mesmo.'
    },
    vale: {
      ref: 'VALE prevê operar com 90 caminhões sem motorista no Sistema Norte até 2028. InfoMoney/Reuters; VALE autonomous trucks have hauled 100Mt at Brucutu. Mining.com.',
      curto: 'Vale, caminhões autônomos',
      url: 'https://www.infomoney.com.br/?p=3132945',
      url2: 'https://www.mining.com/?p=1063905',
      resumo: 'A mina de Brucutu (MG) usa caminhões autônomos desde 2016 e virou a primeira do Brasil 100% autônoma. A Vale planeja ampliar a frota em Carajás (PA).'
    },
    aurora: {
      ref: 'AURORA INNOVATION. Aurora begins commercial driverless trucking in Texas. Comunicado (Form 8-K, SEC), 1 maio 2025.',
      curto: 'Aurora (2025)',
      url: 'https://www.sec.gov/Archives/edgar/data/1828108/000182810825000078/auroracommerciallaunchpres.htm',
      resumo: 'Primeiro serviço comercial de caminhões pesados sem motorista em rodovia pública dos EUA, entre Dallas e Houston, começando com um único caminhão.'
    },
    wga2023: {
      ref: 'THE WRITERS\' strike is over; here\'s how AI negotiations shook out. TechCrunch, 26 set. 2023.',
      curto: 'Greve dos roteiristas de Hollywood (2023)',
      url: 'https://techcrunch.com/2023/09/26/writers-strike-over-ai/',
      resumo: 'Depois de 148 dias de greve, o sindicato dos roteiristas (WGA) conseguiu regras: IA não pode escrever nem reescrever roteiros e não pode ser usada para tirar crédito dos autores.'
    },
    korea2017: {
      ref: 'YOON, Sung-won. Korea takes first step to introduce "robot tax". The Korea Times, 7 ago. 2017.',
      curto: 'Coreia do Sul (2017)',
      url: 'https://www.koreatimes.co.kr/business/tech-science/20170807/korea-takes-first-step-to-introduce-robot-tax',
      resumo: 'A Coreia do Sul reduziu o desconto de imposto para empresas que investem em automação. Foi chamado de "imposto sobre robôs", mas não é um imposto direto. Nenhum país cobra imposto direto sobre robôs.'
    },
    itif2026: {
      ref: 'ITIF. Industries impacted by quasi robot tax: South Korea reduced industrial robot installations. 9 fev. 2026 (citando Hotmann et al., 2025).',
      curto: 'ITIF (2026)',
      url: 'https://itif.org/publications/2026/02/09/industries-impacted-by-quasi-robot-tax-south-korea-reduced-industrial-robot-installations/',
      resumo: 'Depois da redução do incentivo, a instalação de robôs na indústria sul-coreana caiu cerca de 28% em comparação com o Japão.'
    },
    jpal2022: {
      ref: 'J-PAL NORTH AMERICA. Sectoral employment programs as a path to quality jobs: lessons from randomized evaluations. 2022; KATZ, Lawrence et al. Why do sectoral employment programs work?',
      curto: 'J-PAL (2022)',
      url: 'https://www.povertyactionlab.org/media/11535',
      resumo: 'Programas de formação ligados a setores com vagas, com apoio ao aluno e contato com empregadores, aumentaram a renda dos participantes entre 14% e 39% no ano seguinte. Programas genéricos têm resultados bem mais fracos.'
    },
    finland2020: {
      ref: 'KELA; MINISTÉRIO DE ASSUNTOS SOCIAIS E SAÚDE DA FINLÂNDIA. Results of the basic income experiment: small employment effects, better perceived economic security and mental wellbeing. 6 maio 2020.',
      curto: 'Experimento finlandês (2017-2018)',
      url: 'https://stm.fi/en/-/perustulokokeilun-tulokset-tyollisyysvaikutukset-vahaisia-toimeentulo-ja-psyykkinen-terveys-koettiin-paremmaksi',
      resumo: '2 mil desempregados receberam 560 euros por mês sem condições. O efeito no emprego foi pequeno; o bem-estar e a sensação de segurança melhoraram.'
    },
    marica: {
      ref: 'MARICÁ inspirou iniciativas de renda básica em nove cidades do Rio de Janeiro. Brasil de Fato, 26 ago. 2025; MUNICÍPIO de Maricá inclui 26 mil famílias no programa de Renda Básica de Cidadania. Brasil de Fato, 1 nov. 2023.',
      curto: 'Renda Básica de Maricá (RJ)',
      url: 'https://www.brasildefato.com.br/2025/08/26/marica-inspirou-iniciativas-de-renda-basica-em-nove-cidades-do-rio-de-janeiro/',
      url2: 'https://www.brasildefato.com.br/2023/11/01/municipio-de-marica-rj-inclui-26-mil-familias-no-programa-de-renda-basica-de-cidadania/',
      resumo: 'Maricá paga renda básica na moeda social Mumbuca desde 2013. O programa é bancado em boa parte por royalties de petróleo e um fundo soberano municipal, coisa que a maioria das cidades e países não tem.'
    },
    uk4day: {
      ref: 'AUTONOMY. The results are in: the UK\'s four-day week pilot. Fev. 2023.',
      curto: 'Piloto da semana de 4 dias no Reino Unido (2022)',
      url: 'https://autonomy.work/portfolio/uk4dwpilotresults/',
      resumo: '61 empresas e cerca de 2.900 trabalhadores testaram 4 dias sem corte de salário por seis meses. 56 empresas continuaram com o modelo. As empresas participaram por vontade própria, então o resultado não vale automaticamente para todas.'
    },
    pec6x1: {
      ref: 'AGÊNCIA CÂMARA. Retrospectiva: fim da escala 6x1 foi o destaque das aprovações da Câmara na área de trabalho. 23 jul. 2026.',
      curto: 'PEC do fim da escala 6x1 (2026)',
      url: 'https://www.camara.leg.br/noticias/1293115-retrospectiva-fim-da-escala-6x1-foi-o-destaque-das',
      resumo: 'Em maio de 2026 a Câmara aprovou a PEC que reduz a jornada de 44 para 40 horas semanais, sem corte de salário. Em julho de 2026 o texto aguardava votação no Senado.'
    },
    pl2338: {
      ref: 'BRASIL. Senado Federal. Projeto de Lei n. 2338, de 2023. Dispõe sobre o uso da Inteligência Artificial.',
      curto: 'PL 2338/2023 (Marco Legal da IA)',
      url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/157233',
      resumo: 'Aprovado no Senado em dez. 2024 e enviado à Câmara em mar. 2025. Classifica alguns usos de IA como de alto risco e exige supervisão humana. Até o fim de 2026 ainda tramitava na Câmara.'
    },
    lei15079: {
      ref: 'BRASIL. Lei n. 15.079, de 27 de dezembro de 2024. Institui o Adicional da CSLL (tributação mínima global de 15%).',
      curto: 'Lei 15.079/2024',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L15079.htm',
      resumo: 'O Brasil aderiu às regras da OCDE e do G20 que garantem imposto mínimo efetivo de 15% sobre o lucro de grandes multinacionais.'
    },
    lei15069: {
      ref: 'BRASIL. Lei n. 15.069, de 23 de dezembro de 2024. Institui a Política Nacional de Cuidados.',
      curto: 'Política Nacional de Cuidados (2024)',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L15069.htm',
      resumo: 'Lei que trata o cuidado (de crianças, idosos e pessoas com deficiência) como direito e prevê a valorização de quem trabalha com cuidado.'
    },
    iea2025: {
      ref: 'INTERNATIONAL ENERGY AGENCY. Energy and AI. Paris: IEA, abr. 2025.',
      curto: 'Agência Internacional de Energia (2025)',
      url: 'https://www.iea.org/reports/energy-and-ai/executive-summary',
      resumo: 'O consumo de eletricidade dos data centers deve mais que dobrar até 2030, para cerca de 945 TWh, um pouco mais do que o Japão inteiro consome hoje.'
    },
    ibge2025: {
      ref: 'IBGE. PNAD Contínua: taxa de desocupação de 2025 é a menor da série histórica. Agência IBGE Notícias, 30 jan. 2026.',
      curto: 'IBGE, PNAD Contínua (2025)',
      url: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/45759',
      resumo: 'Desemprego médio de 5,6% em 2025, o menor desde 2012. Informalidade de 38,1% dos ocupados.'
    },
    ibgeApps: {
      ref: 'IBGE. Número de trabalhadores por aplicativos cresceu 25,4% entre 2022 e 2024. Agência IBGE Notícias, 17 out. 2025.',
      curto: 'IBGE, trabalho por plataformas (2024)',
      url: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2012-agencia-de-noticias/noticias/44806-numero-de-trabalhadores-por-aplicativos-cresceu-25-4-entre-2022-e-2024.html',
      resumo: 'Cerca de 1,7 milhão de pessoas tinham aplicativos como trabalho principal em 2024. Ganhavam um pouco mais por mês que a média, mas trabalhavam mais horas.'
    },
    fgv2026: {
      ref: 'PERUCHETTI, Paulo; BARBOSA FILHO, Fernando de Holanda; FEIJÓ, Janaína. Inteligência artificial e mercado de trabalho. Blog do IBRE/FGV, 5 fev. 2026.',
      curto: 'IBRE/FGV (2026)',
      url: 'https://blogdoibre.fgv.br/posts/inteligencia-artificial-e-mercado-de-trabalho-0',
      resumo: 'Usando o índice da OIT, quase 30 milhões de brasileiros (cerca de 30% dos ocupados) estavam em ocupações com alguma exposição à IA generativa em 2025, e 5,2 milhões no grau mais alto.'
    },
    duque2026: {
      ref: 'DUQUE, Daniel. Inteligência artificial generativa e mercado de trabalho no Brasil: evidências iniciais sobre ocupação e renda. Blog do IBRE/FGV, 27 abr. 2026.',
      curto: 'Duque, IBRE/FGV (2026)',
      url: 'https://blogdoibre.fgv.br/posts/inteligencia-artificial-generativa-e-mercado-de-trabalho-no-brasil-evidencias-iniciais-sobre',
      resumo: 'Primeiros sinais no Brasil: efeitos concentrados em jovens de 18 a 29 anos e em funções de entrada.'
    },
    ibgeIdosos: {
      ref: 'NÚMERO de idosos supera o de jovens e impulsiona profissão de cuidador. Jornal da Band, 16 mar. 2026 (com base nas Projeções da População do IBGE, revisão 2024).',
      curto: 'Projeções do IBGE (2024)',
      url: 'https://www.band.com.br/noticias/jornal-da-band/ultimas/numero-de-idosos-supera-o-de-jovens-e-impulsiona-profissao-de-cuidador-202603162157',
      resumo: 'Segundo as projeções do IBGE, os idosos devem ser cerca de 37% da população brasileira em 2070.'
    },
    inep2024: {
      ref: 'PEDAGOGIA, direito: veja ranking dos 10 cursos com mais alunos matriculados. CNN Brasil, 2025 (dados do Censo da Educação Superior 2024, Inep).',
      curto: 'Censo da Educação Superior 2024 (Inep)',
      url: 'https://www.cnnbrasil.com.br/educacao/pedagogia-direito-veja-ranking-dos-10-cursos-com-mais-alunos-matriculados/',
      resumo: 'Os 10 cursos com mais matrículas em 2024: Pedagogia, Administração, Direito, Enfermagem, Sistemas de Informação, Psicologia, Contabilidade, Educação Física, Medicina e Fisioterapia.'
    },
    oab2024: {
      ref: 'CONSELHO FEDERAL DA OAB. OAB aprova recomendações para uso de IA na prática jurídica. 11 nov. 2024.',
      curto: 'OAB (2024)',
      url: 'https://www.oab.org.br/noticia/62704/oab-aprova-recomendacoes-para-uso-de-ia-na-pratica-juridica',
      resumo: 'A OAB aprovou regras para o uso de IA generativa na advocacia: sigilo dos dados do cliente, uso ético e responsabilidade do advogado pelo resultado.'
    },
    receita2026: {
      ref: 'IR 2026: Brasil bate recorde com 44,3 milhões de declarações. CNN Brasil, jun. 2026 (dados da Receita Federal).',
      curto: 'Receita Federal, IRPF 2026',
      url: 'https://www.cnnbrasil.com.br/economia/financas/ir-2026-brasil-bate-recorde-com-443-milhoes-declaracoes/',
      resumo: 'Em 2026, 59,8% das declarações de Imposto de Renda usaram a versão pré-preenchida, que já chega com os dados coletados automaticamente pela Receita.'
    }
  };
})(window.ESF = window.ESF || {});
