/*
 * Controlador da aplicação: decide qual tela mostrar, liga os botões,
 * guarda o histórico para o botão voltar e salva a partida.
 */
(function (ESF) {
  'use strict';

  var E = ESF.Engine, V = ESF.Views, S = ESF.Storage, A = ESF.Audio;

  var app = {
    cfg: S.loadSettings(),
    s: null,            // estado da partida
    hist: [],           // cópias do estado para o botão voltar
    rota: 'titulo',     // titulo | como | perfil | jogo | sobre
    rotaAntesSobre: 'titulo',
    painelAberto: false
  };

  var $top = document.getElementById('topbar');
  var $main = document.getElementById('main');
  var $dlg = document.getElementById('config');

  /* --------------------------------------------------------- aparência */
  function aplicarConfig() {
    var c = app.cfg, html = document.documentElement;
    var tema = c.tema;
    if (tema === 'sistema') {
      try { tema = window.matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'escuro'; } catch (e) { tema = 'escuro'; }
    }
    html.setAttribute('data-theme', tema === 'claro' ? 'light' : 'dark');
    html.setAttribute('data-size', c.tamanho);
    html.classList.toggle('reduce-motion', !!c.reduzir);
    A.init(c);
  }

  /* A cidade reage ao estado do país: apaga com desemprego e avermelha com pouca coesão. */
  function atualizarCidade() {
    var st = document.documentElement.style;
    if (!app.s || app.rota !== 'jogo') {
      st.setProperty('--city-brightness', '1'); st.setProperty('--city-saturate', '1'); st.setProperty('--city-hue', '0deg');
      return;
    }
    var w = app.s.world;
    var luz = Math.max(0.35, 1 - Math.max(0, w.des - 5.6) * 0.045);
    var sat = Math.max(0.3, Math.min(1.3, 0.6 + w.coesao / 100));
    var hue = w.coesao < 45 ? -(45 - w.coesao) * 2.2 : 0;
    st.setProperty('--city-brightness', luz.toFixed(2));
    st.setProperty('--city-saturate', sat.toFixed(2));
    st.setProperty('--city-hue', hue.toFixed(0) + 'deg');
  }

  /* --------------------------------------------------------- renderização */
  function render(opts) {
    opts = opts || {};
    document.body.classList.toggle('is-title', app.rota === 'titulo');
    var emJogo = app.rota === 'jogo' && app.s;
    var progresso = null, ano = null;
    if (emJogo) { ano = app.s.ano; progresso = (app.s.ano - 2026) / 19; }

    $top.innerHTML = V.topbar({ progresso: progresso, ano: ano, voltar: emJogo, podeVoltar: app.hist.length > 0 });

    var html = '', comPainel = false;
    if (app.rota === 'titulo') html = V.title({ salvo: S.loadGame(), finais: S.loadEndings() });
    else if (app.rota === 'como') html = V.howTo();
    else if (app.rota === 'perfil') html = V.profiles();
    else if (app.rota === 'sobre') html = V.about();
    else if (emJogo) {
      var sc = E.scene(app.s);
      if (sc.tipo === 'decisao' || sc.tipo === 'evento') { html = '<div class="stage">' + V.scene(sc, app.s) + '</div>'; comPainel = true; }
      else if (sc.tipo === 'periodo') { html = '<div class="stage">' + V.report(sc.relatorio, app.s) + '</div>'; comPainel = true; }
      else if (sc.tipo === 'fim') {
        var res = E.ending(app.s);
        var finais = S.addEnding(res.final.id);
        html = V.ending(res, app.s, finais);
      }
      if (comPainel) html += V.panel(app.s, app.painelAberto);
    }
    $main.className = 'layout' + (comPainel ? ' has-panel' : '');
    $main.innerHTML = html;
    atualizarCidade();

    if (opts.foco) {
      var alvo = $main.querySelector(opts.foco) || $main.querySelector('h1, [tabindex="-1"]');
      if (alvo) {
        try { alvo.focus({ preventScroll: true }); } catch (e) { alvo.focus(); }
        if (opts.rolar === 'alvo') alvo.scrollIntoView({ behavior: app.cfg.reduzir ? 'auto' : 'smooth', block: 'start' });
      }
    }
    if (opts.rolar === 'topo') window.scrollTo(0, 0);
    marcarRolagem();
  }

  function irPara(rota) {
    if (rota === 'sobre' && app.rota !== 'sobre') app.rotaAntesSobre = app.rota;
    app.rota = rota;
    render({ foco: 'h1', rolar: 'topo' });
  }

  /* --------------------------------------------------------- ações do jogo */
  function snapshot() {
    app.hist.push(E.clone(app.s));
    if (app.hist.length > 60) app.hist.shift();
  }

  function escolher(id) {
    if (!app.s || app.s.fase !== 'escolher') return;
    snapshot();
    E.choose(app.s, id);
    S.saveGame(app.s);
    A.play('escolha');
    setTimeout(function () { A.play('selo'); }, 260);
    render({ foco: '#out-h', rolar: 'alvo' });
  }

  function seguir() {
    if (!app.s) return;
    snapshot();
    E.next(app.s);
    if (app.s.fase === 'fim') { S.clearGame(); A.play('final'); } else { S.saveGame(app.s); A.play('avancar'); }
    render({ foco: app.s.fase === 'fim' ? '#final-a' : 'h1', rolar: 'topo' });
  }

  function voltar() {
    if (!app.hist.length) return;
    app.s = app.hist.pop();
    if (app.s.fase !== 'fim') S.saveGame(app.s);
    render({ foco: 'h1', rolar: 'topo' });
  }

  function novo() {
    app.s = E.create();
    app.hist = [];
    S.clearGame();
    irPara('como');
  }

  function escolherPerfil(id) {
    E.setProfile(app.s || (app.s = E.create()), id);
    app.hist = [];
    S.saveGame(app.s);
    A.play('avancar');
    irPara('jogo');
  }

  function continuarSalvo() {
    var d = S.loadGame();
    if (!d) { novo(); return; }
    app.s = d.state; app.hist = [];
    irPara('jogo');
  }

  /* --------------------------------------------------------- configurações */
  function abrirConfig() {
    $dlg.innerHTML = V.settingsDialog(app.cfg);
    var c = app.cfg;
    $dlg.querySelector('#cfg-tema').value = c.tema;
    $dlg.querySelector('#cfg-tamanho').value = c.tamanho;
    $dlg.querySelector('#cfg-som').checked = !!c.som;
    $dlg.querySelector('#cfg-volume').value = c.volume;
    $dlg.querySelector('#cfg-reduzir').checked = !!c.reduzir;
    $dlg.onchange = $dlg.oninput = function (ev) {
      var t = ev.target;
      if (t.id === 'cfg-tema') c.tema = t.value;
      if (t.id === 'cfg-tamanho') c.tamanho = t.value;
      if (t.id === 'cfg-som') c.som = t.checked;
      if (t.id === 'cfg-volume') c.volume = +t.value;
      if (t.id === 'cfg-reduzir') c.reduzir = t.checked;
      S.saveSettings(c);
      aplicarConfig();
    };
    if (typeof $dlg.showModal === 'function') $dlg.showModal(); else $dlg.setAttribute('open', '');
  }
  function fecharConfig() {
    if (typeof $dlg.close === 'function') $dlg.close(); else $dlg.removeAttribute('open');
  }

  /* --------------------------------------------------------- eventos */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-act]');
    if (!b) return;
    var act = b.getAttribute('data-act'), id = b.getAttribute('data-id');
    switch (act) {
      case 'titulo': ev.preventDefault(); irPara('titulo'); break;
      case 'novo': novo(); break;
      case 'continuar-salvo': continuarSalvo(); break;
      case 'ir-perfil': irPara('perfil'); break;
      case 'perfil': escolherPerfil(id); break;
      case 'escolher': escolher(id); break;
      case 'seguir': seguir(); break;
      case 'voltar': voltar(); break;
      case 'sobre': irPara('sobre'); break;
      case 'fechar-sobre': irPara(app.rotaAntesSobre === 'sobre' ? 'titulo' : app.rotaAntesSobre); break;
      case 'config': abrirConfig(); break;
      case 'fechar-config': fecharConfig(); break;
      case 'painel': app.painelAberto = !app.painelAberto; render(); break;
      case 'ancora':
        ev.preventDefault();
        var alvo = document.getElementById(id);
        if (alvo) { alvo.setAttribute('tabindex', '-1'); alvo.scrollIntoView({ behavior: app.cfg.reduzir ? 'auto' : 'smooth' }); alvo.focus({ preventScroll: true }); }
        break;
    }
  });

  /* Teclado: números escolhem, Enter continua, seta para a esquerda volta. */
  document.addEventListener('keydown', function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    if ($dlg.open) return;
    var tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (app.rota !== 'jogo' || !app.s) return;
    if (/^[1-9]$/.test(ev.key) && app.s.fase === 'escolher') {
      var bt = $main.querySelectorAll('.option')[+ev.key - 1];
      if (bt) { ev.preventDefault(); escolher(bt.getAttribute('data-id')); }
    } else if (ev.key === 'ArrowLeft') { ev.preventDefault(); voltar(); }
    else if (ev.key === 'Enter' && (app.s.fase === 'resultado' || app.s.fase === 'ler') && tag !== 'BUTTON' && tag !== 'A') { ev.preventDefault(); seguir(); }
  });

  /* Gesto de arrastar para a direita volta uma etapa no celular. */
  (function () {
    var x0 = 0, y0 = 0, ativo = false;
    $main.addEventListener('touchstart', function (e) { var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; ativo = true; }, { passive: true });
    $main.addEventListener('touchend', function (e) {
      if (!ativo) return; ativo = false;
      var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (app.rota === 'jogo' && dx > 90 && Math.abs(dy) < 40) voltar();
    }, { passive: true });
  })();

  /* A barra do topo é transparente na abertura, mas ganha fundo quando a página rola,
     para o título não passar por baixo do texto da barra. */
  function marcarRolagem() { document.body.classList.toggle('scrolled', window.scrollY > 4); }
  window.addEventListener('scroll', marcarRolagem, { passive: true });

  try {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function () { if (app.cfg.tema === 'sistema') aplicarConfig(); });
  } catch (e) { /* navegador antigo */ }

  /* --------------------------------------------------------- início */
  aplicarConfig();
  try { render(); }
  catch (err) {
    S.clearGame();
    $main.innerHTML = '<div class="stage"><h1>Não foi possível carregar o jogo.</h1><p>A partida salva pode estar corrompida e foi apagada. Recarregue a página para começar de novo.</p></div>';
    if (window.console) console.error(err);
  }

  ESF.App = app; // facilita depurar pelo console do navegador
})(window.ESF = window.ESF || {});
