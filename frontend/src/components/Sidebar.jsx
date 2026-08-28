import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <ul>
        <li><Link to="/farmer">Farmer</Link></li>
        <li><Link to="/fpo">FPO Admin</Link></li>
        <li><Link to="/institutional-buyer">Institutional Buyer</Link></li>
        <li><Link to="/service-provider">Service Provider</Link></li>
        <li><Link to="/admin">Admin</Link></li>
      </ul>
    </aside>
  )
}
