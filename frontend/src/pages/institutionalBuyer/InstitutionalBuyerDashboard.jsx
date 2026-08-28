import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import DashboardLayout from '../../layouts/DashboardLayout'
import StatCard from '../../components/StatCard'
import Card from '../../components/Card'
import Button from '../../components/Button'

import {
  detectAndSaveLocation
} from '../../services/locationService'


// =====================================================
// TEMPORARY TEST BUYER ID
// =====================================================

// Replace this with the UUID of your test
// institutional buyer from Supabase -> users table

const TEST_BUYER_ID =
  'YOUR_TEST_BUYER_UUID'


// =====================================================
// DASHBOARD DATA
// =====================================================

const stats = [
  { title: 'Active Requirements', value: '8' },
  { title: 'Matched Lots', value: '15' },
  { title: 'Pending Offers', value: '3' },
  { title: 'Active Orders', value: '5' },
]


const quickActions = [
  {
    key: 'post',
    title: 'Post New Requirement',
    icon: '➕'
  },

  {
    key: 'find',
    title: 'Find Produce',
    icon: '🔎'
  },

  {
    key: 'matches',
    title: 'View Matches',
    icon: '🔗'
  },

  {
    key: 'offers',
    title: 'Manage Offers',
    icon: '📩'
  },

  {
    key: 'track',
    title: 'Track Orders',
    icon: '🚚'
  },
]


const requirements = [
  {
    id: 'R-9001',
    crop: 'Wheat',
    qty: '5 tons',
    quality: 'A',
    target: '₹ 22 / kg',
    location: 'Delhi',
    status: 'Open'
  },

  {
    id: 'R-9002',
    crop: 'Rice',
    qty: '2 tons',
    quality: 'A',
    target: '₹ 34 / kg',
    location: 'Mumbai',
    status: 'Open'
  },

  {
    id: 'R-9003',
    crop: 'Maize',
    qty: '10 tons',
    quality: 'B',
    target: '₹ 15 / kg',
    location: 'Bengaluru',
    status: 'Pending'
  },
]


const matches = [
  {
    crop: 'Wheat',
    supplier: 'GreenFPO',
    qty: '6 tons',
    quality: 'A',
    price: '₹ 21.5 / kg',
    distance: '120 km',
    score: 92
  },

  {
    crop: 'Rice',
    supplier: 'Farmer Collective',
    qty: '3 tons',
    quality: 'A',
    price: '₹ 33 / kg',
    distance: '250 km',
    score: 87
  },

  {
    crop: 'Maize',
    supplier: 'AgroGroup',
    qty: '12 tons',
    quality: 'B',
    price: '₹ 15 / kg',
    distance: '80 km',
    score: 78
  },
]


const pendingOffers = [
  {
    id: 'O-3001',
    supplier: 'GreenFPO',
    crop: 'Wheat',
    qty: '1,000 kg',
    price: '₹ 21 / kg',
    status: 'Pending'
  },

  {
    id: 'O-3002',
    supplier: 'AgroGroup',
    crop: 'Maize',
    qty: '2,000 kg',
    price: '₹ 14.5 / kg',
    status: 'Offered'
  },
]


const activeOrders = [
  {
    id: 'ORD-5001',
    crop: 'Wheat',
    qty: '2 tons',
    supplier: 'GreenFPO',
    delivery: '2026-09-05',
    status: 'In Transit'
  },

  {
    id: 'ORD-5002',
    crop: 'Rice',
    qty: '500 kg',
    supplier: 'Farmer Collective',
    delivery: '2026-09-02',
    status: 'Scheduled'
  },
]


const recentActivity = [
  'Requirement posted: R-9001 (Wheat)',
  'New match found for R-9001',
  'Offer received: O-3001',
  'Offer accepted: O-2999',
  'Order created: ORD-5001',
]


// =====================================================
// INSTITUTIONAL BUYER DASHBOARD
// =====================================================

