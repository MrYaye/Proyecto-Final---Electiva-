import { stack, herramientasIA, experiencias } from '../data/stack'

export default function Stack() {
  return (
    <div className="stack-page">
      <h1>Stack tecnológico y estudios</h1>

      <section>
        <h2>Stack implementado</h2>
        <div className="stack-grid">
          {stack.map((t) => (
            <article key={t.nombre} className="stack-card">
              <img src={t.imagen} alt={t.nombre} />
              <h3>{t.nombre}</h3>
              <p>{t.descripcion}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Herramientas de IA utilizadas</h2>
        <div className="stack-grid">
          {herramientasIA.map((h) => (
            <article key={h.nombre} className="stack-card">
              <img src={h.imagen} alt={h.nombre} />
              <h3>{h.nombre}</h3>
              <p>{h.uso}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Experiencia laboral</h2>
        <ol className="timeline">
          {experiencias.map((e) => (
            <li key={e.titulo}>
              <span className="periodo">{e.periodo}</span>
              <h3>{e.titulo}</h3>
              <p className="lugar">{e.lugar}</p>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}