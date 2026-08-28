import RoleCard from '../components/RoleCard'
import Navbar from '../components/Navbar'

const roles = [
  { role: 'Farmer', key: 'farmer', path: '/farmer', desc: 'Sell produce, check mandi prices and manage your lots.', icon: '🌾' },
  { role: 'FPO Admin', key: 'fpo_admin', path: '/fpo', desc: 'Manage pooled produce, farmers and collective selling.', icon: '🤝' },
  { role: 'Institutional Buyer', key: 'institutional_buyer', path: '/institutional-buyer', desc: 'Post requirements, discover produce and manage procurement.', icon: '🏬' },
  { role: 'Service Provider', key: 'service_provider', path: '/service-provider', desc: 'Manage transport/storage services and bookings.', icon: '🚚' },
  { role: 'Admin', key: 'admin', path: '/admin', desc: 'Monitor users, transactions, disputes and platform activity.', icon: '🛠️' },
]

export default function RoleSelection() {
  return (
    <div>
      <Navbar />
      <div className="page-container">
        <h1>Select Your Role</h1>
        <p className="muted">Choose a role to continue to the appropriate dashboard.</p>

        <div className="roles-grid">
          {roles.map(r => (
            <RoleCard key={r.key} roleKey={r.key} role={r.role} description={r.desc} path={r.path} icon={r.icon} />
          ))}
        </div>
      </div>
    </div>
  )
}
