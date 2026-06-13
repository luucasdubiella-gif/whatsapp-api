require('dotenv').config()
const express = require('express')
const webhookRouter = require('./webhook')
const { enviarCheckinSemanal, perguntarTreinos } = require('./perguntas')
const { sendText } = require('./whatsapp')

const app = express()
app.use(express.json())

// Webhook da Meta
app.use('/webhook', webhookRouter)

// --- Rotas internas para disparar mensagens ---

// Envia check-in para um aluno
// POST /checkin  body: { telefone: "5511999999999" }
app.post('/checkin', async (req, res) => {
  const { telefone } = req.body
  if (!telefone) return res.status(400).json({ erro: 'telefone obrigatório' })

  try {
    await enviarCheckinSemanal(telefone)
    res.json({ ok: true, mensagem: 'Check-in enviado' })
  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).json({ erro: err.response?.data || err.message })
  }
})

// Envia mensagem de texto livre
// POST /texto  body: { telefone: "5511999999999", mensagem: "Olá!" }
app.post('/texto', async (req, res) => {
  const { telefone, mensagem } = req.body
  if (!telefone || !mensagem) return res.status(400).json({ erro: 'telefone e mensagem obrigatórios' })

  try {
    await sendText(telefone, mensagem)
    res.json({ ok: true })
  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).json({ erro: err.response?.data || err.message })
  }
})

// Health check
app.get('/', (req, res) => res.json({ status: 'online', projeto: 'Método Evolução Integrada' }))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`🚀 API rodando em http://localhost:${PORT}`))
