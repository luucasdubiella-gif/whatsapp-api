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

// Política de privacidade
app.get('/privacidade', (req, res) => {
  res.send(`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Política de Privacidade</title></head><body style="font-family:sans-serif;max-width:700px;margin:40px auto;padding:0 20px">
<h1>Política de Privacidade — Método Evolução Integrada</h1>
<p>Última atualização: junho de 2025</p>
<p>O Método Evolução Integrada coleta respostas de check-in semanal via WhatsApp (número de treinos, sono, humor, estresse, hidratação e peso) exclusivamente para acompanhamento de alunos pelo treinador.</p>
<p>Os dados são usados somente para fins de orientação esportiva e não são compartilhados com terceiros.</p>
<p>Para solicitar exclusão dos seus dados, entre em contato pelo WhatsApp ou e-mail: <strong>luucas.dubiella@gmail.com</strong></p>
</body></html>`)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`🚀 API rodando em http://localhost:${PORT}`))
