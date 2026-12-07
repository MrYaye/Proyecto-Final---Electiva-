import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/stack', label: 'Stack y estudios' },
  { to: '/chat', label: 'Chat y contacto' },
  { to: '/propuesta', label: 'Propuesta de valor' },
]

export default function Navbar() {
  return (
    <header className="header">
      <span className="logo">PasoFirme</span>
      <nav className="navbar">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}