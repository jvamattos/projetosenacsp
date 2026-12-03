# Escolha seu Futuro

**O primeiro desemprego global causado por máquinas pode acontecer?**

Um jogo de decisões para navegador, feito como projeto acadêmico no Senac São Paulo. Você atravessa os anos de 2026 a 2045 tomando decisões sobre automação e inteligência artificial, cada hora num papel diferente: empresa, governo, sindicato, escola e uma pessoa comum tentando se virar no meio disso. No final aparece o futuro que essas escolhas construíram.

Acesse: https://jvamattos.github.io/projetosenacsp/

## A ideia

A gente não quis fazer um jogo de "robôs roubando empregos". A pergunta do trabalho não tem resposta pronta, e o que define a resposta são decisões de gente: uma diretora que decide se troca a equipe por IA, um governo que decide se gasta com requalificação, um sindicato que decide se faz greve ou negocia.

Então o jogo não responde a pergunta por você. Ele mostra como chegar a respostas diferentes. Com as mesmas máquinas, dá para terminar num país com desemprego em massa ou num país onde o trabalho foi dividido melhor.

O jogo simula um país parecido com o Brasil porque não existe uma decisão global. Um desemprego mundial causado por máquinas seria a soma de decisões como essas, tomadas em vários países ao mesmo tempo.

## Como funciona

1. Você escolhe uma entre 14 personagens. Cinco vêm das áreas mais ligadas à automação (call center, caminhão, programação, fábrica e enfermagem). Oito completam as profissões dos 10 cursos com mais matrículas no Brasil, segundo o Censo da Educação Superior 2024: professora, analista administrativo, advogada, psicólogo, contador, personal trainer, médica e fisioterapeuta. A última, em destaque, é o recém-formado no ensino médio: a personagem mais personalizável, que escolhe entre 14 caminhos (dos cursos técnicos de dois anos até Medicina) e passa alguns anos estudando antes de entrar no mercado. Cada uma tem um nível diferente de exposição à automação e situações próprias ao longo do jogo.
2. Em cada capítulo você está num papel: empresa, governo, trabalhadores, educação, sociedade ou você mesmo.
3. Depois de cada escolha o jogo mostra o que aconteceu, quem ganhou, quem perdeu, o que mudou na sua vida e um selo dizendo se aquilo já acontece de verdade, se é plausível ou se é especulação. A explicação e as fontes ficam no botão "Saber mais", para a tela não ficar poluída.
4. Entre os capítulos o tempo passa. O jogo mostra um relatório do período: quanto a tecnologia avançou, quantas pessoas perderam tarefas, quantas foram reabsorvidas e quais decisões antigas deram resultado agora.
5. Acontecimentos inesperados são sorteados conforme a situação do país (crise mundial, protestos, uma nova geração de IA, falta de cuidadores...).
6. Em 2045 aparece um dos oito finais, com a resposta que aquele futuro dá para a pergunta central, as decisões que mais pesaram e a comparação com o que já se sabe hoje.

Uma partida leva de 10 a 15 minutos. Cada partida sorteia acontecimentos diferentes, então vale jogar de novo com outra personagem ou outro caminho.

## Indicadores

| Indicador | O que representa |
|---|---|
| Desemprego | Parte da força de trabalho sem emprego. Começa em 5,6%, a média do Brasil em 2025 (IBGE) |
| Automação | Quanto do trabalho já é feito por máquinas e IA. Não é bom nem ruim por si só |
| Produtividade | Quanto a economia produz por pessoa |
| Desigualdade | Distância entre quem ganha mais e quem ganha menos |
| Coesão social | Confiança nas pessoas e nas instituições |
| Contas públicas | Folga do governo para gastar com programas sociais |
| Qualificação | Capacidade dos trabalhadores de aprender funções novas |

A personagem tem os próprios indicadores: renda, segurança no emprego, qualificação e bem-estar. Eles aparecem em palavras (péssimo, ruim, mediano, bom e ótimo) em vez de números.

Os números são uma simplificação feita para o jogo funcionar. A lógica por trás deles vem de estudos reais (veja abaixo), mas eles não são previsão.

## De onde vêm as informações

Todas as 66 opções do jogo foram conferidas com casos e pesquisas reais. Resultado: 45 já acontecem hoje, 18 são plausíveis e 3 são especulação. A lista completa, com o motivo de cada selo, está em [docs/VALIDACAO.md](docs/VALIDACAO.md), e as referências em [docs/FONTES.md](docs/FONTES.md).

Algumas das principais fontes:

