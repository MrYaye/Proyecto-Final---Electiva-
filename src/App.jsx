import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Stack from './pages/Stack'
import Chat from './pages/Chat'
import ValueProposal from './pages/ValueProposal'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<Projects />} />
          <Route path="/stack" element={<Stack />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/propuesta" element={<ValueProposal />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}