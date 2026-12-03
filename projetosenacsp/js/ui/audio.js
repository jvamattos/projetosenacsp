/*
 * Sons curtos gerados pelo próprio navegador (Web Audio API).
 * Não usa nenhum arquivo de áudio, então não pesa no carregamento.
 */
(function (ESF) {
  'use strict';

  var ctx = null;
  var settings = null;

  var SONS = {
    escolha: [[520, 0.08, 'sine']],
    avancar: [[660, 0.09, 'triangle']],
    selo: [[300, 0.06, 'square'], [220, 0.12, 'triangle']],
    alerta: [[260, 0.18, 'sawtooth']],
    final: [[523, 0.16, 'sine'], [659, 0.16, 'sine'], [784, 0.3, 'sine']]
  };

  function tone(freq, dur, type, delay) {
    var t0 = ctx.currentTime + (delay || 0);
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime((settings.volume / 100) * 0.14, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }

  ESF.Audio = {
    init: function (s) { settings = s; },
    play: function (nome) {
      if (!settings || !settings.som || settings.volume <= 0) return;
      try {
        if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === 'suspended') ctx.resume();
        var seq = SONS[nome] || SONS.escolha, d = 0;
        seq.forEach(function (n) { tone(n[0], n[1], n[2], d); d += n[1] * 0.8; });
      } catch (e) { /* sem áudio disponível */ }
    }
  };
})(window.ESF = window.ESF || {});
