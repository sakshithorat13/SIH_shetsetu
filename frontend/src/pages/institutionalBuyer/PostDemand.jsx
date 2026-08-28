import { useState } from 'react'
import DashboardLayout from '../../layouts/DashboardLayout'
import Card from '../../components/Card'

export default function PostDemand() {
  const [crop, setCrop] = useState('')
  const [quantity, setQuantity] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!crop.trim() || !quantity || Number(quantity) <= 0) {
      setMessage('Please enter a crop and a valid quantity.')
      return
    }

    setMessage('Requirement posted successfully.')
  }

  return (
    <DashboardLayout title="Post Requirement">
      <Card>
        <h2>Post Your Requirement</h2>
        <p className="muted">Tell farmers what produce you need.</p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginTop: '20px' }}>
          <label>Crop</label>
          <input
            type="text"
            placeholder="e.g. Tomato"
            value={crop}
            onChange={(event) => setCrop(event.target.value)}
            style={{ display: 'block', width: '100%', padding: '12px', marginTop: '8px' }}
          />
          </div>

          <div style={{ marginTop: '20px' }}>
          <label>Quantity Required (kg)</label>
          <input
            type="number"
            placeholder="e.g. 1000"
            min="1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            style={{ display: 'block', width: '100%', padding: '12px', marginTop: '8px' }}
          />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Post Requirement
          </button>
        </form>

        {message && <p className="muted">{message}</p>}
      </Card>
    </DashboardLayout>
  )
}