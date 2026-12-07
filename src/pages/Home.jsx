import { Link } from 'react-router-dom'
import { store } from '../data/store'

export default function Home() {
  return (
    <div className="home">
      <section className="banner">
        <div className="banner-texto">
          <h1>{store.nombre}</h1>
          <p className="slogan">{store.slogan}</p>
          <p>{store.descripcion}</p>
          <div className="botones">
            <Link to="/proyectos" className="btn btn-primario">
              Ver catálogo
            </Link>
            <Link to="/chat" className="btn btn-secundario">
              Contáctanos
            </Link>
          </div>
        </div>
        <img src={store.imagen} alt={`Zapatos de ${store.nombre}`} />
      </section>

      <section className="biografia">
        <h2>Quiénes somos</h2>
        <div className="bio-grid">
          {store.biografia.map((item) => (
            <article key={item.titulo} className="bio-card">
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="redes">
        <h2>Síguenos</h2>
        <div className="redes-lista">
          {store.redes.map((r) => (
            <a key={r.nombre} href={r.url} target="_blank" rel="noreferrer">
              {r.nombre}
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}