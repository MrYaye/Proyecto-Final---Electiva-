import { useApp } from '../context/AppContext'

export default function Sidebar() {
  const { selectedProject, setSelectedProject } = useApp()
  if (!selectedProject) return null
  const s = selectedProject

  return (
    <>
      <div className="overlay" onClick={() => setSelectedProject(null)} />
      <aside className="sidebar">
        <button className="cerrar" onClick={() => setSelectedProject(null)}>✕</button>
        <img src={s.imagen} alt={s.nombre} />
        <h2>{s.nombre}</h2>
        <ul>
          <li><strong>Marca:</strong> {s.marca}</li>
          <li><strong>Categoría:</strong> {s.categoria}</li>
          <li><strong>Precio:</strong> ${s.precio.toLocaleString('es-CO')}</li>
          <li><strong>Color:</strong> {s.color}</li>
          <li><strong>Tallas:</strong> {s.tallas.join(', ')}</li>
        </ul>
        <p>{s.descripcion}</p>
      </aside>
    </>
  )
}