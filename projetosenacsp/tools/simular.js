#!/usr/bin/env node
/*
 * Simula milhares de partidas sem abrir o navegador.
 * Serve para conferir se o jogo funciona do começo ao fim com qualquer
 * combinação de escolhas e se todos os finais são alcançáveis.
 *
 * Uso:  node tools/simular.js [numeroDePartidas]
 */
'use strict';
var path = require('path');
var fs = require('fs');
var vm = require('vm');

var root = path.join(__dirname, '..');
var ctx = { console: console, Math: Math, JSON: JSON, Date: Date, Object: Object, Array: Array, String: String, Error: Error };
ctx.window = ctx; ctx.global = ctx;
vm.createContext(ctx);
['js/data/sources.js', 'js/data/profiles.js', 'js/data/chapters.js', 'js/data/events.js', 'js/data/endings.js', 'js/engine/engine.js']
  .forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }); });

var ESF = ctx.ESF, E = ESF.Engine;
var N = parseInt(process.argv[2] || '5000', 10);
var erros = [];

/* Confere se toda fonte citada existe */
function checkSources(list, onde) {
  (list || []).forEach(function (id) { if (!ESF.SOURCES[id]) erros.push('Fonte inexistente "' + id + '" em ' + onde); });
}
function allOptions() {
  var out = [];
  Object.keys(ESF.CHAPTERS).forEach(function (k) {
    var c = ESF.CHAPTERS[k];
    (c.opcoes || []).forEach(function (o) { out.push([k, o]); });
    (c.variantes || []).forEach(function (v) { v.opcoes.forEach(function (o) { out.push([k + '/' + v.cond, o]); }); });
  });
  ESF.EVENTS.forEach(function (e) { e.opcoes.forEach(function (o) { out.push(['evento ' + e.id, o]); }); });
  return out;
}
allOptions().forEach(function (pair) {
  var o = pair[1], onde = pair[0] + ' > ' + o.id;
  if (!o.realidade) erros.push('Sem selo de realidade: ' + onde);
  else {
    if (['acontece', 'plausivel', 'especulacao'].indexOf(o.realidade.nivel) < 0) erros.push('Nível inválido em ' + onde);
    if (!o.realidade.fontes || !o.realidade.fontes.length) erros.push('Sem fonte: ' + onde);
    checkSources(o.realidade.fontes, onde);
  }
  if (!o.ganham || !o.perdem) erros.push('Sem ganham/perdem: ' + onde);
  if (!o.resultado) erros.push('Sem resultado: ' + onde);
});
ESF.PROFILES.forEach(function (p) { checkSources(p.fontes, 'perfil ' + p.id); });

function play(seed, perfil, estrategia) {
  var s = E.create(seed);
  E.setProfile(s, perfil);
  var guard = 0;
  while (s.fase !== 'fim' && guard++ < 200) {
    var sc = E.scene(s);
    if (!sc) throw new Error('Cena vazia no passo ' + s.step);
    if (sc.tipo === 'decisao' || sc.tipo === 'evento') {
      var o = estrategia(sc, s);
      E.choose(s, o.id);
    }
    E.next(s);
  }
  if (s.fase !== 'fim') throw new Error('Partida não terminou');
  var end = E.ending(s);
  if (!end.final) throw new Error('Sem final');
  return { s: s, end: end };
}

function rnd(seed) { var x = seed; return function () { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }; }

var dist = {}, perfis = ESF.PROFILES.map(function (p) { return p.id; });
var mins = {}, maxs = {}, soma = {};
var empregoFinal = {};
for (var i = 0; i < N; i++) {
  var r = rnd(i * 7919 + 1);
  var pf = perfis[i % perfis.length];
  try {
    var res = play(i + 1, pf, function (sc) { return sc.opcoes[Math.floor(r() * sc.opcoes.length)]; });
    dist[res.end.final.id] = (dist[res.end.final.id] || 0) + 1;
    Object.keys(res.s.world).forEach(function (k) {
      var v = res.s.world[k];
      mins[k] = Math.min(mins[k] === undefined ? 1e9 : mins[k], v);
      maxs[k] = Math.max(maxs[k] === undefined ? -1e9 : maxs[k], v);
      soma[k] = (soma[k] || 0) + v;
    });
    empregoFinal[pf] = empregoFinal[pf] || [0, 0];
    empregoFinal[pf][res.s.me.empregado ? 0 : 1]++;
  } catch (err) { erros.push('Partida ' + i + ' (' + pf + '): ' + err.message); if (erros.length > 20) break; }
}

