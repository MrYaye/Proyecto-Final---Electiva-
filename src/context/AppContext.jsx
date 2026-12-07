import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  // Proyecto seleccionado para el sidebar de detalle
  const [selectedProject, setSelectedProject] = useState(null)

  // Historial del chat, persistido en localStorage
  const [chatHistory, setChatHistory] = useState(() => {
    const saved = localStorage.getItem('chatHistory')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory))
  }, [chatHistory])

  const addMessage = (message) =>
    setChatHistory((prev) => [...prev, message])

  const clearChat = () => setChatHistory([])

  return (
    <AppContext.Provider
      value={{ selectedProject, setSelectedProject, chatHistory, addMessage, clearChat }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)