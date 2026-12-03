/*
 * Finais possíveis. São testados em ordem; vale o primeiro cuja condição
 * for verdadeira. "resposta" é o que aquele futuro diz sobre a pergunta central.
 */
(function (ESF) {
  'use strict';

  ESF.ENDINGS = [
    {
      id: 'colapso',
      titulo: 'Desemprego em massa',
      resposta: 'Neste futuro, sim.',
      cond: function (w) { return w.des >= 15; },
      texto: 'As máquinas avançaram muito mais rápido do que as pessoas conseguiram se adaptar, e quase nada amorteceu a queda. Fábricas, escritórios e estradas funcionam com pouquíssima gente. Se o mesmo acontecesse em muitos países ao mesmo tempo, aí sim teríamos o primeiro desemprego global causado por máquinas.',
      licao: 'O desemprego não veio só da tecnologia. Veio da combinação de automação rápida com pouca requalificação e pouca proteção para quem perdeu o trabalho.'
    },
    {
      id: 'ruptura',
      titulo: 'Ruptura social',
      resposta: 'Neste futuro, quase.',
      cond: function (w) { return w.coesao < 25; },
      texto: 'O desemprego não chegou a níveis catastróficos, mas a sensação de injustiça tomou conta. Protestos, desconfiança nas instituições e um país dividido entre quem ganhou e quem perdeu com as máquinas.',
      licao: 'Mesmo sem desemprego em massa, uma transição mal distribuída pode desestabilizar um país inteiro.'
    },
    {
      id: 'crise-fiscal',
      titulo: 'A rede de proteção quebrou',
      resposta: 'Neste futuro, não, mas por pouco.',
      cond: function (w) { return w.contas < 12; },
      texto: 'O governo tentou segurar tudo ao mesmo tempo e as contas não fecharam. Programas sociais foram cortados às pressas justamente quando mais gente precisava deles.',
      licao: 'Proteger quem perde o emprego custa dinheiro. Sem uma forma sustentável de pagar, a proteção dura pouco.'
    },
    {
      id: 'tempo-livre',
      titulo: 'A sociedade do tempo livre',
      resposta: 'Neste futuro, não. O trabalho foi dividido.',
      cond: function (w, s) { return s.flags.jornada && w.des <= 7 && w.desig <= 56 && w.prod >= 58; },
      texto: 'As máquinas fazem grande parte do trabalho, e o ganho foi dividido em forma de tempo: as pessoas trabalham menos horas e há trabalho para mais gente. É o futuro que o economista John Maynard Keynes imaginou em 1930 para os "netos" da geração dele.',
      licao: 'Este final é o mais especulativo de todos. Ele só aparece quando a produtividade cresce e o ganho é dividido de propósito.'
    },
    {
      id: 'transicao-justa',
      titulo: 'Transição justa',
      resposta: 'Neste futuro, não.',
      cond: function (w) { return w.des <= 9 && w.desig <= 58 && w.prod >= 56 && w.coesao >= 50; },
      texto: 'A automação avançou bastante, muitas profissões mudaram e algumas sumiram. Mas o país investiu em formação, protegeu quem perdeu o emprego e repartiu parte dos ganhos. Ninguém diria que foi fácil.',
      licao: 'As mesmas máquinas podem gerar futuros muito diferentes. O que mudou o resultado foram as escolhas feitas no caminho.'
    },
    {
      id: 'poucos',
      titulo: 'Prosperidade para poucos',
      resposta: 'Neste futuro, não exatamente. A maioria trabalha, mas ganha menos.',
      cond: function (w) { return w.prod >= 60 && w.desig >= 70; },
      texto: 'A economia nunca produziu tanto. Os donos das máquinas e os profissionais mais qualificados ganharam muito. A maior parte das pessoas continua trabalhando, só que em funções piores, mais instáveis e mal pagas.',
      licao: 'Desemprego baixo não quer dizer que a tecnologia foi boa para todos. A pergunta também é quem fica com os ganhos.'
    },
    {
      id: 'freio',
      titulo: 'Freio de mão puxado',
      resposta: 'Neste futuro, não, mas o país ficou para trás.',
      cond: function (w) { return w.aut <= 46 && w.prod < 55; },
      texto: 'O país segurou a automação e protegeu empregos no curto prazo. Mas outros países avançaram, os produtos ficaram mais caros e várias empresas fecharam ou foram embora, levando os empregos junto.',
      licao: 'Frear a tecnologia não protege para sempre. A competição com outros países também decide o futuro do trabalho.'
    },
    {
      id: 'equilibrio',
      titulo: 'Equilíbrio frágil',
      resposta: 'Neste futuro, ainda não.',
      cond: function () { return true; },
      texto: 'O país chegou a 2045 sem catástrofe e sem final feliz. Algumas decisões ajudaram, outras atrapalharam. O desemprego e a desigualdade estão em níveis que exigem atenção, e o futuro continua em aberto.',
      licao: 'A maior parte dos futuros reais deve se parecer com este: nem colapso, nem paraíso, mas um resultado que depende das próximas decisões.'
    }
  ];
})(window.ESF = window.ESF || {});
