import { PROPERTY_TYPES, BEDROOM_OPTIONS, BATHROOM_OPTIONS, INDIAN_STATES } from '../utils/constants'
import './FilterPanel.css'

function FilterPanel({ filters, onFilterChange, onClearFilters }) {
  const handleChange = (key, value) => {
    onFilterChange({ [key]: value })
  }

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>Filters</h3>
        <button className="clear-filters" onClick={onClearFilters}>
          Clear All
        </button>
      </div>

      <div className="filter-section">
        <label>Property Type</label>
        <select
          value={filters.type || ''}
          onChange={(e) => handleChange('type', e.target.value)}
        >
          <option value="">All Types</option>
          {PROPERTY_TYPES.map(type => (
            <option key={type.value} value={type.value}>{type.label}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label>City</label>
        <input
          type="text"
          placeholder="Enter city"
          value={filters.city || ''}
          onChange={(e) => handleChange('city', e.target.value)}
        />
      </div>

      <div className="filter-section">
        <label>State</label>
        <select
          value={filters.state || ''}
          onChange={(e) => handleChange('state', e.target.value)}
        >
          <option value="">All States</option>
          {INDIAN_STATES.map(state => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label>Price Range</label>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={(e) => handleChange('minPrice', e.target.value)}
          />
          <span>to</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={(e) => handleChange('maxPrice', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-section">
        <label>Bedrooms</label>
        <select
          value={filters.bedrooms || ''}
          onChange={(e) => handleChange('bedrooms', e.target.value)}
        >
          <option value="">Any</option>
          {BEDROOM_OPTIONS.map(num => (
            <option key={num} value={num}>{num}+</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label>Bathrooms</label>
        <select
          value={filters.bathrooms || ''}
          onChange={(e) => handleChange('bathrooms', e.target.value)}
        >
          <option value="">Any</option>
          {BATHROOM_OPTIONS.map(num => (
            <option key={num} value={num}>{num}+</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label>Area (sq ft)</label>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            value={filters.minArea || ''}
            onChange={(e) => handleChange('minArea', e.target.value)}
          />
          <span>to</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxArea || ''}
            onChange={(e) => handleChange('maxArea', e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}

export default FilterPanel
