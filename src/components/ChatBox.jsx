import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { askAI } from '../services/aiService'

export default function ChatBox() {
  const { chatHistory, addMessage, clearChat } = useApp()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory, loading])

  const enviar = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    const userMsg = { role: 'user', text }
    addMessage(userMsg)
    setInput('')
    setError('')
    setLoading(true)

    try {
      const reply = await askAI([...chatHistory, userMsg])
      addMessage({ role: 'assistant', text: reply })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chatbox">
      <div className="chat-header">
        <h2>Asistente PasoFirme</h2>
        <button className="btn btn-secundario" onClick={clearChat}>Borrar historial</button>
      </div>

      <div className="chat-messages">
        {chatHistory.length === 0 && (
          <p className="chat-vacio">Pregúntame por zapatos, tallas o precios 👟</p>
        )}
        {chatHistory.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>{m.text}</div>
        ))}
        {loading && <div className="msg assistant">Escribiendo...</div>}
        {error && <div className="chat-error">⚠ {error}</div>}
        <div ref={endRef} />
      </div>

      <form className="chat-form" onSubmit={enviar}>
        <input
          type="text"
          placeholder="Escribe tu mensaje..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="btn btn-primario" type="submit" disabled={loading}>Enviar</button>
      </form>
    </div>
  )
}