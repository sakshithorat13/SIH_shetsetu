import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="landing">
      <header className="landing-hero">
        <h1>SHESETU</h1>
        <p className="muted">AI-powered agricultural market linkage platform</p>
        <Link to="/role-selection" className="btn btn-primary large">Get Started</Link>
      </header>

      <section className="landing-features">
        <div className="feature card">
          <h3>Connect</h3>
          <p className="muted">Link farmers and buyers efficiently.</p>
        </div>
        <div className="feature card">
          <h3>Discover</h3>
          <p className="muted">Find produce, services and logistics.</p>
        </div>
        <div className="feature card">
          <h3>Manage</h3>
          <p className="muted">Simple dashboards for every role.</p>
        </div>
      </section>
    </div>
  )
}
