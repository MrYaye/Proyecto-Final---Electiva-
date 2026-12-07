export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Anterior</button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button key={n} className={n === page ? 'activo' : ''} onClick={() => setPage(n)}>
          {n}
        </button>
      ))}
      <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Siguiente</button>
    </div>
  )
}