- FMI (2024): cerca de 40% do emprego mundial está exposto à IA.
- OIT (2025): um em cada quatro trabalhadores está em ocupação exposta à IA generativa; a maioria dos empregos deve mudar, não sumir.
- IBRE/FGV (2026): quase 30 milhões de brasileiros em ocupações expostas, com primeiros efeitos em jovens.
- Brynjolfsson, Li e Raymond (2025): assistente de IA aumentou em 14% a produtividade de atendentes, 34% entre novatos.
- Acemoglu e Restrepo (2020): robôs industriais reduziram emprego e salários nos EUA, principalmente em algumas regiões.
- Autor et al. (2024): cerca de 6 em cada 10 empregos de 2018 nos EUA não existiam em 1940.
- Censo da Educação Superior 2024 (Inep): os 10 cursos com mais matrículas, usados para escolher as profissões.
- Casos reais: declaração pré-preenchida da Receita, recomendações da OAB sobre IA, Klarna, Air Canada, caminhões autônomos da Vale e da Aurora, greve dos roteiristas de Hollywood, renda básica de Maricá, experimento finlandês, piloto da semana de 4 dias no Reino Unido, PEC do fim da escala 6x1.

## Funcionalidades

- 10 capítulos de decisão e 9 acontecimentos sorteados, com consequências imediatas e atrasadas
- 14 personagens, com efeitos específicos de cada profissão, e 8 finais, com contador de finais descobertos
- Selo de realidade em cada escolha, com explicação e fontes no botão "Saber mais"
- Painel do país e da personagem, relatório de cada período e gráficos da evolução
- Cidade ao fundo que muda com o estado do país: apaga com o desemprego e fica avermelhada quando a coesão cai
- Página "Sobre o projeto" com metodologia, todas as escolhas, fontes e arquitetura
- Botão voltar, atalhos de teclado (números escolhem, Enter continua, seta para a esquerda volta) e gesto de arrastar no celular
- Partida salva automaticamente no navegador
- Tema noite e dia, tamanho de texto para projetor, som e opção de reduzir animações
- Funciona no celular, no computador e sem internet

## Arquitetura

```
index.html          estrutura da página
css/                tokens (cores e fontes), base e componentes
js/data/            conteúdo: fontes, personagens, capítulos, eventos, finais
js/engine/          motor da simulação, sem nada de tela
js/ui/              salvar, sons e montagem das telas
js/app.js           navegação e botões
assets/             imagens e fontes
tools/              scripts de teste e de documentação (Node)
docs/               arquitetura, validação e fontes
```

Os dados ficam separados do motor, e o motor fica separado da interface. Isso permite testar a simulação sem navegador e mudar o visual sem quebrar a lógica. Detalhes em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

Tecnologias: HTML5, CSS3 e JavaScript puro. Nenhuma biblioteca externa.

## Como rodar no computador

Não precisa instalar nada. Baixe o repositório e abra o `index.html` no navegador.

Se preferir um servidor local (fica igual ao GitHub Pages):

```
python -m http.server 8000
```

e acesse `http://localhost:8000`.

## Como publicar no GitHub Pages

1. Envie os arquivos para a branch `main` do repositório (pelo site do GitHub, em "Add file > Upload files", ou com `git add .`, `git commit` e `git push`). Apague o `index.html` antigo se ele ainda estiver lá: ele foi substituído pelo novo.
2. No repositório, vá em **Settings > Pages**.
3. Em "Build and deployment", escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Espere um ou dois minutos e abra https://jvamattos.github.io/projetosenacsp/.

## Como testar a versão publicada

- Abra o link em aba anônima (para não pegar cache nem partida salva antiga).
- Jogue uma partida até o final e confira se as imagens da cidade e as fontes carregaram.
- Abra o console do navegador (F12) e veja se não aparece erro em vermelho nem arquivo 404.
- Teste no celular e no modo dia (engrenagem > Tema).
- Se uma mudança não aparecer, force a atualização com Ctrl+Shift+R.

## Testes automáticos

Com o Node instalado:

```
node tools/simular.js 5000
```

Joga 5 mil partidas com escolhas aleatórias e quatro estratégias fixas, confere se toda opção tem selo, fontes válidas e textos, e mostra a distribuição dos finais.

```
node tools/gerar-validacao.js
```

Gera de novo `docs/VALIDACAO.md` e `docs/FONTES.md` a partir dos dados do jogo.

## Integrantes

Projeto desenvolvido por alunos do Senac São Paulo:

- José Vitor
- Marvin
- Isabelly
- Isaac

## Créditos

- Fontes tipográficas: Bricolage Grotesque e Atkinson Hyperlegible, sob SIL Open Font License (licenças em `assets/fonts`).
- Ilustrações da cidade: arte do projeto original.
- O desenvolvimento teve apoio do Claude, assistente de IA da Anthropic, na pesquisa, revisão de fontes e programação.

Seu futuro não depende de uma escolha só. E o futuro do trabalho também não.
