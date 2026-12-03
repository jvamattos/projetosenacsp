# Arquitetura do projeto

O jogo é um site estático. Tudo roda no navegador: não tem servidor, banco de dados, build nem dependência externa. Por isso ele funciona igual no GitHub Pages e abrindo o `index.html` direto de uma pasta ou pendrive.

## Organização das pastas

```
index.html              esqueleto da página e ordem de carregamento dos scripts
.nojekyll               avisa o GitHub Pages para servir os arquivos como estão
css/
  tokens.css            fontes, cores, tema escuro e claro, tamanhos de texto
  base.css              reset, tipografia, fundo da cidade, grade da página
  components.css        botões, cenas, selo de realidade, painel, gráficos, final
js/
  data/                 conteúdo do jogo (só dados, nada de tela)
    sources.js          fontes e referências
    profiles.js         personagens que o jogador pode escolher
    chapters.js         decisões principais, em ordem
    events.js           acontecimentos sorteados
    endings.js          finais e suas condições
  engine/
    engine.js           motor da simulação (não toca no HTML)
  ui/
    storage.js          salva configurações, partida e finais no localStorage
    audio.js            sons gerados com Web Audio, sem arquivos de áudio
    views.js            funções que transformam dados em HTML
  app.js                controlador: rotas, botões, teclado, voltar, salvar
assets/
  img/                  cidade de noite, cidade de dia, ícone
  fonts/                Bricolage Grotesque e Atkinson Hyperlegible (licença OFL)
tools/
  simular.js            joga milhares de partidas no Node para achar erros
  gerar-validacao.js    gera docs/VALIDACAO.md e docs/FONTES.md a partir dos dados
docs/
  ARQUITETURA.md        este arquivo
  VALIDACAO.md          todas as escolhas com selo, efeitos e fontes
  FONTES.md             lista de referências
```

## Responsabilidade de cada parte

| Parte | Faz | Não faz |
|---|---|---|
| HTML (`index.html`) | Define as áreas fixas (topo, conteúdo, caixa de configurações) e carrega CSS e JS na ordem certa | Não tem o texto do jogo |
| CSS | Cores por variável, temas, tamanho de texto, layout de celular e computador, animações curtas | Não decide nada sobre o jogo |
| Dados (`js/data`) | Guardam textos, efeitos de cada escolha, selos de realidade e fontes | Não têm lógica de tela |
| Motor (`js/engine`) | Aplica escolhas, passa o tempo, sorteia eventos, calcula finais | Não lê nem escreve HTML |
| Interface (`js/ui`, `js/app.js`) | Desenha o estado atual, liga botões e teclado, salva e restaura | Não calcula consequências |

Separar motor e interface tem duas vantagens: o motor pode ser testado sem navegador (`tools/simular.js`) e dá para mudar o visual sem risco de quebrar a simulação.

## Como uma jogada acontece

```
app.js                    engine.js                     views.js
  |  Engine.scene(s) ------> devolve a cena atual
  |  <------------------------
  |  V.scene(cena) ---------------------------------------> HTML
  |
  |  clique numa opção
  |  guarda cópia do estado (botão voltar)
  |  Engine.choose(s, id) -> aplica efeitos, agenda consequências,
  |                          registra no histórico
  |  salva no localStorage
  |  desenha resultado + selo de realidade
  |
  |  clique em Continuar
  |  Engine.next(s) -------> avança o roteiro; se for fim de período,
  |                          roda a dinâmica do país e monta o relatório
```

## O estado da partida

Tudo o que muda durante o jogo fica num único objeto (`s`):

- `step`, `fase`, `ano`: onde a partida está no roteiro
- `world`: indicadores do país (desemprego, automação, produtividade, desigualdade, coesão, contas, qualificação)
- `me`: a personagem (renda, segurança, qualificação, bem-estar, ocupação, exposição à automação)
- `flags`: marcas deixadas por decisões (por exemplo, `rendaBasica: true`)
- `pendentes`: consequências agendadas para períodos futuros
- `ritmos`: mudanças temporárias na velocidade da tecnologia
- `log` e `hist`: histórico de escolhas e de indicadores, usados no final e nos gráficos
- `seed`: semente dos sorteios, para a mesma partida sempre sortear os mesmos eventos

Como o estado é um objeto simples, salvar é só `JSON.stringify`, e o botão voltar é só restaurar uma cópia anterior.

## O modelo de cada período

Entre blocos de decisão, o motor roda `runPeriod`:

1. A automação sobe sozinha (`ritmoBase` por ano), mais rápido ou mais devagar conforme decisões anteriores.
2. Cada ponto de automação desloca uma parte da força de trabalho (`deslocamento`).
3. Uma fração é reabsorvida. Ela cresce com a qualificação (de forma não linear), com a produtividade e com políticas de cuidado e jornada.
4. Quem não é reabsorvido aumenta o desemprego e a desigualdade. Desemprego alto pesa nas contas e na coesão.
5. Consequências agendadas que venceram são aplicadas.
6. A personagem perde ou ganha segurança conforme a exposição da função dela e o estado do país.

Os coeficientes ficam no objeto `MODELO` no topo do motor e foram calibrados com `tools/simular.js` para que cada estratégia leve a um tipo de final diferente.

## Por que scripts comuns e não módulos

Módulos ES (`type="module"`) e `fetch` de JSON não funcionam quando o arquivo é aberto direto do disco (`file://`). Como o projeto pode ser apresentado sem internet, todos os arquivos usam scripts comuns com `defer`, que compartilham um único objeto global `window.ESF`.

## Compatibilidade com o GitHub Pages

- Todos os caminhos são relativos (`css/base.css`, `assets/img/...`), então o site funciona em `https://jvamattos.github.io/projetosenacsp/`.
- Fontes e imagens estão no repositório, sem CDN.
- O arquivo `.nojekyll` evita que o GitHub processe o site com Jekyll.

## Como adicionar conteúdo

- Nova decisão: crie um objeto em `js/data/chapters.js` e coloque `{ t: 'cap', id: 'seuId' }` no `SCRIPT` do motor.
- Novo acontecimento: adicione em `js/data/events.js` com uma função `cond` dizendo quando ele pode aparecer.
- Nova fonte: adicione em `js/data/sources.js` e cite o id na opção.
- Depois rode `node tools/simular.js` (procura erros e fontes inexistentes) e `node tools/gerar-validacao.js` (atualiza a documentação).
