import { useState, useEffect } from 'react'
import { fetchShoes } from '../data/shoes'
import { useApp } from '../context/AppContext'
import ShoeCard from '../components/ShoeCard'
import Filters from '../components/Filters'
import Pagination from '../components/Pagination'
import Sidebar from '../components/Sidebar'

const PER_PAGE = 10

export default function Projects() {
  const { setSelectedProject } = useApp()
  const [shoes, setShoes] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ categoria: '', marca: '' })
  const [applied, setApplied] = useState({ categoria: '', marca: '' })
  const [page, setPage] = useState(1)

  // Carga de datos con useEffect + Promesa
  useEffect(() => {
    fetchShoes().then((data) => {
      setShoes(data)
      setLoading(false)
    })
  }, [])

  const categorias = [...new Set(shoes.map((s) => s.categoria))]

  const filtered = shoes.filter(
    (s) =>
      (applied.categoria === '' || s.categoria === applied.categoria) &&
      s.marca.toLowerCase().includes(applied.marca.toLowerCase())
  )

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const visibles = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const aplicar = () => {
    setApplied(filters)
    setPage(1)
  }

  const limpiar = () => {
    const vacio = { categoria: '', marca: '' }
    setFilters(vacio)
    setApplied(vacio)
    setPage(1)
  }

  return (
    <div className="catalogo">
      <h1>Catálogo de zapatos</h1>
      <Filters
        categorias={categorias}
        filters={filters}
        setFilters={setFilters}
        onApply={aplicar}
        onClear={limpiar}
      />

      {loading ? (
        <p>Cargando catálogo...</p>
      ) : visibles.length === 0 ? (
        <p>No hay zapatos que coincidan con el filtro.</p>
      ) : (
        <div className="shoe-grid">
          {visibles.map((s) => (
            <ShoeCard key={s.id} shoe={s} onSelect={setSelectedProject} />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      <Sidebar />
    </div>
  )
}