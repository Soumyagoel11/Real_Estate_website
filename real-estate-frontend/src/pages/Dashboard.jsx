import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaPlus, FaEdit, FaTrash, FaEye, FaHome } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import { propertyService } from '../services/propertyService'
import LoadingSpinner from '../components/LoadingSpinner'
import { formatPrice, formatDate, getImageUrl, getPropertyTypeLabel } from '../utils/helpers'
import './Dashboard.css'

function Dashboard() {
  const { user } = useAuth()
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  useEffect(() => {
    loadMyProperties()
  }, [])

  const loadMyProperties = async () => {
    try {
      const data = await propertyService.getMyProperties()
      setProperties(data)
    } catch (error) {
      console.error('Error loading properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await propertyService.deleteProperty(id)
      setProperties(prev => prev.filter(p => p._id !== id))
      setDeleteConfirm(null)
    } catch (error) {
      alert('Failed to delete property')
    }
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back, {user?.name}</p>
          </div>
          <Link to="/add-property" className="btn btn-primary">
            <FaPlus /> Add Property
          </Link>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">
              <FaHome />
            </div>
            <div className="stat-info">
              <span className="stat-value">{properties.length}</span>
              <span className="stat-label">Total Properties</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon success">
              <FaEye />
            </div>
            <div className="stat-info">
              <span className="stat-value">{properties.filter(p => p.status === 'available').length}</span>
              <span className="stat-label">Active Listings</span>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="content-header">
            <h2>My Properties</h2>
          </div>

          {loading ? (
            <LoadingSpinner text="Loading your properties..." />
          ) : properties.length > 0 ? (
            <div className="properties-table">
              <table>
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Posted</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map(property => (
                    <tr key={property._id}>
                      <td>
                        <div className="property-cell">
                          <img 
                            src={getImageUrl(property.images?.[0] || property.image)} 
                            alt={property.title}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            onError={(e) => {
                              e.target.src = '/placeholder-property.jpg'
                            }}
                          />
                          <div>
                            <Link to={`/property/${property._id}`} className="property-title">
                              {property.title}
                            </Link>
                            <span className="property-location">
                              {property.location}, {property.city}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>{getPropertyTypeLabel(property.type)}</td>
                      <td className="price">{formatPrice(property.price)}</td>
                      <td>
                        <span className={`status-badge ${property.status}`}>
                          {property.status?.replace('_', ' ')}
                        </span>
                      </td>
                      <td>{formatDate(property.createdAt)}</td>
                      <td>
                        <div className="action-buttons">
                          <Link 
                            to={`/property/${property._id}`} 
                            className="action-btn view"
                            title="View"
                          >
                            <FaEye />
                          </Link>
                          <Link 
                            to={`/edit-property/${property._id}`} 
                            className="action-btn edit"
                            title="Edit"
                          >
                            <FaEdit />
                          </Link>
                          {deleteConfirm === property._id ? (
                            <div className="delete-confirm">
                              <button 
                                onClick={() => handleDelete(property._id)}
                                className="confirm-yes"
                              >
                                Yes
                              </button>
                              <button 
                                onClick={() => setDeleteConfirm(null)}
                                className="confirm-no"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button 
                              onClick={() => setDeleteConfirm(property._id)}
                              className="action-btn delete"
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <FaHome className="empty-icon" />
              <h3>No properties yet</h3>
              <p>Start by adding your first property</p>
              <Link to="/add-property" className="btn btn-primary">
                <FaPlus /> Add Property
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
