const { sendList, sendButtons, sendText } = require('./whatsapp')

async function perguntarTreinos(telefone) {
  return sendList(telefone, {
    header: 'Check-in Semanal',
    body: 'Quantos treinos voce fez essa semana?',
    footer: 'Toque no botao abaixo para responder',
    buttonLabel: 'Responder agora',
    sections: [{
      title: 'Selecione abaixo',
      rows: [
        { id: 'treinos_0', title: 'Nenhum treino', description: 'Tudo bem, vamos melhorar!' },
        { id: 'treinos_1', title: '1 treino' },
        { id: 'treinos_2', title: '2 treinos' },
        { id: 'treinos_3', title: '3 treinos' },
        { id: 'treinos_4', title: '4 treinos' },
        { id: 'treinos_5', title: '5 treinos' },
        { id: 'treinos_6', title: '6 treinos' },
        { id: 'treinos_7', title: '7 treinos', description: 'Semana perfeita!' },
      ],
    }],
  })
}

async function perguntarQualidadeTreino(telefone) {
  return sendButtons(telefone, {
    body: 'Como voce avalia a qualidade dos seus treinos essa semana?',
    buttons: [
      { id: 'treino_fraco', label: 'Fraco' },
      { id: 'treino_normal', label: 'Normal' },
      { id: 'treino_otimo', label: 'Otimo' },
    ],
  })
}

async function perguntarDuvidasTreino(telefone) {
  return sendText(telefone, 'Tem alguma duvida sobre os treinos dessa semana? Se sim, escreva aqui. Se nao tiver, responda: Nao')
}

async function perguntarSono(telefone) {
  return sendList(telefone, {
    header: 'Check-in Semanal',
    body: 'Quantas horas voce dormiu por noite essa semana?',
    footer: 'Toque no botao abaixo para responder',
    buttonLabel: 'Responder agora',
    sections: [{
      title: 'Horas de sono',
      rows: [
        { id: 'sono_menos5', title: 'Menos de 5h', description: 'Precisa melhorar o descanso' },
        { id: 'sono_5a6', title: 'Entre 5h e 6h' },
        { id: 'sono_6a7', title: 'Entre 6h e 7h' },
        { id: 'sono_7a8', title: 'Entre 7h e 8h' },
        { id: 'sono_mais8', title: 'Mais de 8h', description: 'Otimo descanso!' },
      ],
    }],
  })
}

async function perguntarHumor(telefone) {
  return sendButtons(telefone, {
    body: 'Como esta seu humor essa semana?',
    buttons: [
      { id: 'humor_mal', label: 'Mal' },
      { id: 'humor_regular', label: 'Regular' },
      { id: 'humor_bem', label: 'Bem' },
    ],
  })
}

async function perguntarEstresse(telefone) {
  return sendButtons(telefone, {
    body: 'Qual foi seu nivel de estresse essa semana?',
    buttons: [
      { id: 'estresse_baixo', label: 'Baixo' },
      { id: 'estresse_medio', label: 'Medio' },
      { id: 'estresse_alto', label: 'Alto' },
    ],
  })
}

async function perguntarAgua(telefone) {
  return sendList(telefone, {
    header: 'Check-in Semanal',
    body: 'Quantos litros de agua voce bebeu por dia essa semana?',
    footer: 'Toque no botao abaixo para responder',
    buttonLabel: 'Responder agora',
    sections: [{
      title: 'Litros por dia',
      rows: [
        { id: 'agua_menos1', title: 'Menos de 1L', description: 'Precisa hidratar mais!' },
        { id: 'agua_1a2', title: 'Entre 1L e 2L' },
        { id: 'agua_2a3', title: 'Entre 2L e 3L' },
        { id: 'agua_mais3', title: 'Mais de 3L', description: 'Hidratacao excelente!' },
      ],
    }],
  })
}

async function perguntarPeso(telefone) {
  return sendList(telefone, {
    header: 'Check-in Semanal',
    body: 'Qual e o seu peso atual?',
    footer: 'Toque no botao abaixo para responder',
    buttonLabel: 'Responder agora',
    sections: [{
      title: 'Peso em kg',
      rows: [
        { id: 'peso_ate50', title: 'Ate 50kg' },
        { id: 'peso_50a55', title: '50 a 55kg' },
        { id: 'peso_55a60', title: '55 a 60kg' },
        { id: 'peso_60a65', title: '60 a 65kg' },
        { id: 'peso_65a70', title: '65 a 70kg' },
        { id: 'peso_70a75', title: '70 a 75kg' },
        { id: 'peso_75a80', title: '75 a 80kg' },
        { id: 'peso_80a85', title: '80 a 85kg' },
        { id: 'peso_85a90', title: '85 a 90kg' },
        { id: 'peso_90a95', title: '90 a 95kg' },
      ],
    }, {
      title: 'Acima de 95kg',
      rows: [
        { id: 'peso_95a100', title: '95 a 100kg' },
        { id: 'peso_100a105', title: '100 a 105kg' },
        { id: 'peso_105a110', title: '105 a 110kg' },
        { id: 'peso_110a115', title: '110 a 115kg' },
        { id: 'peso_115a120', title: '115 a 120kg' },
        { id: 'peso_120a125', title: '120 a 125kg' },
        { id: 'peso_125a130', title: '125 a 130kg' },
        { id: 'peso_mais130', title: 'Acima de 130kg' },
      ],
    }],
  })
}

async function enviarCheckinSemanal(telefone) {
  await perguntarTreinos(telefone)
}

module.exports = {
  perguntarTreinos,
  perguntarQualidadeTreino,
  perguntarDuvidasTreino,
  perguntarSono,
  perguntarHumor,
  perguntarEstresse,
  perguntarAgua,
  perguntarPeso,
  enviarCheckinSemanal,
}
