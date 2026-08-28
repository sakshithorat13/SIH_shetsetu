import DashboardLayout from '../../layouts/DashboardLayout'
import StatCard from '../../components/StatCard'
import Card from '../../components/Card'
import Button from '../../components/Button'

const stats = [
  { title: 'Active Services', value: '6' },
  { title: 'Available Capacity', value: '120 tons' },
  { title: 'Active Bookings', value: '9' },
  { title: 'Completed Bookings', value: '134' },
]

const quickActions = [
  { key: 'addService', title: 'Add Service', icon: '➕' },
  { key: 'updateAvail', title: 'Update Availability', icon: '🛠️' },
  { key: 'viewBookings', title: 'View Bookings', icon: '📋' },
  { key: 'manageCapacity', title: 'Manage Capacity', icon: '📦' },
  { key: 'viewEarnings', title: 'View Earnings', icon: '💰' },
]

const services = [
  { type: 'Transport', vehicle: 'Truck', capacity: '20 tons', location: 'Hyderabad', price: '₹ 3,500 / ton', availability: 'Available', status: 'Active' },
  { type: 'Cold Storage', vehicle: 'Cold Room', capacity: '50 tons', location: 'Pune', price: '₹ 800 / ton / month', availability: 'Limited', status: 'Active' },
  { type: 'Warehouse', vehicle: 'Open Warehouse', capacity: '100 tons', location: 'Ahmedabad', price: '₹ 400 / ton / month', availability: 'Available', status: 'Active' },
  { type: 'Local Delivery', vehicle: 'Van', capacity: '1 ton', location: 'Bengaluru', price: '₹ 1,200 / run', availability: 'Booked', status: 'Active' },
]

const activeBookings = [
  { id: 'B-2001', customer: 'FPO: GreenFPO', service: 'Transport', pickup: 'Hyderabad', dest: 'Bengaluru', date: '2026-09-02', status: 'Scheduled' },
  { id: 'B-2002', customer: 'Farmer: Ramesh', service: 'Local Delivery', pickup: 'Pune', dest: 'Market', date: '2026-08-30', status: 'In Transit' },
]

const upcoming = [
  { date: '2026-09-02', customer: 'GreenFPO', pickup: 'Hyderabad', dest: 'Bengaluru', service: 'Transport', status: 'Scheduled' },
  { date: '2026-09-04', customer: 'AgroCorp', pickup: 'Pune', dest: 'Mumbai', service: 'Cold Storage Pickup', status: 'Scheduled' },
]

const recentActivity = [
  'New booking received: B-2002',
  'Booking accepted: B-2001',
  'Service completed: B-1999',
  'Availability updated: Cold Storage (Pune)',
  'Payment received: INV-889'
]

export default function ServiceProviderDashboard(){
  return (
    <DashboardLayout title="Service Provider Dashboard">
      <div className="card welcome-card">
        <div>
          <h2>Welcome back, Service Provider</h2>
          <p className="muted">Manage your logistics services, availability and bookings.</p>
        </div>
        <div>
          <Button variant="primary">Add Service</Button>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map(s => <StatCard key={s.title} title={s.title} value={s.value} />)}
      </div>

      <Card>
        <h3>Quick Actions</h3>
        <div className="quick-actions-row">
          {quickActions.map(a => (
            <div key={a.key} className="quick-action-pill">
              <div className="pill-icon">{a.icon}</div>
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

      <div className="grid-2">
        <div>
          <Card>
            <h3>My Services</h3>
            <table className="services-table">
              <thead>
                <tr><th>Service</th><th>Vehicle/Warehouse</th><th>Capacity</th><th>Location</th><th>Price</th><th>Availability</th><th>Status</th></tr>
              </thead>
              <tbody>
                {services.map((s,i)=>(
                  <tr key={i}>
                    <td>{s.type}</td>
                    <td>{s.vehicle}</td>
                    <td>{s.capacity}</td>
                    <td>{s.location}</td>
                    <td>{s.price}</td>
                    <td>{s.availability}</td>
                    <td>{s.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card>
            <h3>Active Bookings</h3>
            <table className="bookings-table">
              <thead>
                <tr><th>Booking</th><th>Customer</th><th>Service</th><th>Pickup</th><th>Destination</th><th>Date</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {activeBookings.map((b,i)=>(
                  <tr key={i}>
                    <td>{b.id}</td>
                    <td>{b.customer}</td>
                    <td>{b.service}</td>
                    <td>{b.pickup}</td>
                    <td>{b.dest}</td>
                    <td>{b.date}</td>
                    <td>{b.status}</td>
                    <td>
                      <div style={{display:'flex',gap:8}}>
                        <button className="btn btn-primary" onClick={(e)=>e.stopPropagation()}>View</button>
                        <button className="btn btn-ghost" onClick={(e)=>e.stopPropagation()}>Contact</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        <div>
          <Card>
            <h3>Upcoming Bookings</h3>
            <table className="upcoming-table">
              <thead>
                <tr><th>Date</th><th>Customer</th><th>Pickup</th><th>Destination</th><th>Service</th><th>Status</th></tr>
              </thead>
              <tbody>
                {upcoming.map((u,i)=>(
                  <tr key={i}>
                    <td>{u.date}</td>
                    <td>{u.customer}</td>
                    <td>{u.pickup}</td>
                    <td>{u.dest}</td>
                    <td>{u.service}</td>
                    <td>{u.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card>
            <h3>Availability</h3>
            <div className="availability-card">
              <div className="availability-row"><div className="dot available"></div><div>Available</div><div className="muted">80 tons</div></div>
              <div className="availability-row"><div className="dot booked"></div><div>Booked</div><div className="muted">40 tons</div></div>
              <div className="availability-row"><div className="dot remaining"></div><div>Remaining</div><div className="muted">40 tons</div></div>
            </div>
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

