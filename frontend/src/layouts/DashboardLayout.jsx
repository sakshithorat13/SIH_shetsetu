import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

export default function DashboardLayout({ title, children }) {
  return (
    <div className="app-root">
      <Navbar />
      <div className="dashboard">
        <Sidebar />
        <main className="dashboard-main">
          {title && <h1>{title}</h1>}
          {children}
        </main>
      </div>
    </div>
  )
}
