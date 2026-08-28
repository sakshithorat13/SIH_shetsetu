import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <Link to="/" className="brand-link">SHESETU</Link>
        <span className="brand-sub">Agritech Market Linkage</span>
      </div>
      <nav className="nav-actions">
        <Link to="/role-selection" className="btn btn-ghost">Select Role</Link>
      </nav>
    </header>
  )
}
