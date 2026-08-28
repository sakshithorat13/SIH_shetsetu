import DashboardLayout from '../../layouts/DashboardLayout'
import StatCard from '../../components/StatCard'
import Card from '../../components/Card'
import Button from '../../components/Button'

const stats = [
  { title: 'Total Farmers', value: '128' },
  { title: 'Pooled Produce', value: '52.3 tons' },
  { title: 'Active Lots', value: '18' },
  { title: 'Pending Deals', value: '4' },
]

const quickActions = [
  { key: 'addFarmer', title: 'Add Farmer', icon: '👤' },
  { key: 'createPool', title: 'Create Produce Pool', icon: '🧺' },
  { key: 'viewLots', title: 'View Active Lots', icon: '📦' },
  { key: 'findBuyers', title: 'Find Buyers', icon: '🔎' },
  { key: 'manageDeals', title: 'Manage Deals', icon: '🤝' },
]

const producePool = [
  { crop: 'Onion', qty: '12.4 tons', farmers: 48, avgPrice: '₹ 20 / kg', status: 'Ready' },
  { crop: 'Tomato', qty: '8.2 tons', farmers: 32, avgPrice: '₹ 28 / kg', status: 'Price Watch' },
  { crop: 'Potato', qty: '15.7 tons', farmers: 60, avgPrice: '₹ 12 / kg', status: 'Ready' },
]

const activeLots = [
  { id: 'L-1001', crop: 'Onion', qty: '500 kg', quality: 'A', expected: '₹ 21 / kg', status: 'Open' },
  { id: 'L-1002', crop: 'Tomato', qty: '200 kg', quality: 'B', expected: '₹ 27 / kg', status: 'Negotiation' },
  { id: 'L-1003', crop: 'Potato', qty: '1,200 kg', quality: 'A', expected: '₹ 11 / kg', status: 'Open' },
]

const recentActivity = [
  'Farmer added: Ramesh (UP)',
  'Produce added to pool: 200kg - Onion',
  'Buyer offer received: 1 ton - Tomato',
  'Deal accepted: Offer#451',
  'Lot created: L-1003 (Potato)'
]

const buyerOffers = [
  { buyer: 'AgroCorp', crop: 'Onion', qty: '1,000 kg', price: '₹ 20 / kg', status: 'Pending' },
  { buyer: 'FreshFoods Ltd.', crop: 'Tomato', qty: '200 kg', price: '₹ 26 / kg', status: 'Offered' },
  { buyer: 'WholesaleMart', crop: 'Potato', qty: '500 kg', price: '₹ 11 / kg', status: 'Pending' },
]

export default function FpoDashboard() {
  return (
    <DashboardLayout title="FPO Admin Dashboard">
      <div className="card welcome-card">
        <div>
          <h2>Welcome back, FPO Admin</h2>
          <p className="muted">Manage your collective produce, farmer network and sales from here.</p>
        </div>
        <div>
          <Button variant="primary">Create Pool</Button>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map(s => <StatCard key={s.title} title={s.title} value={s.value} />)}
      </div>

      <div className="grid-2">
        <div>
          <Card>
            <h3>Quick Actions</h3>
            <div className="quick-actions">
              {quickActions.map(a => (
                <div key={a.key} className="action-card">
                  <div className="action-icon">{a.icon}</div>
                  <div className="action-body">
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
            <h3>Produce Pool Overview</h3>
            <table className="produce-table">
              <thead>
                <tr>
                  <th>Crop</th>
                  <th>Quantity</th>
                  <th>Farmers</th>
                  <th>Avg. Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {producePool.map((p, i) => (
                  <tr key={i}>
                    <td>{p.crop}</td>
                    <td>{p.qty}</td>
                    <td>{p.farmers}</td>
                    <td>{p.avgPrice}</td>
                    <td><span className={"badge " + (p.status === 'Ready' ? 'ready' : 'watch')}>{p.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card>
            <h3>Active Lots</h3>
            <table className="lots-table">
              <thead>
                <tr><th>Lot ID</th><th>Crop</th><th>Qty</th><th>Quality</th><th>Expected</th><th>Status</th></tr>
              </thead>
              <tbody>
                {activeLots.map(l => (
                  <tr key={l.id}>
                    <td>{l.id}</td>
                    <td>{l.crop}</td>
                    <td>{l.qty}</td>
                    <td>{l.quality}</td>
                    <td>{l.expected}</td>
                    <td><span className={"badge " + (l.status === 'Open' ? 'ready' : 'watch')}>{l.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        <div>
          <Card>
            <h3>Buyer Offers</h3>
            <table className="offers-table">
              <thead>
                <tr><th>Buyer</th><th>Crop</th><th>Qty</th><th>Price</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {buyerOffers.map((o,i) => (
                  <tr key={i}>
                    <td>{o.buyer}</td>
                    <td>{o.crop}</td>
                    <td>{o.qty}</td>
                    <td>{o.price}</td>
                    <td>{o.status}</td>
                    <td>
                      <div style={{display:'flex',gap:8}}>
                        <button className="btn btn-primary" onClick={(e)=>e.stopPropagation()}>Accept</button>
                        <button className="btn btn-ghost" onClick={(e)=>e.stopPropagation()}>Decline</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card>
            <h3>Recent Activity</h3>
            <ul className="muted-list">
              {recentActivity.map((r,i)=>(<li key={i}>{r}</li>))}
            </ul>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
