const express = require('express')
const {
  perguntarQualidadeTreino,
  perguntarDuvidasTreino,
  perguntarSono,
  perguntarHumor,
  perguntarEstresse,
  perguntarAgua,
  perguntarPeso,
} = require('./perguntas')
const { sendText } = require('./whatsapp')

const router = express.Router()

// Verificação do webhook pela Meta
router.get('/', (req, res) => {
  const mode = req.query['hub.mode']
  const token = req.query['hub.verify_token']
  const challenge = req.query['hub.challenge']
  if (mode === 'subscribe' && token === process.env.WEBHOOK_VERIFY_TOKEN) {
    return res.status(200).send(challenge)
  }
  res.sendStatus(403)
})

// Recebe respostas dos alunos e avança o fluxo
router.post('/', async (req, res) => {
  const body = req.body
  if (body.object !== 'whatsapp_business_account') return res.sendStatus(404)

  const entry = body.entry?.[0]?.changes?.[0]?.value
  const message = entry?.messages?.[0]
  if (!message) return res.sendStatus(200)

  const telefone = message.from
  const tipo = message.type

  let respostaId = null
  let respostaTexto = null

  if (tipo === 'interactive') {
    const interactive = message.interactive
    if (interactive.type === 'list_reply') {
      respostaId = interactive.list_reply.id
      respostaTexto = interactive.list_reply.title
    } else if (interactive.type === 'button_reply') {
      respostaId = interactive.button_reply.id
      respostaTexto = interactive.button_reply.title
    }
  } else if (tipo === 'text') {
    respostaTexto = message.text.body
    respostaId = 'texto_livre'
  }

  console.log(`Resposta de ${telefone}: [${respostaId}] ${respostaTexto}`)

  // Fluxo do check-in — cada resposta dispara a proxima pergunta
  if (respostaId?.startsWith('treinos_')) {
    await perguntarQualidadeTreino(telefone)

  } else if (respostaId?.startsWith('treino_')) {
    await perguntarDuvidasTreino(telefone)

  } else if (respostaId === 'texto_livre') {
    // Resposta de texto livre (duvidas do treino) — vai para sono
    await perguntarSono(telefone)

  } else if (respostaId?.startsWith('sono_')) {
    await perguntarHumor(telefone)

  } else if (respostaId?.startsWith('humor_')) {
    await perguntarEstresse(telefone)

  } else if (respostaId?.startsWith('estresse_')) {
    await perguntarAgua(telefone)

  } else if (respostaId?.startsWith('agua_')) {
    await perguntarPeso(telefone)

  } else if (respostaId?.startsWith('peso_')) {
    await sendText(telefone, 'Check-in concluido! Obrigado por responder. Seu treinador ja recebeu tudo e vai analisar em breve.')
  }

  res.sendStatus(200)
})

module.exports = router
