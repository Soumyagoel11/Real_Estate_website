import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaHeart, FaShare, FaCheckCircle, FaPhone, FaEnvelope, FaCalendarAlt, FaUser } from 'react-icons/fa'
import ImageGallery from '../components/ImageGallery'
import PanoramaViewer from '../components/PanoramaViewer'
import MapViewer from '../components/MapViewer'
import LoadingSpinner from '../components/LoadingSpinner'
import { useAuth } from '../context/AuthContext'
import { useProperty } from '../context/PropertyContext'
import { propertyService } from '../services/propertyService'
import { formatPrice, formatArea, formatDate, getPropertyTypeLabel, getImageUrl } from '../utils/helpers'
import PriceHistoryChart from '../components/PriceHistoryChart'
import EMICalculator from '../components/EMICalculator'
import LifestyleScores from '../components/LifestyleScores'
import FloorPlanViewer from '../components/FloorPlanViewer'
import './PropertyDetails.css'

function PropertyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { wishlist, addToWishlist, removeFromWishlist } = useProperty()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showContactForm, setShowContactForm] = useState(false)
  const [message, setMessage] = useState('')
  const [activeTab, setActiveTab] = useState('photos')

  useEffect(() => {
    loadProperty()
  }, [id])

  const loadProperty = async () => {
    try {
      const data = await propertyService.getPropertyById(id)
      setProperty(data.property)
    } catch (error) {
      console.error('Error loading property:', error)
      navigate('/properties')
    } finally {
      setLoading(false)
    }
  }

  const handleWishlistToggle = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    if (wishlist.includes(property._id)) {
      await removeFromWishlist(property._id)
    } else {
      await addToWishlist(property._id)
    }
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    alert('Link copied to clipboard!')
  }

  const handleContact = async (e) => {
    e.preventDefault()
    try {
      await propertyService.sendContactMessage(property._id, { message })
      alert('Message sent successfully!')
      setShowContactForm(false)
      setMessage('')
    } catch (error) {
      alert('Failed to send message')
    }
  }

  if (loading) {
    return <LoadingSpinner text="Loading property details..." />
  }

  if (!property) {
    return null
  }

  const isWishlisted = wishlist.includes(property._id)

  return (
    <div className="property-details-page">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/properties">Properties</Link>
          <span>/</span>
          <span>{property.title}</span>
        </div>

        <div className="property-header">
          <div className="property-title-section">
            <h1>{property.title}</h1>
            <div className="property-location">
              <FaMapMarkerAlt />
              <span>{property.location}, {property.city}, {property.state}</span>
            </div>
          </div>
          <div className="property-actions">
            <button 
              className={`action-btn ${isWishlisted ? 'active' : ''}`}
              onClick={handleWishlistToggle}
            >
              <FaHeart /> {isWishlisted ? 'Saved' : 'Save'}
            </button>
            <button className="action-btn" onClick={handleShare}>
              <FaShare /> Share
            </button>
          </div>
        </div>

        <div className="property-tabs">
          <button 
            className={`tab ${activeTab === 'photos' ? 'active' : ''}`}
            onClick={() => setActiveTab('photos')}
          >
            Photos
          </button>
          <button 
            className={`tab ${activeTab === 'panorama' ? 'active' : ''}`}
            onClick={() => setActiveTab('panorama')}
          >
            360° View
          </button>
          <button 
            className={`tab ${activeTab === 'map' ? 'active' : ''}`}
            onClick={() => setActiveTab('map')}
          >
            Map
          </button>
          {property.floorPlan && (
            <button 
              className={`tab ${activeTab === 'floorplan' ? 'active' : ''}`}
              onClick={() => setActiveTab('floorplan')}
            >
              Floor Plan
            </button>
          )}
        </div>

        <div className="property-content">
          <div className="property-main">
            {activeTab === 'photos' && (
              <ImageGallery 
                images={property.images || []} 
                title={property.title}
              />
            )}
            {activeTab === 'panorama' && (
              <PanoramaViewer 
                panoramaUrl={property.panoramaImage}
                hotspots={property.panoramaHotspots || []}
              />
            )}
            {activeTab === 'map' && (property.coordinates || (property.latitude && property.longitude)) && (
              <MapViewer 
                // Leaflet uses [lat, lng]. If using property.coordinates which might be [lng, lat], let's swap.
                center={property.latitude && property.longitude ? [property.latitude, property.longitude] : [property.coordinates[1] || property.coordinates[0], property.coordinates[0]]}
                zoom={15}
                markers={[{
                  coordinates: property.latitude && property.longitude ? [property.latitude, property.longitude] : [property.coordinates[1] || property.coordinates[0], property.coordinates[0]],
                  title: property.title,
                  location: property.location,
                  price: formatPrice(property.price)
                }]}
              />
            )}
            {activeTab === 'floorplan' && (
              <FloorPlanViewer floorPlanUrl={property.floorPlan} />
            )}

            <div className="property-info">
              <div className="info-header">
                <div className="price-section">
                  <span className="price">{formatPrice(property.price)}</span>
                  {property.priceType === 'rent' && <span className="price-type">/month</span>}
                </div>
                {property.verified && (
                  <span className="verified-badge">
                    <FaCheckCircle /> RERA Verified
                  </span>
                )}
              </div>

              <div className="property-features">
                {property.bedrooms > 0 && (
                  <div className="feature">
                    <FaBed />
                    <span>{property.bedrooms} Bedrooms</span>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="feature">
                    <FaBath />
                    <span>{property.bathrooms} Bathrooms</span>
                  </div>
                )}
                <div className="feature">
                  <FaRulerCombined />
                  <span>{formatArea(property.area)}</span>
                </div>
                <div className="feature">
                  <FaCalendarAlt />
                  <span>Posted {formatDate(property.createdAt)}</span>
                </div>
              </div>

              <div className="property-description">
                <h3>Description</h3>
                <p>{property.description}</p>
              </div>

              {property.priceHistory && (
                <PriceHistoryChart data={property.priceHistory} />
              )}

              {property.reraDetails && (
                <div className="rera-info">
                  <h3>RERA Information</h3>
                  <div className="rera-details">
                    <p><strong>RERA ID:</strong> {property.reraDetails.reraId}</p>
                    <p><strong>Project Name:</strong> {property.reraDetails.projectName}</p>
                    <p><strong>Builder:</strong> {property.reraDetails.builderName}</p>
                    <p><strong>State:</strong> {property.reraDetails.state}</p>
                    <p><strong>Status:</strong> {property.reraDetails.registrationStatus}</p>
                  </div>
                </div>
              )}

              {property.lifestyleScores && (
                <LifestyleScores scores={property.lifestyleScores} />
              )}

              <div className="property-amenities">
                <h3>Amenities</h3>
                <div className="amenities-grid">
                  {property.amenities?.map((amenity, index) => (
                    <div key={index} className="amenity-item">
                      <FaCheckCircle />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <aside className="property-sidebar">
            <div className="owner-card">
              <h3>Contact Owner</h3>
              <div className="owner-info">
                <div className="owner-avatar">
                  <FaUser />
                </div>
                <div className="owner-details">
                  <p className="owner-name">{property.owner?.name || 'Owner'}</p>
                  <p className="owner-phone">{property.owner?.phone || 'Phone not available'}</p>
                </div>
              </div>

              {!showContactForm ? (
                <button 
                  className="btn btn-primary btn-full"
                  onClick={() => user ? setShowContactForm(true) : navigate('/login')}
                >
                  <FaEnvelope /> Send Message
                </button>
              ) : (
                <form onSubmit={handleContact} className="contact-form">
                  <textarea
                    placeholder="I'm interested in this property..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    required
                  />
                  <button type="submit" className="btn btn-primary btn-full">
                    Send Message
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-outline btn-full"
                    onClick={() => setShowContactForm(false)}
                  >
                    Cancel
                  </button>
                </form>
              )}
            </div>

            <div className="property-meta">
              <h3>Property Details</h3>
              <div className="meta-item">
                <span>Type</span>
                <span>{getPropertyTypeLabel(property.type)}</span>
              </div>
              <div className="meta-item">
                <span>Status</span>
                <span className="capitalize">{property.status?.replace('_', ' ')}</span>
              </div>
              <div className="meta-item">
                <span>Area</span>
                <span>{formatArea(property.area)}</span>
              </div>
              {property.furnishing && (
                <div className="meta-item">
                  <span>Furnishing</span>
                  <span className="capitalize">{property.furnishing}</span>
                </div>
              )}
            </div>
            
            <EMICalculator propertyPrice={property.price} />
            
          </aside>
        </div>
      </div>
    </div>
  )
}

export default PropertyDetails
