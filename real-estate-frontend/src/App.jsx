import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import PropertyList from './pages/PropertyList'
import PropertyDetails from './pages/PropertyDetails'
import AddProperty from './pages/AddProperty'
import EditProperty from './pages/EditProperty'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import Wishlist from './pages/Wishlist'
import MapExplorer from './pages/MapExplorer'
import PrivateRoute from './components/PrivateRoute'
import Chatbot from './components/Chatbot'
import CompareActionBar from './components/CompareActionBar'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<PropertyList />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/map-explorer" element={<MapExplorer />} />
          <Route 
            path="/add-property" 
            element={
              <PrivateRoute>
                <AddProperty />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/edit-property/:id" 
            element={
              <PrivateRoute>
                <EditProperty />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/wishlist" 
            element={
              <PrivateRoute>
                <Wishlist />
              </PrivateRoute>
            } 
          />
        </Routes>
      </main>
      <Footer />
      <CompareActionBar />
      <Chatbot />
    </div>
  )
}

export default App