/* Estratégias extremas: cada uma deve levar a um tipo de final */
function preferir(ids) { return function (sc) { for (var j = 0; j < ids.length; j++) for (var k = 0; k < sc.opcoes.length; k++) if (sc.opcoes[k].id === ids[j]) return sc.opcoes[k]; return sc.opcoes[0]; }; }
var estrategias = {
  'tudo pela automação': preferir(['substituir', 'mercado', 'liberar', 'seguir', 'aceitar', 'trocar', 'cursos-curtos', 'manter', 'cortar', 'imposto-global', 'multa', 'esperar', 'endurecer', 'segurar', 'robos', 'app']),
  'transição cuidadosa': preferir(['assistente', 'requalificacao', 'regras', 'aprender-ia', 'negociar', 'misto', 'ia-todos', 'supervisao', 'requalificar', 'transicao', 'certificar', 'formar', 'aprendizagem', 'renovavel', 'dialogo', 'gastar', 'fundo']),
  'dividir o tempo': preferir(['assistente', 'requalificacao', 'regras', 'aprender-ia', 'negociar', 'misto', 'cuidado', 'supervisao', 'requalificar', 'renda-basica', 'certificar', 'formar', 'aprendizagem', 'renovavel', 'dialogo', 'gastar', 'jornada']),
  'frear tudo': preferir(['adiar', 'imposto-robos', 'regras', 'sindicato', 'greve', 'manter', 'cuidado', 'reduzir', 'transicao', 'supervisao', 'formar', 'aprendizagem', 'renovavel', 'dialogo', 'gastar', 'imposto-global'])
};
var estrResult = {};
Object.keys(estrategias).forEach(function (nome) {
  var c = {};
  for (var k = 0; k < 300; k++) { var rr = play(k + 99, perfis[k % perfis.length], estrategias[nome]); c[rr.end.final.id] = (c[rr.end.final.id] || 0) + 1; }
  estrResult[nome] = c;
});

console.log('Partidas aleatórias: ' + N);
console.log('Finais:', JSON.stringify(dist, null, 0));
console.log('Faixas finais dos indicadores (mín / média / máx):');
Object.keys(mins).forEach(function (k) { console.log('  ' + k.padEnd(7) + (Math.round(mins[k] * 10) / 10) + ' / ' + (Math.round(soma[k] / N * 10) / 10) + ' / ' + (Math.round(maxs[k] * 10) / 10)); });
console.log('Personagem empregada no fim [sim, não]:', JSON.stringify(empregoFinal));
console.log('Estratégias:');
Object.keys(estrResult).forEach(function (n) { console.log('  ' + n.padEnd(22) + JSON.stringify(estrResult[n])); });
var faltando = ESF.ENDINGS.filter(function (e) { return !dist[e.id] && !Object.keys(estrResult).some(function (n) { return estrResult[n][e.id]; }); }).map(function (e) { return e.id; });
if (faltando.length) console.log('Finais nunca alcançados:', faltando.join(', '));
if (erros.length) { console.log('\nERROS (' + erros.length + '):'); erros.slice(0, 30).forEach(function (e) { console.log('  - ' + e); }); process.exitCode = 1; }
else console.log('\nNenhum erro encontrado.');

if (process.env.DEBUG) {
  Object.keys(estrategias).forEach(function (nome) {
    var acc = {};
    for (var k = 0; k < 120; k++) { var rr = play(k + 99, perfis[k % perfis.length], estrategias[nome]); Object.keys(rr.s.world).forEach(function (q) { acc[q] = (acc[q] || 0) + rr.s.world[q] / 120; }); }
    console.log(nome.padEnd(22), Object.keys(acc).map(function (q) { return q + '=' + Math.round(acc[q] * 10) / 10; }).join(' '));
  });
}
