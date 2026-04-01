import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaSearch } from 'react-icons/fa'
import { PROPERTY_TYPES } from '../utils/constants'
import { debounce } from '../utils/helpers'
import './SearchBar.css'

function SearchBar({ onSearch, compact = false }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('')

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchQuery) params.set('q', searchQuery)
    if (location) params.set('city', location)
    if (propertyType) params.set('type', propertyType)
    
    navigate(`/properties?${params.toString()}`)
    if (onSearch) {
      onSearch({ q: searchQuery, city: location, type: propertyType })
    }
  }

  const debouncedSearch = debounce(handleSearch, 300)

  return (
    <div className={`search-bar ${compact ? 'compact' : ''}`}>
      <div className="search-input-group">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search by title, location..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            debouncedSearch()
          }}
          className="search-input"
        />
      </div>

      {!compact && (
        <>
          <div className="search-input-group">
            <input
              type="text"
              placeholder="City or Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="search-input-group">
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="search-select"
            >
              <option value="">All Types</option>
              {PROPERTY_TYPES.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      <button className="search-btn" onClick={handleSearch}>
        Search
      </button>
    </div>
  )
}

export default SearchBar
