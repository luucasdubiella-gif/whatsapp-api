const axios = require('axios')

const BASE_URL = 'https://graph.facebook.com/v19.0'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
    'Content-Type': 'application/json',
  },
})

// Envia mensagem de texto simples
async function sendText(to, text) {
  const { data } = await api.post(`/${process.env.WHATSAPP_PHONE_ID}/messages`, {
    messaging_product: 'whatsapp',
    to,
    type: 'text',
    text: { body: text },
  })
  return data
}

// Envia pergunta com lista de opções (até 10 itens — ideal para 0-7 treinos)
async function sendList(to, { header, body, footer, buttonLabel, sections }) {
  const { data } = await api.post(`/${process.env.WHATSAPP_PHONE_ID}/messages`, {
    messaging_product: 'whatsapp',
    to,
    type: 'interactive',
    interactive: {
      type: 'list',
      header: { type: 'text', text: header },
      body: { text: body },
      footer: footer ? { text: footer } : undefined,
      action: {
        button: buttonLabel || 'Selecionar',
        sections,
      },
    },
  })
  return data
}

// Envia pergunta com botões rápidos (até 3 botões)
async function sendButtons(to, { body, buttons }) {
  const { data } = await api.post(`/${process.env.WHATSAPP_PHONE_ID}/messages`, {
    messaging_product: 'whatsapp',
    to,
    type: 'interactive',
    interactive: {
      type: 'button',
      body: { text: body },
      action: {
        buttons: buttons.map((b, i) => ({
          type: 'reply',
          reply: { id: b.id || `btn_${i}`, title: b.label },
        })),
      },
    },
  })
  return data
}

module.exports = { sendText, sendList, sendButtons }
