import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'
import FilterPanel from '../components/FilterPanel'
import LoadingSpinner from '../components/LoadingSpinner'
import { useProperty } from '../context/PropertyContext'
import './PropertyList.css'

function PropertyList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { properties, filters, fetchProperties, updateFilters } = useProperty()
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const urlFilters = {
      type: searchParams.get('type') || '',
      city: searchParams.get('city') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      bedrooms: searchParams.get('bedrooms') || '',
      bathrooms: searchParams.get('bathrooms') || '',
      q: searchParams.get('q') || ''
    }
    updateFilters(urlFilters)
    loadProperties(urlFilters)
  }, [searchParams])

  const loadProperties = async (filterParams) => {
    setLoading(true)
    try {
      await fetchProperties(filterParams)
    } catch (error) {
      console.error('Error loading properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (newFilters) => {
    const updatedFilters = { ...filters, ...newFilters }
    updateFilters(updatedFilters)
    
    const params = new URLSearchParams()
    Object.entries(updatedFilters).forEach(([key, value]) => {
      if (value) params.set(key, value)
    })
    setSearchParams(params)
  }

  const handleClearFilters = () => {
    updateFilters({})
    setSearchParams({})
  }

  return (
    <div className="property-list-page">
      <div className="container">
        <div className="page-header">
          <h1>Properties</h1>
          <button 
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        <div className="property-list-content">
          {showFilters && (
            <aside className="filters-sidebar">
              <FilterPanel 
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
              />
            </aside>
          )}

          <main className="properties-main">
            {loading ? (
              <LoadingSpinner text="Loading properties..." />
            ) : properties.length > 0 ? (
              <>
                <div className="results-info">
                  <span>{properties.length} properties found</span>
                </div>
                <div className="properties-grid">
                  {properties.map(property => (
                    <PropertyCard key={property._id} property={property} />
                  ))}
                </div>
              </>
            ) : (
              <div className="no-results">
                <h3>No properties found</h3>
                <p>Try adjusting your filters or search criteria</p>
                <button onClick={handleClearFilters} className="btn btn-primary">
                  Clear Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default PropertyList
