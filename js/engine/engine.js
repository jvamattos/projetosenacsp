/*
 * Motor da simulação.
 *
 * Este arquivo não mexe em HTML: só recebe e devolve dados.
 * Por isso ele pode ser testado no Node (veja tools/simular.js)
 * e a interface (js/ui) só precisa desenhar o que ele calcula.
 *
 * Fluxo de uma partida
 *   create() -> setProfile() -> [scene() -> choose() -> next()]... -> ending()
 */
(function (ESF) {
  'use strict';

  var VERSION = 4;

  /* Indicadores do país. "bom" diz se subir é bom (+1), ruim (-1) ou neutro (0). */
  var WORLD = {
    des:    { nome: 'Desemprego', bom: -1, min: 2, max: 40, inicial: 5.6, unidade: '%', desc: 'Parte da força de trabalho que procura emprego e não encontra. Começa no nível de 2025 no Brasil (IBGE).' },
    aut:    { nome: 'Automação', bom: 0, min: 0, max: 100, inicial: 20, desc: 'Quanto do trabalho do país já é feito por máquinas e IA (índice de 0 a 100). Não é bom nem ruim por si só.' },
    prod:   { nome: 'Produtividade', bom: 1, min: 0, max: 100, inicial: 50, desc: 'Quanto a economia produz por pessoa (índice; 50 é o nível de 2026).' },
    desig:  { nome: 'Desigualdade', bom: -1, min: 0, max: 100, inicial: 64, desc: 'Distância entre quem ganha mais e quem ganha menos (índice). O Brasil já começa alto.' },
    coesao: { nome: 'Coesão social', bom: 1, min: 0, max: 100, inicial: 58, desc: 'Confiança das pessoas umas nas outras e nas instituições. Quando cai muito, vêm protestos e instabilidade.' },
    contas: { nome: 'Contas públicas', bom: 1, min: 0, max: 100, inicial: 45, desc: 'Folga do governo para gastar com programas sociais e investimento (índice).' },
    adapt:  { nome: 'Qualificação', bom: 1, min: 0, max: 100, inicial: 40, desc: 'Capacidade dos trabalhadores de aprender funções novas quando as antigas mudam (índice).' }
  };
  var ME = {
    renda: { nome: 'Renda', bom: 1 },
    seg:   { nome: 'Segurança no emprego', bom: 1 },
    qual:  { nome: 'Sua qualificação', bom: 1 },
    bem:   { nome: 'Bem-estar', bom: 1 }
  };

  /* Roteiro da partida, em ordem. */
  var SCRIPT = [
    { t: 'cap', id: 'caminho', so: 'estudante' },
    { t: 'cap', id: 'atendimento' },
    { t: 'cap', id: 'resposta' },
    { t: 'periodo', de: 2026, ate: 2029 },
    { t: 'evento', ano: 2029 },
    { t: 'cap', id: 'voce1' },
    { t: 'periodo', de: 2029, ate: 2031 },
    { t: 'cap', id: 'sindicato' },
    { t: 'evento', ano: 2032 },
    { t: 'periodo', de: 2031, ate: 2033 },
    { t: 'cap', id: 'estrada' },
    { t: 'cap', id: 'escolas' },
    { t: 'periodo', de: 2033, ate: 2036 },
    { t: 'evento', ano: 2036 },
    { t: 'cap', id: 'voce2' },
    { t: 'periodo', de: 2036, ate: 2038 },
    { t: 'cap', id: 'protecao' },
    { t: 'evento', ano: 2040 },
    { t: 'periodo', de: 2038, ate: 2041 },
    { t: 'cap', id: 'ganhos' },
    { t: 'periodo', de: 2041, ate: 2045 },
    { t: 'fim' }
  ];

  /* Equivalências entre o caminho do estudante e os perfis prontos. */
  var CAMINHO_PERFIL = { cuidado: 'enfermagem', computacao: 'dev', trabalhar: 'atendente', manutencao: 'operador-tecnico', direito: 'advogado', pedagogia: 'professor',
    administracao: 'administrativo', contabeis: 'contador', psicologia: 'psicologo', medicina: 'medico',
    fisioterapia: 'fisio', educacaofisica: 'edfisica' };

  /* ------------------------------------------------------------------ util */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function round1(v) { return Math.round(v * 10) / 10; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* Gerador pseudoaleatório com semente (mulberry32): a mesma semente sempre
     gera a mesma partida, o que deixa o voltar/avançar e os testes estáveis. */
  function rand(s) {
    var t = (s.seed = (s.seed + 0x6D2B79F5) | 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function profileById(id) {
    for (var i = 0; i < ESF.PROFILES.length; i++) if (ESF.PROFILES[i].id === id) return ESF.PROFILES[i];
    return null;
  }

  /* ----------------------------------------------------------------- estado */
  function create(seed) {
    var world = {};
    Object.keys(WORLD).forEach(function (k) { world[k] = WORLD[k].inicial; });
    var s = {
      v: VERSION,
      seed: (seed === undefined ? (Date.now() ^ Math.floor(Math.random() * 1e9)) : seed) >>> 0,
      step: -1,
      fase: 'escolher',
      ano: 2026,
      world: world,
      me: null,
      perfil: null,
      flags: {},
      pendentes: [],
      ritmos: [],
      vistos: [],
      eventoAtual: null,
      resultado: null,
      relatorio: null,
      log: [],
      hist: [histPoint(2026, world)],
      inicioPeriodo: { world: clone(world), ano: 2026 }
    };
    return s;
  }

  function histPoint(ano, w) {
    return { ano: ano, des: round1(w.des), aut: Math.round(w.aut), prod: Math.round(w.prod), desig: Math.round(w.desig), coesao: Math.round(w.coesao), contas: Math.round(w.contas), adapt: Math.round(w.adapt) };
  }

  function setProfile(s, id) {
    var p = profileById(id);
    if (!p) throw new Error('Perfil desconhecido: ' + id);
    s.perfil = id;
    s.me = {
      renda: p.inicial.renda, seg: p.inicial.seg, qual: p.inicial.qual, bem: p.inicial.bem,
      exposicao: p.exposicao,
      ocupacao: p.nome.toLowerCase(),
      empregado: id !== 'estudante',
      emFormacao: false,
      caminho: null,
      marcos: [{ ano: 2026, texto: id === 'estudante' ? 'Terminou o ensino médio.' : 'Trabalha como ' + p.nome.toLowerCase() + '.' }]
    };
    s.step = -1;
    next(s);
    return s;
  }

  /* --------------------------------------------------------------- efeitos */
  function isWorldKey(k) { return Object.prototype.hasOwnProperty.call(WORLD, k); }
  function isMeKey(k) { return Object.prototype.hasOwnProperty.call(ME, k); }

  /* Aplica efeitos e devolve o quanto cada indicador realmente mudou. */
  function apply(s, efeitos) {
    var d = {};
    if (!efeitos) return d;
    Object.keys(efeitos).forEach(function (k) {
      var v = efeitos[k];
      if (isWorldKey(k)) {
        var before = s.world[k];
        s.world[k] = clamp(before + v, WORLD[k].min, WORLD[k].max);
        if (k === 'des') s.world[k] = round1(s.world[k]);
        d[k] = round1(s.world[k] - before);
      } else if (isMeKey(k) && s.me) {
        var b = s.me[k];
        s.me[k] = clamp(b + v, 0, 100);
        d[k] = round1(s.me[k] - b);
      }
    });
    return d;
  }

  function mergeDeltas(a, b) {
    Object.keys(b).forEach(function (k) { a[k] = round1((a[k] || 0) + b[k]); });
    return a;
  }

  /* Chaves de perfil que valem para a personagem atual (perfil + caminho escolhido). */
  function perfilKeys(s) {
    var keys = [s.perfil];
    if (s.me && s.me.caminho) {
      keys.push(s.me.caminho);
      if (CAMINHO_PERFIL[s.me.caminho]) keys.push(CAMINHO_PERFIL[s.me.caminho]);
    }
    return keys;
  }
  function matchPerfil(s, mapa) {
    if (!mapa) return null;
    var keys = perfilKeys(s);
    for (var i = 0; i < keys.length; i++) if (mapa[keys[i]]) return mapa[keys[i]];
    return null;
  }

  var CONDS = {
    coesaoAlta: function (s) { return s.world.coesao >= 50; },
    automacaoAlta: function (s) { return s.world.aut >= 50; }
  };

  /* ----------------------------------------------------------------- cenas */
  function currentStep(s) { return SCRIPT[s.step] || null; }

  function fill(text, s) {
    return String(text)
      .replace('{ocupacao}', s.me ? s.me.ocupacao : '')
      .replace('{contextoDesemprego}', contextoDesemprego(s));
  }
  function contextoDesemprego(s) {
    var d = s.world.des;
    if (d >= 14) return 'O desemprego está em ' + fmtPct(d) + ', o maior da história do país. Há gente acampada em frente a agências de emprego.';
    if (d >= 9) return 'O desemprego subiu para ' + fmtPct(d) + ' e preocupa. Quem perde o emprego demora cada vez mais para achar outro.';
    return 'O desemprego está em ' + fmtPct(d) + ', mas muita gente que trabalha caiu para funções piores e mais instáveis.';
  }
  function fmtPct(v) { return String(round1(v)).replace('.', ',') + '%'; }

  /* Monta o que a tela vai mostrar no passo atual. */
  function scene(s) {
    var st = currentStep(s);
    if (!st) return null;
    if (st.t === 'cap') {
      var c = ESF.CHAPTERS[st.id];
      var base = { tipo: 'decisao', id: st.id, ano: c.ano, ator: c.ator, titulo: c.titulo, papel: c.papel, situacao: c.situacao, opcoes: c.opcoes };
      if (c.variantes) {
        var v = pickVariant(s, c.variantes);
        base.papel = v.papel; base.situacao = v.situacao; base.opcoes = v.opcoes; base.variante = v.cond;
      }
      base.papel = fill(base.papel || '', s);
      base.situacao = base.situacao.map(function (p) { return fill(p, s); });
      return base;
    }
    if (st.t === 'evento') {
      var e = eventById(s.eventoAtual);
      return { tipo: 'evento', id: e.id, ano: st.ano, ator: e.ator, titulo: e.titulo, papel: e.papel, situacao: e.situacao, opcoes: e.opcoes, entrada: s.entradaEvento || null };
    }
    if (st.t === 'periodo') return { tipo: 'periodo', ano: st.ate, relatorio: s.relatorio };
    if (st.t === 'fim') return { tipo: 'fim', ano: 2045 };
    return null;
  }

  function pickVariant(s, variantes) {
    for (var i = 0; i < variantes.length; i++) {
      var c = variantes[i].cond;
      if (c === 'estudando' && s.me.emFormacao) return variantes[i];
      if (c === 'todos') return variantes[i];
      if (c === 'desempregado' && !s.me.empregado) return variantes[i];
      if (c === 'empregado' && s.me.empregado) return variantes[i];
    }
    return variantes[variantes.length - 1];
  }

  function eventById(id) {
    for (var i = 0; i < ESF.EVENTS.length; i++) if (ESF.EVENTS[i].id === id) return ESF.EVENTS[i];
    return null;
  }

  function pickEvent(s) {
    var cands = ESF.EVENTS.filter(function (e) { return s.vistos.indexOf(e.id) < 0 && e.cond(s); });
    if (!cands.length) cands = ESF.EVENTS.filter(function (e) { return s.vistos.indexOf(e.id) < 0; });
    if (!cands.length) cands = ESF.EVENTS.slice();
    var peso = function (e) { return typeof e.peso === 'function' ? e.peso(s) : (e.peso || 1); };
    var total = cands.reduce(function (a, e) { return a + peso(e); }, 0);
    var r = rand(s) * total;
    for (var i = 0; i < cands.length; i++) { r -= peso(cands[i]); if (r <= 0) return cands[i]; }
    return cands[cands.length - 1];
  }

  /* --------------------------------------------------------------- escolher */
  function findOption(sc, id) {
    for (var i = 0; i < sc.opcoes.length; i++) if (sc.opcoes[i].id === id) return sc.opcoes[i];
    return null;
  }

  function choose(s, optionId) {
    var sc = scene(s);
    if (!sc || (sc.tipo !== 'decisao' && sc.tipo !== 'evento')) throw new Error('Nada para escolher agora.');
    if (s.fase !== 'escolher') throw new Error('Escolha já feita neste passo.');
    var o = findOption(sc, optionId);
    if (!o) throw new Error('Opção desconhecida: ' + optionId);

    var deltas = apply(s, o.efeitos);
    var extras = [];
    var naVida = null;

    if (o.flags) Object.keys(o.flags).forEach(function (k) { s.flags[k] = o.flags[k]; });
    if (o.ritmo) s.ritmos.push({ mult: o.ritmo.mult, restantes: o.ritmo.periodos });

    /* Caminho do estudante */
    if (o.pessoa) {
      s.me.caminho = o.id;
      s.me.ocupacao = o.pessoa.ocupacao.toLowerCase();
      s.me.exposicao = o.pessoa.exposicao;
      s.me.empregado = o.id === 'trabalhar';
      s.me.emFormacao = o.id !== 'trabalhar';
      s.me.formadoEm = o.pessoa.formadoEm || 2029;
      s.me.marcos.push({ ano: sc.ano, texto: o.id === 'trabalhar' ? 'Começou a trabalhar como ' + s.me.ocupacao + '.' : 'Começou a estudar para ser ' + s.me.ocupacao + '.' });
    }

    /* Efeito na personagem */
    var pf = matchPerfil(s, o.perfil);
    if (pf) {
      mergeDeltas(deltas, apply(s, pf.efeitos));
      naVida = pf.texto;
    }
    if (o.escalaExposicao) {
      var esc = {};
      Object.keys(o.escalaExposicao).forEach(function (k) { esc[k] = Math.round(o.escalaExposicao[k] * (0.3 + s.me.exposicao)); });
      mergeDeltas(deltas, apply(s, esc));
    }
    if (o.escalaExposicaoDepois) {
      var ed = o.escalaExposicaoDepois, ef = {};
      Object.keys(ed.efeitos).forEach(function (k) { ef[k] = Math.round(ed.efeitos[k] * (0.2 + s.me.exposicao * 1.2)); });
      s.pendentes.push({ periodos: ed.periodos, efeitos: ef, texto: ed.texto, origem: sc.ano });
    }
    if (o.exigeQualificacao) {
      if (s.me.qual >= o.exigeQualificacao) {
        mergeDeltas(deltas, apply(s, { renda: 15, seg: 18, qual: 5 }));
        if (s.me.ocupacao.indexOf('sistemas de IA') < 0) s.me.ocupacao += ', responsável pelos sistemas de IA da sua equipe';
        s.me.exposicao = Math.max(0.15, s.me.exposicao * 0.5);
        extras.push('Você tinha a formação necessária e ficou com a vaga.');
        s.me.marcos.push({ ano: sc.ano, texto: 'Assumiu a supervisão dos sistemas de IA da sua área.' });
      } else {
        mergeDeltas(deltas, apply(s, { seg: 2 }));
        extras.push('A vaga foi para alguém com mais formação. Sua qualificação estava abaixo do que pediam.');
      }
    }
    if (o.recontratacao) {
      var apoio = s.flags.requalificacao || s.flags.seguroTransicao || s.world.adapt >= 52;
      if (apoio && s.world.des < 14) {
        s.pendentes.push({ periodos: 1, efeitos: { seg: 25, renda: 15 }, empregar: 'em uma função nova, depois do curso', texto: 'Consequência do curso de ' + sc.ano + ': com apoio do programa e vagas na área, você foi contratado(a) numa função nova.', origem: sc.ano });
        extras.push('O país tem programas de formação ligados a vagas, então suas chances são boas.');
      } else {
        s.pendentes.push({ periodos: 1, efeitos: { seg: 8 }, texto: 'Consequência do curso de ' + sc.ano + ': você terminou o curso, mas faltavam vagas na área.', origem: sc.ano });
        extras.push('Sem programa de apoio e com poucas vagas, o curso pode ajudar pouco.');
      }
    }
    if (o.aposta) {
      var chance = clamp(0.25 + (s.world.coesao - 40) / 100 + (10 - s.world.des) / 40, 0.1, 0.8);
      if (rand(s) < chance) {
        mergeDeltas(deltas, apply(s, { renda: 25, seg: 20, bem: 5 }));
        s.me.empregado = true; s.me.ocupacao = 'dono(a) de um pequeno negócio'; s.me.exposicao = 0.35;
        extras.push('Deu certo: o bairro abraçou o negócio e ele se paga.');
        s.me.marcos.push({ ano: sc.ano, texto: 'Abriu um pequeno negócio que deu certo.' });
      } else {
        mergeDeltas(deltas, apply(s, { renda: -10, bem: -10 }));
        extras.push('Não deu certo: o movimento foi fraco e o dinheiro da rescisão acabou.');
        s.me.marcos.push({ ano: sc.ano, texto: 'Abriu um pequeno negócio que fechou em menos de um ano.' });
      }
    }
    if (o.id === 'app' && s.me) { s.me.empregado = true; s.me.ocupacao = 'trabalhador(a) por aplicativo'; s.me.exposicao = 0.55; s.me.marcos.push({ ano: sc.ano, texto: 'Passou a trabalhar por aplicativo.' }); }

    if (o.depois) o.depois.forEach(function (d) { s.pendentes.push(Object.assign({ origem: sc.ano }, clone(d))); });

    if (sc.tipo === 'evento') s.vistos.push(sc.id);

    var entry = { ano: sc.ano, cena: sc.id, tipo: sc.tipo, ator: sc.ator, titulo: sc.titulo, opcao: o.id, texto: o.texto, deltas: deltas, nivel: o.realidade ? o.realidade.nivel : null };
    s.log.push(entry);
    s.resultado = { opcao: o.id, deltas: deltas, naVida: naVida, extras: extras };
    s.fase = 'resultado';
    return s.resultado;
  }

  /* ----------------------------------------------------------------- avançar */
  function stepApplies(s, st) {
    if (st.so && st.so !== s.perfil) return false;
    return true;
  }

  function next(s) {
    s.resultado = null;
    s.fase = 'escolher';
    s.entradaEvento = null;
    do { s.step++; } while (SCRIPT[s.step] && !stepApplies(s, SCRIPT[s.step]));
    var st = SCRIPT[s.step];
    if (!st) return s;
    if (st.t === 'cap') s.ano = ESF.CHAPTERS[st.id].ano;
    if (st.t === 'evento') {
      s.ano = st.ano;
      var e = pickEvent(s);
      s.eventoAtual = e.id;
      if (e.efeitosEntrada) s.entradaEvento = apply(s, e.efeitosEntrada);
    }
    if (st.t === 'periodo') { s.relatorio = runPeriod(s, st); s.ano = st.ate; s.fase = 'ler'; }
    if (st.t === 'fim') { s.ano = 2045; s.fase = 'fim'; }
    return s;
  }

  /* ----------------------------------------------------- dinâmica do período
     Modelo simples e transparente, inspirado na ideia de "deslocamento x
     reintegração" de Acemoglu e Restrepo: a automação tira tarefas de pessoas;
     qualificação, produtividade e novas ocupações devolvem parte delas. */
  var MODELO = {
    ritmoBase: 1.3,         // pontos de automação por ano, sem ninguém decidir nada
    deslocamento: 0.5,      // pontos percentuais de desemprego por ponto de automação
    absorcaoBase: 0.15,
    absorcaoQualificacao: 1.0, 
    absorcaoProdutividade: 0.002,
    absorcaoCuidado: 0.08,
    absorcaoJornada: 0.1,
    recuperacao: 0.3,       // quanto o mercado se recupera por período, rumo a ~6%
    desempregoNatural: 6,
    perdaQualificacao: 1.2  // habilidades ficam velhas sozinhas
  };

  function runPeriod(s, st) {
    var anos = st.ate - st.de;
    var w = s.world;
    var antes = clone(s.inicioPeriodo.world);
    var linhas = [];
    var pessoais = [];

    /* 1. A tecnologia avança sozinha, num ritmo que algumas decisões mudam */
    var mult = 1;
    s.ritmos.forEach(function (r) { if (r.restantes > 0) mult *= r.mult; });
    var drift = MODELO.ritmoBase * anos * mult;
    w.aut = clamp(w.aut + drift, 0, 100);
    s.ritmos.forEach(function (r) { r.restantes--; });
    s.ritmos = s.ritmos.filter(function (r) { return r.restantes > 0; });

    var P = Math.max(0, w.aut - antes.aut);
    var porDecisao = Math.max(0, P - drift);
    linhas.push({ k: 'tec', texto: 'A tecnologia avançou ' + round1(drift).toString().replace('.', ',') + ' pontos por conta própria' + (mult < 1 ? ', mais devagar que o normal por causa de decisões tomadas antes' : mult > 1 ? ', mais rápido que o normal por causa de decisões tomadas antes' : '') + '.' });
    if (porDecisao > 0.5) linhas.push({ k: 'dec', texto: 'As decisões deste período somaram mais ' + Math.round(porDecisao) + ' pontos de automação.' });

    /* 2. Deslocamento e absorção */
    var deslocados = P * MODELO.deslocamento;
    var taxa = clamp(
      MODELO.absorcaoBase + MODELO.absorcaoQualificacao * Math.pow(w.adapt / 100, 1.5) +
      MODELO.absorcaoProdutividade * (w.prod - 50) +
      (s.flags.cuidado ? MODELO.absorcaoCuidado : 0) +
      (s.flags.jornada ? MODELO.absorcaoJornada : 0), 0.05, 0.92);
    var absorvidos = deslocados * taxa;
    var recuperacao = Math.max(0, w.des - MODELO.desempregoNatural) * MODELO.recuperacao * (w.adapt / 100 + 0.1);
    var desAntes = w.des;
    w.des = round1(clamp(w.des + deslocados - absorvidos - recuperacao, WORLD.des.min, WORLD.des.max));
    linhas.push({ k: 'desl', texto: 'Máquinas e IA tiraram tarefas equivalentes a ' + fmtPct(deslocados) + ' da força de trabalho. Qualificação e novas ocupações reabsorveram ' + Math.round(taxa * 100) + '% dessas pessoas.' });

    /* 3. Efeitos de segunda ordem */
    var semAbrigo = deslocados - absorvidos;
    w.desig = clamp(w.desig + semAbrigo * 0.5 + P * 0.06 - (w.adapt - 50) * 0.05, 0, 100);
    w.prod = clamp(w.prod + P * 0.35, 0, 100);
    var dCoesao = -Math.max(0, w.des - 7.5) * 0.6 - Math.max(0, w.desig - 70) * 0.2 + (w.des < 8 && w.desig < 62 ? 1.5 : 0);
    w.coesao = clamp(w.coesao + dCoesao, 0, 100);
    w.contas = clamp(w.contas - Math.max(0, w.des - 6) * 0.6 + (w.prod - antes.prod) * 0.25, 0, 100);
    w.adapt = clamp(w.adapt - MODELO.perdaQualificacao * anos / 2, 0, 100);

    if (w.des - desAntes > 1.5) linhas.push({ k: 'alerta', texto: 'Mais gente perdeu o emprego do que conseguiu se recolocar, e isso pressiona as contas públicas (seguro-desemprego, menos impostos).' });
    if (w.desig > 72) linhas.push({ k: 'alerta', texto: 'Os ganhos da automação estão ficando concentrados em poucas mãos.' });
    if (w.coesao < 40) linhas.push({ k: 'alerta', texto: 'A confiança nas instituições está baixa. Protestos ficam mais prováveis.' });

    /* 4. Consequências atrasadas que vencem agora */
    var atrasadas = [];
    s.pendentes.forEach(function (p) { p.periodos--; });
    var vencidas = s.pendentes.filter(function (p) { return p.periodos <= 0; });
    s.pendentes = s.pendentes.filter(function (p) { return p.periodos > 0; });
    vencidas.forEach(function (p) {
      var usar = p;
      if (p.cond && CONDS[p.cond] && !CONDS[p.cond](s) && p.senao) usar = p.senao;
      var d = apply(s, usar.efeitos);
      var pf = matchPerfil(s, usar.perfil);
      if (pf) { mergeDeltas(d, apply(s, pf.efeitos)); pessoais.push(pf.texto); }
      if (p.exposicaoMult && s.me) { s.me.exposicao = Math.max(0.1, s.me.exposicao * p.exposicaoMult); s.me.marcos.push({ ano: st.ate, texto: 'Mudou para uma função menos exposta à automação.' }); }
      if (p.empregar && s.me && !s.me.empregado) { s.me.empregado = true; s.me.ocupacao = 'profissional ' + p.empregar; s.me.exposicao = Math.max(0.2, s.me.exposicao * 0.7); s.me.marcos.push({ ano: st.ate, texto: 'Voltou a trabalhar depois de um curso.' }); }
      atrasadas.push({ texto: usar.texto, deltas: d });
    });

    /* 5. A vida da personagem */
    if (s.me) pessoais = pessoais.concat(personalPeriod(s, st, P, antes));

    s.hist.push(histPoint(st.ate, w));
    var depois = clone(w);
    s.inicioPeriodo = { world: clone(w), ano: st.ate };
    return { de: st.de, ate: st.ate, antes: antes, depois: depois, linhas: linhas, atrasadas: atrasadas, pessoais: pessoais, me: s.me ? clone(s.me) : null };
  }

  function personalPeriod(s, st, P, antes) {
    var me = s.me, w = s.world, out = [];
    var estudando = me.emFormacao && st.ate < (me.formadoEm || 2029);
    if (estudando) {
      me.renda = clamp(me.renda - 1, 0, 100); me.qual = clamp(me.qual + 4, 0, 100);
      out.push('Você continua estudando. A formatura está prevista para ' + me.formadoEm + '.');
    } else if (me.emFormacao) {
      me.emFormacao = false; me.empregado = true; me.seg = clamp(me.seg + 25, 0, 100); me.renda = clamp(me.renda + 15, 0, 100);
      out.push('Você terminou a formação e começou a trabalhar como ' + me.ocupacao + '.');
      me.marcos.push({ ano: st.ate, texto: 'Começou a trabalhar como ' + me.ocupacao + '.' });
    }
    if (estudando) { /* ainda na faculdade: não entra nem sai do mercado */ }
    else if (me.empregado) {
      var perda = P * me.exposicao * 1.5 * (1 - me.qual / 160) + Math.max(0, w.des - 8) * 0.4;
      var ganho = (w.adapt - 45) * 0.06 + (s.flags.acordoColetivo && s.flags.sindicalizado ? 4 : 0);
      me.seg = clamp(me.seg + ganho - perda, 0, 100);
      me.renda = clamp(me.renda + (w.prod - antes.prod) * 0.5 * (1 - (w.desig - 50) / 100) - (me.seg < 35 ? 2 : 0), 0, 100);
      if (me.seg < 20) {
        me.empregado = false;
        me.renda = clamp(me.renda - 20, 5, 100);
        me.bem = clamp(me.bem - 12, 0, 100);
        out.push('Você perdeu o emprego. Sua função de ' + me.ocupacao + ' foi uma das que mais encolheram.');
        me.marcos.push({ ano: st.ate, texto: 'Perdeu o emprego como ' + me.ocupacao + '.' });
      }
    } else {
      var chance = me.qual * 0.5 + w.adapt * 0.5;
      if (chance > 48 + (w.des - 6) * 1.5) {
        me.empregado = true; me.seg = 45; me.renda = clamp(me.renda + 15, 0, 100);
        me.exposicao = Math.max(0.2, me.exposicao * 0.8);
        me.ocupacao = me.ocupacao.indexOf('nova função') >= 0 ? me.ocupacao : 'profissional em uma nova função';
        out.push('Você conseguiu voltar ao mercado de trabalho, numa função diferente da que tinha antes.');
        me.marcos.push({ ano: st.ate, texto: 'Voltou a trabalhar numa função nova.' });
      } else {
        me.renda = clamp(me.renda - 3, 0, 100); me.bem = clamp(me.bem - 4, 0, 100);
        out.push('Você continua procurando trabalho. Com o desemprego em ' + fmtPct(w.des) + ', a concorrência por vaga está grande.');
      }
    }
    if (s.flags.rendaBasica) { me.renda = Math.max(me.renda, 30); me.bem = clamp(me.bem + 3, 0, 100); }
    if (s.flags.jornada) me.bem = clamp(me.bem + 2, 0, 100);
    me.bem = clamp(me.bem + (me.renda - 45) * 0.05 + (me.seg - 50) * 0.04 + (w.coesao - 50) * 0.04, 0, 100);
    ['renda', 'seg', 'qual', 'bem'].forEach(function (k) { me[k] = Math.round(me[k]); });
    return out;
  }

  /* ------------------------------------------------------------------- final */
  function ending(s) {
    var w = s.world, e = null;
    for (var i = 0; i < ESF.ENDINGS.length; i++) if (ESF.ENDINGS[i].cond(w, s)) { e = ESF.ENDINGS[i]; break; }

    /* Decisões que mais pesaram: soma ponderada das mudanças que cada escolha causou */
    var pesos = { des: 4, desig: 1, coesao: 1, aut: 0.5, prod: 0.6, contas: 0.5, adapt: 0.8 };
    var ranking = s.log.filter(function (l) { return l.tipo === 'decisao' && l.ator !== 'voce'; }).map(function (l) {
      var score = 0;
      Object.keys(l.deltas).forEach(function (k) { if (pesos[k]) score += Math.abs(l.deltas[k]) * pesos[k]; });
      return { l: l, score: score };
    }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3).map(function (x) { return x.l; });

    return { final: e, mundo: clone(w), decisivas: ranking, pessoa: personalEnding(s), niveis: realityCount(s) };
  }

  /* Mesmas faixas do painel "Sua vida": péssima, ruim, mediana, boa, ótima */
  function faixa(v) { return v >= 80 ? 'ótima' : v >= 60 ? 'boa' : v >= 40 ? 'mediana' : v >= 20 ? 'ruim' : 'péssima'; }

  function personalEnding(s) {
    var me = s.me;
    if (!me) return null;
    var p = profileById(s.perfil);
    var frase;
    if (me.empregado) frase = 'Em 2045 você trabalha como ' + me.ocupacao + '. Sua renda é ' + faixa(me.renda) + ' e sua segurança no emprego é ' + faixa(me.seg) + '.';
    else frase = 'Em 2045 você está sem emprego fixo. Sua renda é ' + faixa(me.renda) + '.';
    var aperto = me.renda < 35 || (me.empregado && me.seg < 30) || !me.empregado;
    var bem = me.bem >= 60 ? (aperto ? 'O dinheiro está curto e o futuro é incerto, mas no dia a dia você está bem.' : 'No geral, você está bem.')
      : me.bem >= 40 ? 'Dá para levar, mas com aperto e preocupação.' : 'Os últimos anos foram duros, e isso pesa na sua saúde e no seu humor.';
    var perdeu = me.marcos.some(function (m) { return /Perdeu o emprego/.test(m.texto); });
    var obs = perdeu ? 'Você passou por pelo menos um desemprego no caminho, mesmo com as decisões certas ou erradas que tomou.' : '';
    return { frase: frase, bem: bem, obs: obs, marcos: me.marcos, perfilNome: p ? p.nome : '', me: clone(me) };
  }

  function realityCount(s) {
    var c = { acontece: 0, plausivel: 0, especulacao: 0 };
    s.log.forEach(function (l) { if (l.nivel && c[l.nivel] !== undefined) c[l.nivel]++; });
    return c;
  }

  ESF.Engine = {
    VERSION: VERSION, WORLD: WORLD, ME: ME, SCRIPT: SCRIPT, MODELO: MODELO,
    create: create, setProfile: setProfile, scene: scene, choose: choose, next: next, ending: ending,
    profileById: profileById, perfilKeys: perfilKeys, eventById: eventById, clone: clone, fmtPct: fmtPct, round1: round1,
    totalDecisions: function (s) { return SCRIPT.filter(function (st) { return (st.t === 'cap' || st.t === 'evento') && stepApplies(s, st); }).length; },
    decisionsDone: function (s) { return s.log.length; }
  };
})(typeof window !== 'undefined' ? (window.ESF = window.ESF || {}) : (global.ESF = global.ESF || {}));
