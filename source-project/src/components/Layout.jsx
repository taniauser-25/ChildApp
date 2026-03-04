import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/demo', label: 'Live Demo' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/deploy', label: 'Deploy' },
]

function NavButton({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `nav-button ${isActive ? 'nav-button-active' : ''}`
      }
    >
      {label}
    </NavLink>
  )
}

export default function Layout({ children }) {
  return (
    <div className="page-shell">
      <header className="topbar card">
        <div>
          <div className="hero-tag">KidSafe Chat</div>
          <div className="topbar-title">GitHub Pages Ready Prototype</div>
          <p className="topbar-copy">
            Hash-based routing lets you move between screens with buttons on GitHub Pages.
          </p>
        </div>
        <nav className="nav-row" aria-label="Primary">
          {navItems.map((item) => (
            <NavButton key={item.to} to={item.to} label={item.label} />
          ))}
        </nav>
      </header>

      {children}
    </div>
  )
}
