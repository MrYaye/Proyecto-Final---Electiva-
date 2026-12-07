import { shoes } from '../data/shoes'

const API_KEY = import.meta.env.VITE_AI_API_KEY
const MODEL = import.meta.env.VITE_AI_MODEL || 'gemini-2.0-flash'
const MAX_HISTORY = 6 // token optimization: solo se envían los últimos mensajes
const MAX_OUTPUT_TOKENS = 300 // token optimization: respuestas cortas

// Catálogo compacto: solo los datos necesarios, no el objeto completo
const catalogo = shoes
  .map((s) => `${s.nombre}|${s.marca}|${s.categoria}|$${s.precio}|tallas ${s.tallas[0]}-${s.tallas.at(-1)}`)
  .join('\n')

// Prompt engineering: rol, tarea, restricciones y formato
const SYSTEM_PROMPT = `Eres el asistente virtual de PasoFirme, una tienda de zapatos en Cali, Colombia.
Tu tarea: recomendar zapatos y resolver dudas de tallas, precios y categorías.
Reglas:
- Usa solo los productos del catálogo de abajo. Si no hay uno adecuado, dilo.
- Responde en español, máximo 3 frases, tono amable.
- Si preguntan algo ajeno a la tienda, redirige con cortesía al catálogo.
Catálogo (nombre|marca|categoría|precio COP|tallas):
${catalogo}`

export async function askAI(messages) {
  if (!API_KEY) throw new Error('Falta la API key en el archivo .env')

  let recent = messages.slice(-MAX_HISTORY)
  // La API exige que la conversación empiece con un mensaje del usuario
  while (recent.length && recent[0].role !== 'user') recent = recent.slice(1)

  const contents = recent.map((m) => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }],
  }))

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: { maxOutputTokens: MAX_OUTPUT_TOKENS, temperature: 0.7 },
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error?.message || `Error ${res.status}`)
  }

  const data = await res.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? 'No pude generar una respuesta.'
}