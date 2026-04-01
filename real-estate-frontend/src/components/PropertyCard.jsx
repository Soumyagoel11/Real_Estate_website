import { Link } from 'react-router-dom'
import { FaHeart, FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaCheckCircle, FaBalanceScale } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import { useProperty } from '../context/PropertyContext'
import { useCompare } from '../context/CompareContext'
import { formatPrice, formatArea, getImageUrl, getPropertyTypeLabel, getStatusColor } from '../utils/helpers'
import './PropertyCard.css'

function PropertyCard({ property, onWishlistToggle }) {
  const { user } = useAuth()
  const { wishlist, addToWishlist, removeFromWishlist } = useProperty()
  const { isSelectedForCompare, addToCompare, removeFromCompare } = useCompare()
  
  const isWishlisted = wishlist.includes(property._id)
  const isCompared = isSelectedForCompare(property._id)

  const handleWishlistClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!user) {
      window.location.href = '/login'
      return
    }

    if (isWishlisted) {
      removeFromWishlist(property._id)
    } else {
      addToWishlist(property._id)
    }
  }

  const handleCompareClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (isCompared) {
      removeFromCompare(property._id)
    } else {
      addToCompare(property)
    }
  }

  const mainImage = property.images?.[0] || property.image

  return (
    <Link to={`/property/${property._id}`} className="property-card">
      <div className="property-image">
        <img 
          src={getImageUrl(mainImage)} 
          alt={property.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={(e) => {
            e.target.src = '/placeholder-property.jpg'
          }}
        />
        <div className="property-badges">
          {property.verified && (
            <span className="badge badge-verified">
              <FaCheckCircle /> RERA Verified
            </span>
          )}
          <span 
            className="badge badge-status"
            style={{ backgroundColor: getStatusColor(property.status) }}
          >
            {property.status?.replace('_', ' ')}
          </span>
        </div>
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={handleWishlistClick}
        >
          <FaHeart />
        </button>
        <div className="property-type-badge">
          {getPropertyTypeLabel(property.type)}
        </div>
        <button 
          className={`compare-btn ${isCompared ? 'active' : ''}`}
          onClick={handleCompareClick}
          title="Compare Property"
        >
          <FaBalanceScale />
        </button>
      </div>

      <div className="property-content">
        <div className="property-price">
          {formatPrice(property.price)}
          {property.priceType === 'rent' && <span>/month</span>}
        </div>
        
        <h3 className="property-title">{property.title}</h3>
        
        <div className="property-location">
          <FaMapMarkerAlt />
          <span>{property.location}, {property.city}</span>
        </div>

        <div className="property-features">
          {property.bedrooms > 0 && (
            <div className="feature">
              <FaBed />
              <span>{property.bedrooms} Beds</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="feature">
              <FaBath />
              <span>{property.bathrooms} Baths</span>
            </div>
          )}
          <div className="feature">
            <FaRulerCombined />
            <span>{formatArea(property.area)}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default PropertyCard
