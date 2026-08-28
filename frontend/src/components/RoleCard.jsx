import { useNavigate } from 'react-router-dom'

export default function RoleCard({ role, roleKey, description, path, icon }) {
  const navigate = useNavigate()

  function go() {
    navigate(path)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={go}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && go()}
      className={"role-card " + (roleKey || '')}
    >
      <div className="role-icon">{icon}</div>
      <h3>{role}</h3>
      <p className="muted">{description}</p>
      <div className="role-actions">
        <button type="button" className="btn btn-primary" onClick={(e)=>{e.stopPropagation(); go();}}>Continue</button>
      </div>
    </div>
  )
}
