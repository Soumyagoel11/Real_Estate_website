import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaTrash } from 'react-icons/fa'
import PropertyCard from '../components/PropertyCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { useProperty } from '../context/PropertyContext'
import { propertyService } from '../services/propertyService'
import './Wishlist.css'

function Wishlist() {
  const { wishlist, fetchWishlist, removeFromWishlist } = useProperty()
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadWishlist()
  }, [])

  const loadWishlist = async () => {
    try {
      const data = await propertyService.getWishlist()
      setProperties(data)
    } catch (error) {
      console.error('Error loading wishlist:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = async (propertyId) => {
    await removeFromWishlist(propertyId)
    setProperties(prev => prev.filter(p => p._id !== propertyId))
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="page-header">
          <h1>My Wishlist</h1>
          <p>{properties.length} saved properties</p>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading wishlist..." />
        ) : properties.length > 0 ? (
          <div className="wishlist-grid">
            {properties.map(property => (
              <div key={property._id} className="wishlist-item">
                <PropertyCard property={property} />
                <button 
                  className="remove-wishlist"
                  onClick={() => handleRemove(property._id)}
                  title="Remove from wishlist"
                >
                  <FaTrash /> Remove
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <FaHeart className="empty-icon" />
            <h3>No saved properties</h3>
            <p>Start browsing and save properties you like</p>
            <Link to="/properties" className="btn btn-primary">
              Browse Properties
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Wishlist
