export default function ShoeCard({ shoe, onSelect }) {
  return (
    <article className="shoe-card">
      <img src={shoe.imagen} alt={shoe.nombre} />
      <div className="shoe-info">
        <span className="badge">{shoe.categoria}</span>
        <h3>{shoe.nombre}</h3>
        <p className="marca">{shoe.marca}</p>
        <p className="precio">${shoe.precio.toLocaleString('es-CO')}</p>
        <button className="btn btn-primario" onClick={() => onSelect(shoe)}>
          Ver detalle
        </button>
      </div>
    </article>
  )
}