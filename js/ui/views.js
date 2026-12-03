/*
 * Telas do jogo. Cada função recebe dados e devolve HTML (texto).
 * Quem liga os botões e troca de tela é o js/app.js.
 */
(function (ESF) {
  'use strict';

  var E = function () { return ESF.Engine; };

  var ATORES = {
    voce: 'Você', empresa: 'Empresa', governo: 'Governo', trabalhadores: 'Trabalhadores',
    educacao: 'Educação', sociedade: 'Sociedade', mundo: 'Mundo'
  };
  var NIVEIS = {
    acontece: { nome: 'Já acontece', desc: 'Existe hoje, em algum lugar, com registro confiável.' },
    plausivel: { nome: 'Plausível', desc: 'Pode acontecer nos próximos anos com a tecnologia e as regras que já existem.' },
    especulacao: { nome: 'Especulação', desc: 'Nunca foi feito nessa escala. Pode até acontecer, mas é aposta.' }
  };

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(v, casas) { return String(casas ? E().round1(v) : Math.round(v)).replace('.', ','); }

  /* ------------------------------------------------------------------ peças */
  function actorChip(ator) {
    return '<span class="actor" data-actor="' + esc(ator) + '">' + esc(ATORES[ator] || ator) + '</span>';
  }

  function stampMini(nivel) {
    return '<span class="stamp-mini ' + nivel + '"><i aria-hidden="true"></i>' + NIVEIS[nivel].nome + '</span>';
  }

  function band(k, v) {
    var W = E().WORLD[k];
    if (!W || W.bom === 0) return '';
    if (k === 'des') return v <= 7 ? 'ok' : v <= 11 ? 'warn' : 'risk';
    if (W.bom < 0) return v <= 55 ? 'ok' : v <= 70 ? 'warn' : 'risk';
    return v >= 55 ? 'ok' : v >= 35 ? 'warn' : 'risk';
  }
  /* Indicadores pessoais aparecem em palavras, não em número */
  var NIVEL_PESSOAL = [
    { min: 80, nome: 'Ótimo', cls: 'ok' },
    { min: 60, nome: 'Bom', cls: 'ok' },
    { min: 40, nome: 'Mediano', cls: 'warn' },
    { min: 20, nome: 'Ruim', cls: 'risk' },
    { min: 0, nome: 'Péssimo', cls: 'risk' }
  ];
  function nivelPessoal(v) { for (var i = 0; i < NIVEL_PESSOAL.length; i++) if (v >= NIVEL_PESSOAL[i].min) return NIVEL_PESSOAL[i]; return NIVEL_PESSOAL[4]; }

  function deltaChips(deltas) {
    var keys = Object.keys(deltas || {}).filter(function (k) { return Math.abs(deltas[k]) >= 0.1; });
    if (!keys.length) return '<p class="note">Nenhum indicador mudou de imediato.</p>';
    var order = ['des', 'aut', 'prod', 'desig', 'coesao', 'contas', 'adapt', 'renda', 'seg', 'qual', 'bem'];
    keys.sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
    return '<ul class="deltas">' + keys.map(function (k) {
      var v = deltas[k];
      var info = E().WORLD[k] || E().ME[k];
      var bom = info.bom, cls = bom === 0 ? 'neutral' : (v * bom > 0 ? 'good' : 'bad');
      var pessoal = !!E().ME[k];
      var txt = pessoal ? ((v > 0 ? 'subiu' : 'caiu') + (Math.abs(v) >= 20 ? ' muito' : Math.abs(v) < 6 ? ' um pouco' : ''))
        : (v > 0 ? '+' : '−') + num(Math.abs(v), k === 'des') + (k === 'des' ? ' p.p.' : '');
      var quem = pessoal ? ' (você)' : '';
      var leitura = bom === 0 ? '' : (cls === 'good' ? ', melhorou' : ', piorou');
      return '<li class="delta ' + cls + '"><span>' + esc(info.nome) + quem + '</span><b aria-label="' + esc(txt + leitura) + '">' + txt + '</b></li>';
    }).join('') + '</ul>';
  }

  function sourcesList(ids) {
    return '<ul class="sources">' + (ids || []).map(function (id) {
      var f = ESF.SOURCES[id];
      if (!f) return '';
      return '<li><a href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(f.curto) + '</a>: ' + esc(f.resumo) + '</li>';
    }).join('') + '</ul>';
  }

  /* ------------------------------------------------------------------ topo */
  function topbar(o) {
    var track = '';
    if (o.progresso != null) {
      var pct = Math.round(o.progresso * 100);
      track = '<div class="track" aria-label="Linha do tempo: ano ' + o.ano + ' de 2045">' +
        '<span>2026</span><div class="track-bar"><div class="track-fill" style="width:' + pct + '%"></div><div class="track-dot" style="left:' + pct + '%"></div></div><span>2045</span></div>';
    }
    return '<a class="wordmark" href="#" data-act="titulo">Escolha seu <span>Futuro</span></a>' + track +
      (o.voltar ? '<button class="btn-icon" data-act="voltar" aria-label="Voltar uma etapa" title="Voltar uma etapa (seta para a esquerda)"' + (o.podeVoltar ? '' : ' disabled') + '>' + iconBack() + '</button>' : '') +
      '<button class="btn-text" data-act="sobre">Sobre<span class="hide-s"> o projeto</span></button>' +
      '<button class="btn-icon" data-act="config" aria-label="Configurações" title="Configurações">' + iconGear() + '</button>';
  }
  function iconBack() { return '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function iconGear() { return '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'; }

  /* --------------------------------------------------------------- abertura */
  function title(o) {
    var finais = o.finais.length;
    return '<section class="hero reveal">' +
      '<h1><span class="line">O primeiro desemprego</span><span class="line">global causado por máquinas</span><span class="line">pode acontecer?</span></h1>' +
      '<p class="lead">Um jogo de decisões sobre automação, inteligência artificial e trabalho. De 2026 a 2045 você decide como empresa, governo, sindicato, escola e como uma pessoa comum. O futuro que aparece no final é consequência dessas escolhas.</p>' +
      '<div class="actions">' +
      (o.salvo ? '<button class="btn btn-primary" data-act="continuar-salvo">Continuar partida de ' + o.salvo.state.ano + '</button><button class="btn btn-ghost" data-act="novo">Começar do zero</button>'
        : '<button class="btn btn-primary" data-act="novo">Começar</button>') +
      '<button class="btn btn-ghost" data-act="sobre">Como o jogo foi feito</button>' +
      '</div>' +
      '<p class="hero-foot">Projeto acadêmico do Senac São Paulo. Leva de 10 a 15 minutos.' +
      (finais ? ' Você já descobriu ' + finais + ' de ' + ESF.ENDINGS.length + ' finais.' : '') + '</p>' +
      '</section>';
  }

  function howTo() {
    return '<section class="stage">' +
      '<h1 tabindex="-1" style="font-size:var(--t-3xl)">Antes de começar</h1>' +
      '<div class="howto">' +
      '<div><h2>Você vai trocar de lugar</h2><p>Cada capítulo coloca você num papel diferente: a diretora de uma empresa, alguém do governo, o sindicato, a escola técnica. Também tem uma personagem que é você mesmo, tentando se virar no meio disso tudo. Todas as decisões afetam o mesmo país.</p></div>' +
      '<div><h2>Nenhuma escolha é só boa ou só ruim</h2><p>Depois de cada decisão o jogo mostra o que mudou, quem ganhou e quem perdeu. Algumas consequências só aparecem anos depois.</p></div>' +
      '<div><h2>O selo de realidade</h2><p>Cada escolha recebe um selo dizendo se aquilo já acontece hoje, se é plausível para os próximos anos ou se ainda é especulação, com as fontes.</p>' +
      '<div class="legend">' + stampMini('acontece') + stampMini('plausivel') + stampMini('especulacao') + '</div></div>' +
      '<div><h2>Os números são de mentira, a lógica não</h2><p>Os indicadores são uma simplificação feita para o jogo. As situações, os casos e os estudos citados são reais.</p></div>' +
      '</div>' +
      '<div class="actions"><button class="btn btn-primary" data-act="ir-perfil">Escolher minha personagem</button></div>' +
      '</section>';
  }

  function profiles() {
    return '<section class="stage wide">' +
      '<h1 tabindex="-1" style="font-size:var(--t-3xl)">Quem é você em 2026?</h1>' +
      '<p class="role" style="max-width:40rem">Essa pessoa vai atravessar os próximos 19 anos com você. Além das profissões mais ligadas à automação, estão aqui as dos 10 cursos com mais alunos no Brasil (Censo da Educação Superior 2024). O nível de exposição é uma estimativa baseada nos estudos citados.</p>' +
      '<div class="profiles">' + ESF.PROFILES.map(function (p) {
        if (p.escolheCaminho) return featuredProfile(p);
        var nivel = p.exposicao >= 0.6 ? 'alta' : p.exposicao >= 0.35 ? 'média' : 'baixa';
        if (p.escolheCaminho) nivel = 'depende do seu caminho';
        return '<button class="profile" data-act="perfil" data-id="' + p.id + '">' +
          '<span class="area">' + esc(p.area || '') + '</span>' +
          '<h3>' + esc(p.nome) + '</h3><span class="age">' + p.idade + ' anos</span>' +
          '<p>' + esc(p.resumo) + '</p>' +
          '<div class="expo">Exposição à automação: <b>' + nivel + '</b>' +
          (p.escolheCaminho ? '' : '<div class="expo-bar" aria-hidden="true"><i style="width:' + Math.round(p.exposicao * 100) + '%"></i></div>') + '</div>' +
          '</button>';
      }).join('') + '</div></section>';
  }

  /* O recém-formado fica por último e em destaque: é a personagem mais personalizável. */
  function featuredProfile(p) {
    var cursos = ESF.CHAPTERS.caminho.opcoes.map(function (o) { return o.curto || o.texto.replace(/ \(.*\)$/, '').replace(/^(Faculdade de |Curso técnico em |Licenciatura em )/, ''); });
    return '<button class="profile featured" data-act="perfil" data-id="' + p.id + '">' +
      '<div class="featured-text"><span class="badge">Mais personalizável</span>' +
      '<h3>' + esc(p.nome) + '</h3><span class="age">' + p.idade + ' anos</span>' +
      '<p>' + esc(p.resumo) + ' Você escolhe o curso, e cada um muda quanto tempo você fica estudando, quanto ganha no começo e quanto a automação ameaça sua profissão.</p></div>' +
      '<div class="featured-courses"><span class="note">' + cursos.length + ' caminhos para escolher</span><ul>' +
      cursos.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' +
      '</button>';
  }

  /* --------------------------------------------------------------- decisão */
  function scene(sc, s) {
    var r = s.resultado;
    var chosen = r ? r.opcao : null;
    var html = '<article class="scene" data-actor="' + esc(sc.ator) + '">' +
      '<div class="scene-head"><span class="year">' + sc.ano + '</span>' + actorChip(sc.ator) + (sc.tipo === 'evento' ? '<span class="note">Acontecimento inesperado</span>' : '') + '</div>' +
      '<p class="role">' + esc(sc.papel) + '</p>' +
      '<h1 tabindex="-1">' + esc(sc.titulo) + '</h1>' +
      '<div class="situacao">' + sc.situacao.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>';
    if (sc.entrada && Object.keys(sc.entrada).length) {
      html += '<div class="entrada"><b>Antes de você decidir, a crise já fez estrago:</b>' + deltaChips(sc.entrada) + '</div>';
    }
    html += '<ul class="options' + (sc.opcoes.length > 6 ? ' many' : '') + '" aria-label="Opções">' + sc.opcoes.map(function (o, i) {
      var cls = chosen ? (o.id === chosen ? ' is-chosen' : ' is-other') : '';
      return '<li><button class="option' + cls + '" data-act="escolher" data-id="' + esc(o.id) + '"' + (chosen ? ' disabled' : '') +
        (i < 9 ? ' aria-keyshortcuts="' + (i + 1) + '"' : '') + '>' + esc(o.texto) + '</button></li>';
    }).join('') + '</ul>';
    if (r) html += outcome(sc, r, s);
    return html + '</article>';
  }

  function outcome(sc, r, s) {
    var o = null;
    sc.opcoes.forEach(function (x) { if (x.id === r.opcao) o = x; });
    var rl = o.realidade;
    return '<section class="outcome" aria-live="polite" aria-labelledby="out-h">' +
      '<h2 id="out-h" tabindex="-1">O que aconteceu</h2>' +
      '<p>' + esc(o.resultado) + '</p>' +
      (r.extras || []).map(function (x) { return '<p class="extra">' + esc(x) + '</p>'; }).join('') +
      deltaChips(r.deltas) +
      '<div class="sides"><div><h3>Quem ganha</h3><ul>' + o.ganham.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div>' +
      '<div><h3>Quem perde</h3><ul>' + o.perdem.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div></div>' +
      (r.naVida ? '<div class="life"><b>Na sua vida</b>' + esc(r.naVida) + '</div>' : '') +
      '<div class="reality">' +
      '<div class="stamp stamp-in ' + rl.nivel + '" role="img" aria-label="Selo de realidade: ' + NIVEIS[rl.nivel].nome + '">' + NIVEIS[rl.nivel].nome + '</div>' +
      '<div><h3>Isso é real?</h3><p class="note" style="margin:0">' + esc(NIVEIS[rl.nivel].desc) + '</p>' +
      '<details class="more-info"><summary>Saber mais</summary><p>' + esc(rl.texto) + '</p>' + sourcesList(rl.fontes) + '</details></div>' +
      '</div>' +
      '<div class="actions"><button class="btn btn-primary" data-act="seguir">Continuar</button></div>' +
      '</section>';
  }

  /* ------------------------------------------------------------ painel lateral */
  function panel(s, aberto) {
    var w = s.world, W = E().WORLD;
    var meters = Object.keys(W).map(function (k) {
      var v = w[k];
      var pct = k === 'des' ? Math.min(100, v / 25 * 100) : v;
      var val = k === 'des' ? num(v, true) + '%' : num(v);
      return '<div class="meter ' + band(k, v) + (k === 'des' ? ' big' : '') + '" title="' + esc(W[k].desc) + '">' +
        '<dt>' + esc(W[k].nome) + '</dt><dd>' + val + '</dd>' +
        '<div class="bar" aria-hidden="true"><i style="width:' + pct + '%"></i></div></div>';
    }).join('');
    var me = s.me, pessoa = '';
    if (me) {
      var situ = me.emFormacao ? 'estudando' : me.empregado ? 'trabalhando' : 'sem emprego';
      pessoa = '<section><h2>Sua vida</h2><p class="note">' + esc(cap(me.ocupacao)) + ', ' + situ + '.</p><dl class="meters">' +
        Object.keys(E().ME).map(function (k) {
          var n = nivelPessoal(me[k]);
          return '<div class="meter ' + n.cls + '"><dt>' + esc(E().ME[k].nome) + '</dt><dd class="word">' + n.nome + '</dd><div class="bar" aria-hidden="true"><i style="width:' + Math.max(4, me[k]) + '%"></i></div></div>';
        }).join('') + '</dl></section>';
    }
    return '<aside class="panel' + (aberto ? ' open' : '') + '" aria-label="Painel do país">' +
      '<button class="panel-toggle" data-act="painel" aria-expanded="' + (aberto ? 'true' : 'false') + '">' +
      '<span class="sum">Desemprego <b>' + num(w.des, true) + '%</b>, automação <b>' + num(w.aut) + '</b></span><span>' + (aberto ? 'Esconder painel' : 'Ver painel') + '</span></button>' +
      '<div class="panel-body"><section><h2>O país</h2><dl class="meters">' + meters + '</dl>' +
      '<p class="note" style="margin-top:.6rem">Passe o mouse sobre um indicador para ver o que ele mede.</p></section>' + pessoa + '</div></aside>';
  }
  function cap(t) { t = String(t || ''); return t.charAt(0).toUpperCase() + t.slice(1); }

  /* ------------------------------------------------------------ relatório */
  function report(rel, s) {
    var W = E().WORLD;
    var rows = Object.keys(W).map(function (k) {
      var a = rel.antes[k], d = rel.depois[k], diff = d - a;
      var f = function (v) { return k === 'des' ? num(v, true) + '%' : num(v); };
      var cls = W[k].bom === 0 || Math.abs(diff) < 0.5 ? '' : (diff * W[k].bom > 0 ? 'good' : 'bad');
      return '<tr><td>' + esc(W[k].nome) + '</td><td>' + f(a) + '</td><td>' + f(d) + '</td><td class="' + cls + '" style="color:var(--' + (cls || 'muted') + ')">' + (diff > 0 ? '+' : diff < 0 ? '−' : '') + (k === 'des' ? num(Math.abs(diff), true) : num(Math.abs(diff))) + '</td></tr>';
    }).join('');
    return '<article class="report">' +
      '<div class="scene-head"><span class="year">' + rel.ate + '</span><span class="note">Enquanto isso</span></div>' +
      '<h1 tabindex="-1">De ' + rel.de + ' a ' + rel.ate + '</h1>' +
      '<ul class="report-list">' + rel.linhas.map(function (l) { return '<li class="' + l.k + '">' + esc(l.texto) + '</li>'; }).join('') + '</ul>' +
      (rel.atrasadas.length ? '<h2 style="font-size:var(--t-lg);margin:1.2rem 0 .4rem">Decisões antigas que deram resultado agora</h2>' +
        rel.atrasadas.map(function (a) { return '<div class="late"><p style="margin:0">' + esc(a.texto) + '</p>' + deltaChips(a.deltas) + '</div>'; }).join('') : '') +
      (rel.pessoais.length ? '<div class="life"><b>Na sua vida</b>' + rel.pessoais.map(esc).join(' ') + '</div>' : '') +
      '<h2 style="font-size:var(--t-lg);margin:1.4rem 0 .2rem">Como o país mudou no período</h2>' +
      '<table class="compare"><thead><tr><th>Indicador</th><th>' + rel.de + '</th><th>' + rel.ate + '</th><th>Mudança</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      lineChart('Desemprego ao longo do tempo (%)', s.hist, [{ k: 'des', nome: 'Desemprego', cls: 'line-des', c: 'var(--bad)' }], 0, Math.max(14, maxOf(s.hist, 'des') + 2), true) +
      '<div class="actions"><button class="btn btn-primary" data-act="seguir">Continuar</button></div>' +
      '</article>';
  }
  function maxOf(h, k) { return h.reduce(function (m, p) { return Math.max(m, p[k]); }, 0); }

  /* SVG de linhas desenhado à mão, sem biblioteca. */
  function lineChart(titulo, hist, series, yMin, yMax, decimal) {
    var Wd = 560, H = 190, L = 34, R = 14, T = 12, B = 26;
    var x0 = 2026, x1 = 2045;
    var X = function (ano) { return L + (ano - x0) / (x1 - x0) * (Wd - L - R); };
    var Y = function (v) { return T + (1 - (v - yMin) / (yMax - yMin)) * (H - T - B); };
    var ticks = [], step = (yMax - yMin) > 40 ? 25 : (yMax - yMin) > 16 ? 5 : 2;
    for (var t = Math.ceil(yMin / step) * step; t <= yMax; t += step) ticks.push(t);
    var g = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" role="img" aria-label="' + esc(titulo) + ': ' +
      series.map(function (se) { return se.nome + ' ' + hist.map(function (p) { return p.ano + ' ' + num(p[se.k], decimal); }).join(', '); }).join('; ') + '">';
    ticks.forEach(function (t) { g += '<line class="axis" x1="' + L + '" x2="' + (Wd - R) + '" y1="' + Y(t) + '" y2="' + Y(t) + '"/><text class="tick" x="' + (L - 6) + '" y="' + (Y(t) + 4) + '" text-anchor="end">' + t + '</text>'; });
    [2026, 2030, 2035, 2040, 2045].forEach(function (a) { g += '<text class="tick" x="' + X(a) + '" y="' + (H - 6) + '" text-anchor="middle">' + a + '</text>'; });
    series.forEach(function (se) {
      var pts = hist.map(function (p) { return X(p.ano).toFixed(1) + ',' + Y(p[se.k]).toFixed(1); }).join(' ');
      g += '<polyline class="series ' + se.cls + '" points="' + pts + '"/>';
      hist.forEach(function (p, i) { if (i === hist.length - 1) g += '<circle class="pt" cx="' + X(p.ano) + '" cy="' + Y(p[se.k]) + '" r="4.5" style="fill:' + se.c + '"/><text class="tick" x="' + (X(p.ano) - 8) + '" y="' + (Y(p[se.k]) - 9) + '" text-anchor="end" style="fill:' + se.c + ';font-weight:700">' + num(p[se.k], decimal) + '</text>'; });
    });
    g += '</svg>';
    var legend = series.length > 1 ? '<div class="chart-legend">' + series.map(function (se) { return '<span style="--c:' + se.c + '">' + esc(se.nome) + '</span>'; }).join('') + '</div>' : '';
    return '<figure class="chart" style="margin-left:0;margin-right:0"><h3>' + esc(titulo) + '</h3>' + g + legend + '</figure>';
  }

  /* ------------------------------------------------------------------ final */
  function ending(res, s, finais) {
    var f = res.final, p = res.pessoa, n = res.niveis;
    var totalSel = n.acontece + n.plausivel + n.especulacao;
    var html = '<article class="stage wide">' +
      '<section class="verdict">' +
      '<p class="q">O primeiro desemprego global causado por máquinas pode acontecer?</p>' +
      '<p class="a" tabindex="-1" id="final-a">' + esc(f.resposta) + '</p>' +
      '<h2>Final: ' + esc(f.titulo) + '</h2>' +
      '<p style="max-width:42rem;font-size:var(--t-lg)">' + esc(f.texto) + '</p>' +
      '<p class="lesson">' + esc(f.licao) + '</p>' +
      '</section>' +
      '<div class="charts-2">' +
      lineChart('Desemprego (%)', s.hist, [{ k: 'des', nome: 'Desemprego', cls: 'line-des', c: 'var(--bad)' }], 0, Math.max(16, maxOf(s.hist, 'des') + 2), true) +
      lineChart('Automação e desigualdade (índice)', s.hist, [{ k: 'aut', nome: 'Automação', cls: 'line-aut', c: 'var(--lamp)' }, { k: 'desig', nome: 'Desigualdade', cls: 'line-desig', c: 'var(--a-educacao)' }], 0, 100) +
      '</div>' +
      '<div class="end-grid"><div>' +
      '<section class="card"><h2>As decisões que mais pesaram</h2><ol class="decisive">' + res.decisivas.map(function (d) {
        return '<li><span class="y">' + d.ano + ', ' + esc(ATORES[d.ator]) + '</span><br>' + esc(d.titulo) + ': <b>' + esc(d.texto) + '</b>' + deltaChips(d.deltas) + '</li>';
      }).join('') + '</ol></section>' +
      '<section class="card"><h2>Você, em 2045</h2><p>' + esc(p.frase) + ' ' + esc(p.bem) + '</p>' + (p.obs ? '<p class="note">' + esc(p.obs) + '</p>' : '') +
      '<details class="more"><summary>Sua trajetória</summary><ol class="timeline">' + p.marcos.map(function (m) { return '<li data-actor="voce"><span class="y">' + m.ano + '</span> ' + esc(m.texto) + '</li>'; }).join('') + '</ol></details></section>' +
      '<section class="card"><h2>Todas as suas escolhas</h2><ol class="timeline">' + s.log.map(function (l) {
        return '<li data-actor="' + esc(l.ator) + '"><span class="y">' + l.ano + '</span> ' + esc(ATORES[l.ator]) + ': ' + esc(l.texto) + (l.nivel ? ' <span class="note">(' + NIVEIS[l.nivel].nome.toLowerCase() + ')</span>' : '') + '</li>';
      }).join('') + '</ol></section>' +
      '</div><div>' +
      '<section class="card"><h2>E na vida real, hoje?</h2>' +
      '<p class="fact">O Brasil fechou 2025 com desemprego de 5,6%, o menor desde 2012. Ainda não há sinal de desemprego em massa por IA aqui nem nos EUA.</p>' +
      '<p class="fact">Mas os primeiros efeitos aparecem em jovens e em funções de entrada, nos EUA e no Brasil.</p>' +
      '<p class="fact">Previsões variam muito: um estudo famoso falou em 47% dos empregos em risco, outro chegou a 9% olhando tarefa por tarefa.</p>' +
      sourcesList(['ibge2025', 'yale2025', 'canaries2025', 'duque2026', 'frey2013', 'arntz2016']) +
      '<p class="note" style="margin-top:.8rem">Das suas ' + totalSel + ' escolhas, ' + n.acontece + ' já acontecem hoje, ' + n.plausivel + ' são plausíveis e ' + n.especulacao + ' são especulação.</p></section>' +
      '<section class="card"><h2>Finais descobertos: ' + finais.length + ' de ' + ESF.ENDINGS.length + '</h2><ul class="endings">' + ESF.ENDINGS.map(function (e) {
        var visto = finais.indexOf(e.id) >= 0, atual = e.id === f.id;
        return '<li class="' + (atual ? 'current' : visto ? '' : 'locked') + '"><b>' + (visto ? esc(e.titulo) : 'Final ainda não descoberto') + '</b>' + (atual ? '<span>este</span>' : '') + '</li>';
      }).join('') + '</ul><p class="note" style="margin-top:.6rem">Cada partida sorteia acontecimentos diferentes. Tente outra personagem ou outro caminho.</p></section>' +
      '</div></div>' +
      '<div class="actions"><button class="btn btn-primary" data-act="novo">Jogar de novo</button><button class="btn btn-ghost" data-act="sobre">Ver fontes e metodologia</button></div>' +
      '</article>';
    return html;
  }

  /* ------------------------------------------------------------ sobre o projeto */
  function about() {
    var fontes = Object.keys(ESF.SOURCES).map(function (k) { return ESF.SOURCES[k]; })
      .sort(function (a, b) { return a.ref.localeCompare(b.ref, 'pt'); });
    var M = E().MODELO;
    return '<article class="about stage">' +
      '<h1 tabindex="-1">Sobre o projeto</h1>' +
      '<nav class="toc" aria-label="Seções">' +
      ['proposta:A proposta', 'calculo:Como o jogo calcula', 'selo:O selo de realidade', 'validacao:Todas as escolhas', 'hoje:O que já se sabe', 'arquitetura:Arquitetura', 'fontes:Fontes', 'equipe:Equipe'].map(function (x) { var p = x.split(':'); return '<a href="#' + p[0] + '" data-act="ancora" data-id="' + p[0] + '">' + p[1] + '</a>'; }).join('') +
      '</nav>' +

      '<h2 id="proposta">A proposta</h2>' +
      '<p>O trabalho parte de uma pergunta: o primeiro desemprego global causado por máquinas pode acontecer? Em vez de responder com sim ou não, o jogo coloca quem joga no lugar das pessoas que tomam as decisões que vão definir essa resposta.</p>' +
      '<p>O jogo simula um país parecido com o Brasil, porque não existe um botão global. Se um dia houver desemprego em massa no mundo por causa de máquinas, ele vai ser a soma de decisões como estas, tomadas em muitos países ao mesmo tempo.</p>' +

      '<h2 id="calculo">Como o jogo calcula</h2>' +
      '<p>Cada escolha muda indicadores do país e da sua personagem. Entre um bloco de decisões e outro, o tempo passa e o jogo roda uma conta simples:</p>' +
      '<ol><li>A tecnologia avança sozinha, cerca de ' + num(M.ritmoBase, true) + ' ponto de automação por ano. Algumas decisões aceleram ou freiam esse ritmo.</li>' +
      '<li>Cada ponto de automação tira tarefas de pessoas (o "deslocamento").</li>' +
      '<li>Parte dessas pessoas é reabsorvida em outras funções. Quanto maior a qualificação da força de trabalho, maior essa parte. Políticas de cuidado e jornada menor também ajudam.</li>' +
      '<li>Quem não é reabsorvido vira desemprego e aumenta a desigualdade. Desemprego alto pesa nas contas públicas e derruba a coesão social.</li>' +
      '<li>Algumas consequências ficam guardadas e só aparecem um ou dois períodos depois.</li></ol>' +
      '<p>Essa ideia de "deslocamento versus reintegração" vem dos economistas Daron Acemoglu e Pascual Restrepo. Os números do jogo, porém, são calibrados para o jogo funcionar e mostrar diferenças entre os caminhos. Eles <b>não</b> são previsão.</p>' +
      '<p>O desemprego começa em 5,6%, a taxa média do Brasil em 2025 segundo o IBGE. Os outros indicadores começam em valores de referência (50 é "como está hoje").</p>' +

      '<h2 id="selo">O selo de realidade</h2>' +
      '<p>Para não misturar fato com previsão, cada escolha tem um de três selos:</p>' +
      '<ul>' + Object.keys(NIVEIS).map(function (k) { return '<li>' + stampMini(k) + ': ' + esc(NIVEIS[k].desc) + '</li>'; }).join('') + '</ul>' +
      '<p>O selo vale para a ação em si, não para o resultado no jogo. Uma renda básica nacional, por exemplo, é especulação, mesmo existindo experiências pequenas na Finlândia e em Maricá.</p>' +

      '<h2 id="validacao">Todas as escolhas do jogo</h2>' +
      '<p>A lista completa, para conferir cada decisão com sua classificação.</p>' +
      validation() +

      '<h2 id="hoje">O que já se sabe hoje</h2>' +
      '<p class="fact">Cerca de 40% do emprego mundial está exposto à IA, segundo o FMI. Exposto não quer dizer perdido: metade pode ganhar produtividade.</p>' +
      '<p class="fact">Para a OIT, um em cada quatro trabalhadores do mundo está em ocupação com alguma exposição à IA generativa, e a maioria dos empregos deve ser transformada, não eliminada.</p>' +
      '<p class="fact">No Brasil, quase 30 milhões de pessoas trabalham em ocupações com alguma exposição, segundo o IBRE/FGV. Os primeiros efeitos aparecem em jovens de 18 a 29 anos.</p>' +
      '<p class="fact">Empregadores ouvidos pelo Fórum Econômico Mundial esperam 170 milhões de vagas criadas e 92 milhões deslocadas até 2030. É expectativa, não fato.</p>' +
      '<p class="fact">Nos EUA, cerca de 6 em cada 10 empregos de 2018 eram de tipos que não existiam em 1940. Tecnologia destrói e cria trabalho, mas não para as mesmas pessoas.</p>' +
      sourcesList(['imf2024', 'ilo2025', 'fgv2026', 'duque2026', 'wef2025', 'autor2024']) +

      '<h2 id="arquitetura">Arquitetura do projeto</h2>' +
      '<p>O site é estático: só HTML, CSS e JavaScript rodando no navegador, sem servidor, banco de dados ou biblioteca externa. Isso permite publicar no GitHub Pages e também abrir o <code>index.html</code> direto do computador, sem internet.</p>' +
      '<div class="tree">index.html              estrutura da página e ordem de carregamento\n' +
      'css/\n  tokens.css            fontes, cores, temas claro e escuro\n  base.css              reset, tipografia, fundo da cidade, grade\n  components.css        botões, cenas, selo, painel, gráficos\n' +
      'js/\n  data/                 conteúdo (sem lógica de tela)\n    sources.js          fontes e referências\n    profiles.js         personagens\n    chapters.js         decisões principais\n    events.js           acontecimentos sorteados\n    endings.js          finais\n' +
      '  engine/\n    engine.js           motor da simulação (não mexe no HTML)\n' +
      '  ui/\n    storage.js          salvar partida e configurações\n    audio.js            sons gerados pelo navegador\n    views.js            telas (gera o HTML)\n' +
      '  app.js                controla a navegação e liga os botões\n' +
      'assets/\n  img/                  cidade de dia e de noite\n  fonts/                Bricolage Grotesque e Atkinson Hyperlegible\n' +
      'tools/\n  simular.js            testa milhares de partidas no Node\n  gerar-validacao.js    gera docs/VALIDACAO.md a partir dos dados\n' +
      'docs/                   arquitetura, fontes e validação das escolhas</div>' +
      '<h3>Quem faz o quê</h3>' +
      '<div class="flow"><div><b>HTML</b>Esqueleto: topo, área principal, painel, caixa de configurações. O conteúdo de cada tela é montado pelo JavaScript.</div>' +
      '<div><b>CSS</b>Aparência: cores por variável, tema claro e escuro, tamanho de texto, layout para celular e computador.</div>' +
      '<div><b>Dados</b>Todo o texto do jogo e os números de cada escolha. Dá para criar capítulos novos sem mexer no motor.</div>' +
      '<div><b>Motor</b>Recebe uma escolha, aplica efeitos, passa o tempo, decide eventos e finais. Só trabalha com dados.</div>' +
      '<div><b>Interface</b>Lê o estado do motor e desenha a tela. Liga botões, teclado, salvar e voltar.</div></div>' +
      '<h3>Como uma jogada acontece</h3>' +
      '<ol><li>O <code>app.js</code> pede ao motor a cena atual (<code>Engine.scene</code>) e o <code>views.js</code> transforma em HTML.</li>' +
      '<li>Quem joga clica numa opção. O app guarda uma cópia do estado (para o botão voltar) e chama <code>Engine.choose</code>.</li>' +
      '<li>O motor aplica os efeitos, agenda consequências futuras e devolve o resultado. A tela mostra o que aconteceu e o selo.</li>' +
      '<li>Em "Continuar", <code>Engine.next</code> avança o roteiro. Se for fim de período, roda a dinâmica do país e monta o relatório.</li>' +
      '<li>O estado inteiro é salvo no <code>localStorage</code> a cada passo, então dá para fechar e continuar depois.</li></ol>' +
      '<h3>Decisões técnicas</h3>' +
      '<ul><li>Scripts comuns (sem módulos ES nem <code>fetch</code>) para funcionar também abrindo o arquivo direto, sem servidor.</li>' +
      '<li>Todos os caminhos são relativos, então o site funciona no subdiretório <code>/projetosenacsp/</code> do GitHub Pages.</li>' +
      '<li>As imagens de fundo saíram de dentro do HTML (eram ~370 KB em base64) e viraram arquivos. A página ficou leve e o navegador consegue guardar em cache.</li>' +
      '<li>Sorteios usam uma semente: a mesma partida sempre sorteia os mesmos eventos, o que deixa o voltar e os testes confiáveis.</li></ul>' +

      '<h2 id="fontes">Fontes</h2><ol class="refs">' + fontes.map(function (f) {
        return '<li>' + esc(f.ref) + ' Disponível em: <a href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(f.url) + '</a>.' + (f.url2 ? ' Ver também: <a href="' + esc(f.url2) + '" target="_blank" rel="noopener">' + esc(f.url2) + '</a>.' : '') + ' Acesso em: dez. 2026.</li>';
      }).join('') + '</ol>' +

      '<h2 id="equipe">Equipe e créditos</h2>' +
      '<p>Projeto desenvolvido por alunos do Senac São Paulo: José Vitor, Marvin, Isabelly e Isaac.</p>' +
      '<p>Desenvolvido com apoio do Claude, assistente de IA da Anthropic, na pesquisa, revisão e programação.</p>' +
      '<p class="note">Fontes tipográficas: Bricolage Grotesque e Atkinson Hyperlegible, ambas sob licença SIL Open Font License. Ilustrações da cidade: arte do projeto original.</p>' +
      '<div class="actions"><button class="btn btn-primary" data-act="fechar-sobre">Voltar</button></div>' +
      '</article>';
  }

  function validation() {
    var blocos = [];
    var ordem = ['caminho', 'atendimento', 'resposta', 'voce1', 'sindicato', 'estrada', 'escolas', 'voce2', 'protecao', 'ganhos'];
    ordem.forEach(function (id) {
      var c = ESF.CHAPTERS[id];
      var ops = c.opcoes || [];
      if (c.variantes) c.variantes.forEach(function (v) { ops = ops.concat(v.opcoes); });
      blocos.push({ titulo: c.ano + ', ' + (ATORES[c.ator] || c.ator) + ': ' + c.titulo + (id === 'caminho' ? ' (só para o recém-formado)' : ''), ops: ops });
    });
    ESF.EVENTS.forEach(function (e) { blocos.push({ titulo: 'Acontecimento: ' + e.titulo, ops: e.opcoes }); });
    return blocos.map(function (b) {
      return '<details class="more"><summary>' + esc(b.titulo) + '</summary><ul>' + b.ops.map(function (o) {
        return '<li><b>' + esc(o.texto) + '</b><br>' + stampMini(o.realidade.nivel) + ' ' + esc(o.realidade.texto) + '</li>';
      }).join('') + '</ul></details>';
    }).join('');
  }

  /* --------------------------------------------------------- configurações */
  function settingsDialog(cfg) {
    return '<h2>Configurações</h2>' +
      '<div class="field"><label for="cfg-tema">Tema</label><select id="cfg-tema"><option value="sistema">Igual ao sistema</option><option value="escuro">Noite</option><option value="claro">Dia</option></select></div>' +
      '<div class="field"><label for="cfg-tamanho">Tamanho do texto</label><select id="cfg-tamanho"><option value="normal">Normal</option><option value="grande">Grande</option><option value="enorme">Para projetor</option></select></div>' +
      '<div class="field"><label for="cfg-som">Som</label><input type="checkbox" id="cfg-som"></div>' +
      '<div class="field"><label for="cfg-volume">Volume</label><input type="range" id="cfg-volume" min="0" max="100"></div>' +
      '<div class="field"><label for="cfg-reduzir">Reduzir animações</label><input type="checkbox" id="cfg-reduzir"></div>' +
      '<div class="actions"><button class="btn btn-primary" data-act="fechar-config">Fechar</button></div>';
  }

  ESF.Views = {
    esc: esc, topbar: topbar, title: title, howTo: howTo, profiles: profiles, scene: scene, panel: panel,
    report: report, ending: ending, about: about, settingsDialog: settingsDialog, ATORES: ATORES, NIVEIS: NIVEIS
  };
})(window.ESF = window.ESF || {});
