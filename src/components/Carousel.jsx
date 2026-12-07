import { useState, useEffect } from 'react'

export default function Carousel({ slides }) {
  const [actual, setActual] = useState(0)

  const anterior = () => setActual((actual - 1 + slides.length) % slides.length)
  const siguiente = () => setActual((actual + 1) % slides.length)

  // Avanza solo cada 5 segundos
  useEffect(() => {
    const id = setInterval(() => setActual((a) => (a + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [slides.length])

  const s = slides[actual]

  return (
    <div className="carousel">
      <button className="carousel-btn" onClick={anterior} aria-label="Anterior">‹</button>
      <div className="carousel-slide">
        <span className="carousel-icono">{s.icono}</span>
        <h3>{s.titulo}</h3>
        <p>{s.texto}</p>
      </div>
      <button className="carousel-btn" onClick={siguiente} aria-label="Siguiente">›</button>
      <div className="carousel-puntos">
        {slides.map((_, i) => (
          <span key={i} className={i === actual ? 'punto activo' : 'punto'} onClick={() => setActual(i)} />
        ))}
      </div>
    </div>
  )
}