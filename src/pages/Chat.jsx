import ChatBox from '../components/ChatBox'
import ContactForm from '../components/ContactForm'

export default function Chat() {
  return (
    <div className="chat-page">
      <h1>Chat y contacto</h1>
      <div className="chat-layout">
        <ChatBox />
        <ContactForm />
      </div>
    </div>
  )
}