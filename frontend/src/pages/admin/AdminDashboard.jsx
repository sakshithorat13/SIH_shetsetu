import DashboardLayout from '../../layouts/DashboardLayout'
import StatCard from '../../components/StatCard'
import Card from '../../components/Card'
import Button from '../../components/Button'

const stats = [
  { title: 'Total Users', value: '2,341' },
  { title: 'Active Listings', value: '412' },
  { title: 'Total Transactions', value: '3,210' },
  { title: 'Pending Verifications', value: '12' },
]

const userStats = [
  { role: 'Farmers', value: '1,842' },
  { role: 'FPO Admins', value: '128' },
  { role: 'Institutional Buyers', value: '210' },
  { role: 'Service Providers', value: '150' },
  { role: 'Admins', value: '11' },
]

const quickActions = [
  { key: 'verify', title: 'Verify Users' },
  { key: 'listings', title: 'Manage Listings' },
  { key: 'transactions', title: 'View Transactions' },
  { key: 'disputes', title: 'Manage Disputes' },
  { key: 'reports', title: 'View Reports' },
]

const pendingVerifications = [
  { user: 'Ramesh', role: 'Farmer', date: '2026-08-20', type: 'KYC', status: 'Pending' },
  { user: 'GreenFPO', role: 'FPO Admin', date: '2026-08-18', type: 'Org Docs', status: 'Pending' },
]

const transactions = [
  { id: 'T-7001', buyer: 'AgroCorp', seller: 'GreenFPO', crop: 'Onion', qty: '1 ton', amount: '₹ 20,000', status: 'Completed' },
  { id: 'T-7002', buyer: 'WholesaleMart', seller: 'Farmer: Ramesh', crop: 'Potato', qty: '500 kg', amount: '₹ 6,000', status: 'Pending' },
]

const disputes = [
  { id: 'D-4001', user: 'vendor123', order: 'ORD-5009', issue: 'Missing items', date: '2026-08-20', status: 'Open' },
  { id: 'D-4002', user: 'buyer998', order: 'ORD-4990', issue: 'Quality dispute', date: '2026-08-19', status: 'Investigating' },
]

const recentActivity = [
  'New farmer registered: Ramesh',
  'Buyer posted requirement: R-9001',
  'New lot created: L-1003',
  'Deal completed: T-7001',
  'Dispute raised: D-4001',
  'Service provider registered: TransFast'
]

const systemOverview = [
  { label: 'Active Users', value: '1,120' },
  { label: 'Active Listings', value: '412' },
  { label: 'Orders', value: '530' },
  { label: 'Completed Transactions', value: '3,210' },
]

export default function AdminDashboard(){
  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="card welcome-card">
        <div>
          <h2>Welcome back, Admin</h2>
          <p className="muted">Monitor and manage the SHESETU platform.</p>
        </div>
        <div>
          <Button variant="primary">View Reports</Button>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map(s => <StatCard key={s.title} title={s.title} value={s.value} />)}
      </div>

      <div className="grid-2">
        <div>
          <Card>
            <h3>User Statistics</h3>
            <div className="user-stats">
              {userStats.map(u => (
                <div key={u.role} className="user-stat">
                  <div className="user-role">{u.role}</div>
                  <div className="user-value">{u.value}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3>Pending Verifications</h3>
            <table className="verifications-table">
              <thead><tr><th>User</th><th>Role</th><th>Reg. Date</th><th>Type</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {pendingVerifications.map((v,i)=>(
                  <tr key={i}>
                    <td>{v.user}</td>
                    <td>{v.role}</td>
                    <td>{v.date}</td>
                    <td>{v.type}</td>
                    <td>{v.status}</td>
                    <td>
                      <div style={{display:'flex',gap:8}}>
                        <button className="btn btn-primary" onClick={(e)=>e.stopPropagation()}>Verify</button>
                        <button className="btn btn-ghost" onClick={(e)=>e.stopPropagation()}>Review</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card>
            <h3>Recent Transactions</h3>
            <table className="transactions-table">
              <thead><tr><th>ID</th><th>Buyer</th><th>Seller</th><th>Crop</th><th>Qty</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {transactions.map((t,i)=>(
                  <tr key={i}>
                    <td>{t.id}</td>
                    <td>{t.buyer}</td>
                    <td>{t.seller}</td>
                    <td>{t.crop}</td>
                    <td>{t.qty}</td>
                    <td>{t.amount}</td>
                    <td>{t.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        <div>
          <Card>
            <h3>Quick Actions</h3>
            <div className="quick-actions-row">
              {quickActions.map(a => (
                <div key={a.key} className="quick-action-pill">
                  <div className="pill-body">
                    <div className="action-title">{a.title}</div>
                  </div>
                  <div>
                    <button className="btn btn-ghost" onClick={(e)=>e.stopPropagation()}>Open</button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3>Disputes</h3>
            <table className="disputes-table">
              <thead><tr><th>Dispute</th><th>User</th><th>Order</th><th>Issue</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {disputes.map((d,i)=>(
                  <tr key={i}>
                    <td>{d.id}</td>
                    <td>{d.user}</td>
                    <td>{d.order}</td>
                    <td>{d.issue}</td>
                    <td>{d.date}</td>
                    <td>{d.status}</td>
                    <td><button className="btn btn-ghost" onClick={(e)=>e.stopPropagation()}>Review</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card>
            <h3>Platform Activity</h3>
            <ul className="muted-list">
              {recentActivity.map((r,i)=>(<li key={i}>{r}</li>))}
            </ul>
          </Card>

          <Card>
            <h3>System Overview</h3>
            <div className="system-overview">
              {systemOverview.map(s => (
                <div key={s.label} className="system-item">
                  <div className="system-label">{s.label}</div>
                  <div className="system-value">{s.value}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

