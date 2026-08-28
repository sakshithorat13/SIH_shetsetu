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
// TEMPORARY TEST FARMER ID
// =====================================================

// Replace this with the UUID of your test farmer
// from Supabase -> users table

const TEST_FARMER_ID =
  'YOUR_TEST_FARMER_UUID'


// =====================================================
// DASHBOARD DATA
// =====================================================

const stats = [
  { title: 'Total Produce', value: '12.4 tons' },
  { title: 'Active Listings', value: '24' },
  { title: 'Best Current Price', value: '₹ 28 / kg' },
  { title: 'Active Orders', value: '6' },
]


const quickActions = [
  {
    key: 'add',
    title: 'Add Produce',
    desc: 'List new produce quickly',
    icon: '➕'
  },

  {
    key: 'mandi',
    title: 'View Mandi Prices',
    desc: 'Check local mandi rates',
    icon: '📈'
  },

  {
    key: 'find',
    title: 'Find Buyers',
    desc: 'Search institutional buyers',
    icon: '🔎'
  },

  {
    key: 'sellstore',
    title: 'Sell vs Store',
    desc: 'Compare selling vs storing',
    icon: '⚖️'
  },
]


const recent = [
  {
    time: '2h ago',
    text: 'Posted new lot: 200kg - Tomato'
  },

  {
    time: '1d ago',
    text: 'Order placed: 50kg - Potato'
  },

  {
    time: '2d ago',
    text: 'Price alert: Tomato up 5%'
  },

  {
    time: '3d ago',
    text: 'New buyer inquiry: 1 ton - Onion'
  },
]


const market = [
  {
    name: 'Tomato',
    price: '₹ 28 / kg',
    change: '+5%'
  },

  {
    name: 'Potato',
    price: '₹ 12 / kg',
    change: '-1.2%'
  },

  {
    name: 'Onion',
    price: '₹ 22 / kg',
    change: '+2%'
  },
]


// =====================================================
// FARMER DASHBOARD
// =====================================================

export default function FarmerDashboard() {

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
          'Requesting farmer location...'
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
              TEST_FARMER_ID,

            role:
              'farmer'

          })


        console.log(
          'Location saved:',
          response
        )


        setLocationStatus(
          'saved'
        )

      }

      catch (error) {

        console.error(
          'Farmer location error:',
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
  // DASHBOARD UI
  // ===================================================

  return (

    <DashboardLayout
      title="Farmer Dashboard"
    >

      {/* =================================================
          WELCOME CARD
      ================================================= */}

      <div className="card welcome-card">

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16
          }}
        >

          <div>

            <h2>
              Welcome back, Farmer
            </h2>

            <p className="muted">
              Overview of your produce,
              listings and market trends.
            </p>

          </div>


          <div>

            <Button
              variant="primary"
              onClick={() =>
                navigate('/farmer/add-produce')
              }
            >
              Create Listing
            </Button>

          </div>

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
          MAIN GRID
      ================================================= */}

      <div className="grid-2">

        {/* =================================================
            LEFT SIDE
        ================================================= */}

        <div>

          {/* QUICK ACTIONS */}

          <Card>

            <h3>
              Quick Actions
            </h3>


            <div className="quick-actions">

              {quickActions.map(a => (

                <div
                  key={a.key}
                  className="action-card"
                >

                  <div className="action-icon">
                    {a.icon}
                  </div>


                  <div className="action-body">

                    <div className="action-title">
                      {a.title}
                    </div>

                    <div className="muted small">
                      {a.desc}
                    </div>

                  </div>


                  <div>

                    {a.key === 'add' ? (

                      <button
                        className="btn btn-primary"
                        onClick={() =>
                          navigate(
                            '/farmer/add-produce'
                          )
                        }
                      >
                        Add Produce
                      </button>

                    ) : (

                      <button
                        className="btn btn-ghost"
                        onClick={(e) =>
                          e.stopPropagation()
                        }
                      >
                        Open
                      </button>

                    )}

                  </div>

                </div>

              ))}

            </div>

          </Card>


          {/* RECENT ACTIVITY */}

          <Card>

            <h3>
              Recent Activity
            </h3>


            <table className="recent-table">

              <thead>

                <tr>
                  <th>When</th>
                  <th>Activity</th>
                </tr>

              </thead>


              <tbody>

                {recent.map((r, i) => (

                  <tr key={i}>

                    <td className="muted small">
                      {r.time}
                    </td>

                    <td>
                      {r.text}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </Card>

        </div>


        {/* =================================================
            RIGHT SIDE
        ================================================= */}

        <div>

          <Card>

            <h3>
              Market Overview
            </h3>


            <div className="market-list">

              {market.map(m => (

                <div
                  key={m.name}
                  className="market-row"
                >

                  <div>

                    <div className="market-name">
                      {m.name}
                    </div>

                    <div className="muted small">
                      {m.price}
                    </div>

                  </div>


                  <div
                    className={
                      "market-change " +
                      (
                        m.change.startsWith('+')
                          ? 'up'
                          : 'down'
                      )
                    }
                  >
                    {m.change}
                  </div>

                </div>

              ))}

            </div>

          </Card>

        </div>

      </div>

    </DashboardLayout>

  )

}