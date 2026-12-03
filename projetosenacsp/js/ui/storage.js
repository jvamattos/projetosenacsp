/*
 * Guarda configurações, a partida em andamento e os finais já vistos
 * no localStorage do navegador. Tudo protegido com try/catch: se o
 * navegador bloquear o armazenamento, o jogo continua funcionando sem salvar.
 */
(function (ESF) {
  'use strict';

  var KEYS = { settings: 'esf2_config', save: 'esf2_partida', endings: 'esf2_finais' };

  function read(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }
  function remove(key) { try { localStorage.removeItem(key); } catch (e) { /* sem armazenamento */ } }

  var prefersReduced = false;
  try { prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* navegador antigo */ }

  ESF.Storage = {
    loadSettings: function () {
      var def = { tema: 'sistema', tamanho: 'normal', som: true, volume: 50, reduzir: prefersReduced };
      var s = read(KEYS.settings, {});
      return Object.assign(def, s || {});
    },
    saveSettings: function (s) { write(KEYS.settings, s); },

    loadGame: function () {
      var d = read(KEYS.save, null);
      if (!d || !d.state || d.state.v !== ESF.Engine.VERSION) return null;
      return d;
    },
    saveGame: function (state) { write(KEYS.save, { state: state, salvoEm: Date.now() }); },
    clearGame: function () { remove(KEYS.save); },

    loadEndings: function () { var e = read(KEYS.endings, []); return Array.isArray(e) ? e : []; },
    addEnding: function (id) {
      var list = this.loadEndings();
      if (list.indexOf(id) < 0) { list.push(id); write(KEYS.endings, list); }
      return list;
    }
  };
})(window.ESF = window.ESF || {});
