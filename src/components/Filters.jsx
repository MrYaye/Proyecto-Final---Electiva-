export default function Filters({ categorias, filters, setFilters, onApply, onClear }) {
  return (
    <section className="filters">
      <select
        value={filters.categoria}
        onChange={(e) => setFilters({ ...filters, categoria: e.target.value })}
      >
        <option value="">Todas las categorías</option>
        {categorias.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Buscar por marca..."
        value={filters.marca}
        onChange={(e) => setFilters({ ...filters, marca: e.target.value })}
      />

      <button className="btn btn-primario" onClick={onApply}>Filtrar</button>
      <button className="btn btn-secundario" onClick={onClear}>Limpiar filtros</button>
    </section>
  )
}