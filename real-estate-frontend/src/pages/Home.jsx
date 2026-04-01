import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaSearch, FaMapMarkerAlt, FaShieldAlt, FaVrCardboard, FaHome, FaBuilding, FaCity, FaTree } from 'react-icons/fa'
import SearchBar from '../components/SearchBar'
import PropertyCard from '../components/PropertyCard'
import LoadingSpinner from '../components/LoadingSpinner'
import HeroDecoration from '../components/HeroDecoration'
import { propertyService } from '../services/propertyService'
import { PROPERTY_TYPES } from '../utils/constants'
import './Home.css'

function Home() {
  const [featuredProperties, setFeaturedProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadFeaturedProperties()
  }, [])

  const loadFeaturedProperties = async () => {
    try {
      const data = await propertyService.getFeaturedProperties()
      setFeaturedProperties(data.slice(0, 6))
    } catch (error) {
      console.error('Error loading properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const propertyTypeIcons = {
    apartment: FaBuilding,
    house: FaHome,
    villa: FaHome,
    plot: FaTree,
    commercial: FaBuilding,
    city: FaCity
  }

  return (
    <div className="home-page">
      <section className="hero-section">
        <HeroDecoration />
        <div className="hero-content">
          <p className="hero-eyebrow">Smart search · Verified listings · Panoramic tours</p>
          <h1>Find your next place with confidence</h1>
          <p className="hero-subtitle">
            Discover homes, plots, and commercial spaces across India—maps, filters, and saved
            favourites in one refined experience.
          </p>
          <SearchBar />
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <FaSearch className="feature-icon" />
              <h3>Easy Search</h3>
              <p>Find properties with advanced filters and smart search</p>
            </div>
            <div className="feature-card">
              <FaShieldAlt className="feature-icon" />
              <h3>RERA Verified</h3>
              <p>All properties verified for legal compliance</p>
            </div>
            <div className="feature-card">
              <FaMapMarkerAlt className="feature-icon" />
              <h3>Map Explorer</h3>
              <p>Explore land parcels with satellite view</p>
            </div>
            <div className="feature-card">
              <FaVrCardboard className="feature-icon" />
              <h3>360° Tours</h3>
              <p>Virtual property tours from anywhere</p>
            </div>
          </div>
        </div>
      </section>

      <section className="property-types-section">
        <div className="container">
          <h2>Browse by Property Type</h2>
          <div className="property-types-grid">
            {PROPERTY_TYPES.slice(0, 8).map((type) => {
              const Icon = propertyTypeIcons[type.value] || FaBuilding
              return (
                <Link 
                  to={`/properties?type=${type.value}`} 
                  key={type.value}
                  className="property-type-card"
                >
                  <Icon />
                  <span>{type.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Properties</h2>
            <Link to="/properties" className="view-all">View All →</Link>
          </div>
          
          {loading ? (
            <LoadingSpinner text="Loading properties..." />
          ) : featuredProperties.length > 0 ? (
            <div className="properties-grid">
              {featuredProperties.map(property => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No properties found. Be the first to list!</p>
              <Link to="/add-property" className="btn btn-primary">
                Add Property
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Want to Sell Your Property?</h2>
            <p>List your property on EstateHub and reach thousands of potential buyers</p>
            <Link to="/add-property" className="btn btn-white">
              Post Your Property
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
