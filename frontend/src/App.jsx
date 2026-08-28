import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import RoleSelection from './pages/RoleSelection'
import FarmerDashboard from './pages/farmer/FarmerDashboard'
import AddProduce from './pages/farmer/AddProduce'
import FpoDashboard from './pages/fpo/FpoDashboard'
import InstitutionalBuyerDashboard from './pages/institutionalBuyer/InstitutionalBuyerDashboard'
import PostDemand from './pages/institutionalBuyer/PostDemand'
import ServiceProviderDashboard from './pages/serviceProvider/ServiceProviderDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/role-selection" element={<RoleSelection />} />
        <Route path="/farmer" element={<FarmerDashboard />} />
        <Route path="/farmer/add-produce" element={<AddProduce />} />
        <Route path="/fpo" element={<FpoDashboard />} />
        <Route path="/institutional-buyer" element={<InstitutionalBuyerDashboard />} />
        <Route path="/institutional-buyer/post-demand" element={<PostDemand />} />
        <Route path="/service-provider" element={<ServiceProviderDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  )
}

export default App