export default function InstitutionalBuyerDashboard() {

  const navigate = useNavigate()


  // ===================================================
  // LOCATION STATE
  // ===================================================

  const [locationStatus, setLocationStatus] =
    useState('detecting')

  const [locationError, setLocationError] =
    useState('')


  // ===================================================
  // AUTOMATIC LOCATION DETECTION
  // ===================================================

  useEffect(() => {

    const updateLocation = async () => {

      try {

        console.log(
          'Requesting institutional buyer location...'
        )


        setLocationStatus(
          'detecting'
        )

        setLocationError('')


        // ---------------------------------------------
        // GET GPS + SAVE TO SUPABASE
        // ---------------------------------------------

        const response =
          await detectAndSaveLocation({

            userId:
              TEST_BUYER_ID,

            role:
              'institutional_buyer'

          })


        console.log(
          'Buyer location saved:',
          response
        )


        setLocationStatus(
          'saved'
        )

      }

      catch (error) {

        console.error(
          'Buyer location error:',
          error
        )


        setLocationStatus(
          'error'
        )


        setLocationError(
          error.message ||
          'Unable to detect your location.'
        )

      }

    }


    updateLocation()

  }, [])


  // ===================================================
  // UI
  // ===================================================

  return (

    <DashboardLayout
      title="Institutional Buyer Dashboard"
    >

      {/* =================================================
          WELCOME
      ================================================= */}

      <div className="card welcome-card">

        <div>

          <h2>
            Welcome back, Institutional Buyer
          </h2>

          <p className="muted">
            Manage procurement, source matched
            lots and track ongoing orders.
          </p>

        </div>


        <div>

          <Button
            variant="primary"
            onClick={() =>
              navigate(
                '/institutional-buyer/post-demand'
              )
            }
          >
            Post Requirement
          </Button>

        </div>

      </div>


      {/* =================================================
          LOCATION STATUS
      ================================================= */}

      <Card>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12
          }}
        >

          <div
            style={{
              fontSize: 24
            }}
          >
            📍
          </div>


          <div>

            {locationStatus === 'detecting' && (

              <>
                <strong>
                  Detecting your location...
                </strong>

                <div className="muted small">
                  Please allow location access
                  when your browser asks.
                </div>
              </>

            )}


            {locationStatus === 'saved' && (

              <>
                <strong>
                  Location detected
                </strong>

                <div className="muted small">
                  Your location has been
                  updated successfully.
                </div>
              </>

            )}


            {locationStatus === 'error' && (

              <>
                <strong>
                  Unable to detect location
                </strong>

                <div className="muted small">
                  {locationError}
                </div>
              </>

            )}

          </div>

        </div>

      </Card>


      {/* =================================================
          STATS
      ================================================= */}

      <div className="stats-grid">

        {stats.map(s => (

          <StatCard
            key={s.title}
            title={s.title}
            value={s.value}
          />

        ))}

      </div>


      {/* =================================================
          QUICK ACTIONS
      ================================================= */}

      <Card>

        <h3>
          Quick Actions
        </h3>


        <div className="quick-actions-row">

          {quickActions.map(a => (

            <div
              key={a.key}
              className="quick-action-pill"
            >

              <div className="pill-icon">
                {a.icon}
              </div>


              <div className="pill-body">

                <div className="action-title">
                  {a.title}
                </div>

              </div>


              <div>

                <button
                  className="btn btn-ghost"

                  onClick={() => {

                    if (
                      a.key === 'post'
                    ) {

                      navigate(
                        '/institutional-buyer/post-demand'
                      )

                    }

                  }}
                >
                  Open
                </button>

              </div>

            </div>

          ))}

        </div>

      </Card>


      {/* =================================================
          MAIN GRID
      ================================================= */}

      <div className="grid-2">


        {/* =================================================
            LEFT
        ================================================= */}

        <div>


          {/* ACTIVE REQUIREMENTS */}

          <Card>

            <h3>
              Active Requirements
            </h3>


            <table className="requirements-table">

              <thead>

                <tr>

                  <th>ID</th>
                  <th>Crop</th>
                  <th>Qty</th>
                  <th>Quality</th>
                  <th>Target</th>
                  <th>Location</th>
                  <th>Status</th>

                </tr>

              </thead>


              <tbody>

                {requirements.map(r => (

                  <tr key={r.id}>

                    <td>
                      {r.id}
                    </td>

                    <td>
                      {r.crop}
                    </td>

                    <td>
                      {r.qty}
                    </td>

                    <td>
                      {r.quality}
                    </td>

                    <td>
                      {r.target}
                    </td>

                    <td>
                      {r.location}
                    </td>

                    <td>

                      <span
                        className={
                          "badge " +
                          (
                            r.status === 'Open'
                              ? 'ready'
                              : 'watch'
                          )
                        }
                      >
                        {r.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </Card>


          {/* MATCHES */}

          <Card>

            <h3>
              Recommended Produce / Matches
            </h3>


            <div className="matches-list">

              {matches.map((m, i) => (

                <div
                  key={i}
                  className="match-card"
                >

                  <div>

                    <div className="match-crop">
                      {m.crop}
                    </div>

                    <div className="muted small">
                      {m.supplier}
                      {' · '}
                      {m.qty}
                      {' · '}
                      {m.quality}
                    </div>

                  </div>


                  <div className="match-meta">

                    <div className="muted small">
                      {m.price}
                    </div>

                    <div className="muted small">
                      {m.distance}
                    </div>

                    <div className="match-score">
                      {m.score}%
                    </div>

                    <div>

                      <button
                        className="btn btn-primary"
                        onClick={(e) =>
                          e.stopPropagation()
                        }
                      >
                        View Details
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </Card>

        </div>


        {/* =================================================
            RIGHT
        ================================================= */}

        <div>


          {/* PENDING OFFERS */}

          <Card>

            <h3>
              Pending Offers
            </h3>


            <table className="offers-table">

              <thead>

                <tr>

                  <th>Offer</th>
                  <th>Supplier</th>
                  <th>Crop</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Action</th>

                </tr>

              </thead>


              <tbody>

                {pendingOffers.map((o, i) => (

                  <tr key={i}>

                    <td>
                      {o.id}
                    </td>

                    <td>
                      {o.supplier}
                    </td>

                    <td>
                      {o.crop}
                    </td>

                    <td>
                      {o.qty}
                    </td>

                    <td>
                      {o.price}
                    </td>

                    <td>
                      {o.status}
                    </td>

                    <td>

                      <div
                        style={{
                          display: 'flex',
                          gap: 8
                        }}
                      >

                        <button
                          className="btn btn-primary"
                          onClick={(e) =>
                            e.stopPropagation()
                          }
                        >
                          Accept
                        </button>

                        <button
                          className="btn btn-ghost"
                          onClick={(e) =>
                            e.stopPropagation()
                          }
                        >
                          Decline
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </Card>


          {/* ACTIVE ORDERS */}

          <Card>

            <h3>
              Active Orders
            </h3>


            <table className="orders-table">

              <thead>

                <tr>

                  <th>Order</th>
                  <th>Crop</th>
                  <th>Qty</th>
                  <th>Supplier</th>
                  <th>Delivery</th>
                  <th>Status</th>

                </tr>

              </thead>


              <tbody>

                {activeOrders.map((o, i) => (

                  <tr key={i}>

                    <td>
                      {o.id}
                    </td>

                    <td>
                      {o.crop}
                    </td>

                    <td>
                      {o.qty}
                    </td>

                    <td>
                      {o.supplier}
                    </td>

                    <td>
                      {o.delivery}
                    </td>

                    <td>
                      {o.status}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </Card>


          {/* RECENT ACTIVITY */}

          <Card>

            <h3>
              Recent Activity
            </h3>


            <ul className="muted-list">

              {recentActivity.map(
                (r, i) => (

                  <li key={i}>
                    {r}
                  </li>

                )
              )}

            </ul>

          </Card>

        </div>

      </div>

    </DashboardLayout>

  )

}