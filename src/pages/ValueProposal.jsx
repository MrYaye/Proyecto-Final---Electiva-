import { Link } from 'react-router-dom'
import Carousel from '../components/Carousel'
import '../styles/propuesta.css'

const slides = [
  { icono: '🚚', titulo: 'Envío a todo el país', texto: 'Recibe tus zapatos en 2 a 5 días hábiles, con seguimiento del pedido.' },
  { icono: '🛡️', titulo: 'Garantía de 30 días', texto: 'Si no es tu talla o tiene un defecto, lo cambiamos sin costo.' },
  { icono: '📏', titulo: 'Asesoría de tallas con IA', texto: 'Nuestro asistente te recomienda el par ideal según tu uso y tu talla.' },
  { icono: '💳', titulo: 'Pagos flexibles', texto: 'Paga con tarjeta, transferencia o contra entrega.' },
]

const beneficios = [
  { titulo: 'Calidad comprobada', texto: 'Trabajamos con marcas reconocidas y revisamos cada par antes de enviarlo.' },
  { titulo: 'Precios justos', texto: 'Catálogo para todos los presupuestos, sin sobrecostos.' },
  { titulo: 'Atención cercana', texto: 'Te acompañamos antes y después de la compra por chat.' },
]

export default function ValueProposal() {
  return (
    <div className="propuesta">
      <section>
        <h1>¿Por qué comprar en PasoFirme?</h1>
        <Carousel slides={slides} />
      </section>

      <section>
        <h2>Lo que nos hace diferentes</h2>
        <div className="beneficios-grid">
          {beneficios.map((b) => (
            <article key={b.titulo} className="beneficio">
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
            </article>
          ))}
        </div>
        <div className="botones">
          <Link to="/proyectos" className="btn btn-primario">Ver catálogo</Link>
          <Link to="/chat" className="btn btn-secundario">Hablar con el asistente</Link>
        </div>
      </section>
    </div>
  )
}