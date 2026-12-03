#!/usr/bin/env node
/*
 * Gera docs/VALIDACAO.md e docs/FONTES.md a partir dos arquivos de dados.
 * Assim a documentação nunca fica diferente do que está no jogo.
 *
 * Uso:  node tools/gerar-validacao.js
 */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var root = path.join(__dirname, '..');
var ctx = { console: console }; ctx.window = ctx; vm.createContext(ctx);
['sources', 'profiles', 'chapters', 'events', 'endings'].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(root, 'js/data/' + f + '.js'), 'utf8'), ctx);
});
var ESF = ctx.ESF;
var NIVEL = { acontece: 'Já acontece', plausivel: 'Plausível', especulacao: 'Especulação' };
var ATOR = { voce: 'Você', empresa: 'Empresa', governo: 'Governo', trabalhadores: 'Trabalhadores', educacao: 'Educação', sociedade: 'Sociedade', mundo: 'Mundo' };
var NOMES = { des: 'desemprego (p.p.)', aut: 'automação', prod: 'produtividade', desig: 'desigualdade', coesao: 'coesão social', contas: 'contas públicas', adapt: 'qualificação', renda: 'renda (você)', seg: 'segurança (você)', qual: 'qualificação (você)', bem: 'bem-estar (você)' };

function efeitos(e) {
  if (!e) return '';
  return Object.keys(e).map(function (k) { return (NOMES[k] || k) + ' ' + (e[k] > 0 ? '+' : '') + String(e[k]).replace('.', ','); }).join(', ');
}
function fontes(ids) { return ids.map(function (id) { return ESF.SOURCES[id].curto; }).join('; '); }

var md = [];
md.push('# Validação das escolhas', '');
md.push('Arquivo gerado automaticamente por `tools/gerar-validacao.js` a partir de `js/data/`. Não edite à mão.', '');
md.push('Cada opção do jogo foi conferida com casos e estudos reais e recebeu um selo:', '');
md.push('- **Já acontece**: existe hoje, em algum lugar, com registro confiável.');
md.push('- **Plausível**: pode acontecer nos próximos anos com a tecnologia e as regras que já existem.');
md.push('- **Especulação**: nunca foi feito nessa escala.', '');
md.push('Os números de efeito são do modelo do jogo (índices de 0 a 100, desemprego em pontos percentuais) e servem para comparar opções entre si. Não são previsões.', '');

var cont = { acontece: 0, plausivel: 0, especulacao: 0 };
function bloco(titulo, sub, opcoes) {
  md.push('## ' + titulo, '');
  if (sub) md.push(sub, '');
  opcoes.forEach(function (o) {
    cont[o.realidade.nivel]++;
    md.push('### ' + o.texto, '');
    md.push('- **Selo:** ' + NIVEL[o.realidade.nivel]);
    md.push('- **Por quê:** ' + o.realidade.texto);
    md.push('- **Fontes:** ' + fontes(o.realidade.fontes));
    if (o.efeitos) md.push('- **Efeito imediato no jogo:** ' + efeitos(o.efeitos));
    (o.depois || []).forEach(function (d) { md.push('- **Efeito depois de ' + d.periodos + ' período(s):** ' + efeitos(d.efeitos) + (d.senao ? ' (ou, se a condição falhar: ' + efeitos(d.senao.efeitos) + ')' : '')); });
    if (o.ritmo) md.push('- **Ritmo da tecnologia:** multiplicado por ' + String(o.ritmo.mult).replace('.', ',') + ' durante ' + o.ritmo.periodos + ' período(s)');
    md.push('- **Ganham:** ' + o.ganham.join('; '));
    md.push('- **Perdem:** ' + o.perdem.join('; '), '');
  });
}

['caminho', 'atendimento', 'resposta', 'voce1', 'sindicato', 'estrada', 'escolas', 'voce2', 'protecao', 'ganhos'].forEach(function (id) {
  var c = ESF.CHAPTERS[id];
  var ops = (c.opcoes || []).slice();
  if (c.variantes) c.variantes.forEach(function (v) { ops = ops.concat(v.opcoes); });
  bloco(c.ano + ' · ' + ATOR[c.ator] + ': ' + c.titulo, c.papel ? '_' + c.papel + '_' : '', ops);
});
ESF.EVENTS.forEach(function (e) { bloco('Acontecimento: ' + e.titulo, '_' + e.papel + '_', e.opcoes); });

md.push('## Resumo', '');
md.push('| Selo | Opções |', '|---|---|');
Object.keys(cont).forEach(function (k) { md.push('| ' + NIVEL[k] + ' | ' + cont[k] + ' |'); });
md.push('');
fs.writeFileSync(path.join(root, 'docs/VALIDACAO.md'), md.join('\n'));

var f = ['# Fontes', '', 'Arquivo gerado automaticamente por `tools/gerar-validacao.js` a partir de `js/data/sources.js`.', '', 'Referências no formato aproximado da ABNT NBR 6023. Acesso em: dez. 2026.', ''];
Object.keys(ESF.SOURCES).map(function (k) { return ESF.SOURCES[k]; }).sort(function (a, b) { return a.ref.localeCompare(b.ref, 'pt'); }).forEach(function (s) {
  f.push('- ' + s.ref + ' Disponível em: <' + s.url + '>.' + (s.url2 ? ' Ver também: <' + s.url2 + '>.' : ''));
  f.push('  - Usado no jogo para: ' + s.resumo);
});
f.push('');
fs.writeFileSync(path.join(root, 'docs/FONTES.md'), f.join('\n'));
console.log('docs/VALIDACAO.md e docs/FONTES.md gerados. Selos:', JSON.stringify(cont));
