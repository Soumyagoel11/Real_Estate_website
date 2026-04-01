import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaSearch, FaTimes, FaInfoCircle } from 'react-icons/fa'
import SatelliteMap from '../components/SatelliteMap'
import { mapService } from '../services/mapService'
import { formatPrice, formatArea } from '../utils/helpers'
import './MapExplorer.css'

function MapExplorer() {
  const [parcels, setParcels] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedParcel, setSelectedParcel] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [center, setCenter] = useState([78.9629, 20.5937])
  const [zoom, setZoom] = useState(10)

  useEffect(() => {
    loadParcels()
  }, [])

  const loadParcels = async () => {
    try {
      const data = await mapService.getParcels()
      setParcels(data)
    } catch (error) {
      console.error('Error loading parcels:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleParcelClick = (parcel) => {
    setSelectedParcel(parcel)
    if (parcel?.coordinates?.[0]) {
      // parcel.coordinates is [lng, lat] from Mapbox/DB. Leaflet expects [lat, lng]
      setCenter([parcel.coordinates[0][1], parcel.coordinates[0][0]])
      setZoom(16)
    } else if (parcel?.lat != null && parcel?.lng != null) {
      setCenter([parcel.lat, parcel.lng])
      setZoom(16)
    }
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery
        )}&countrycodes=in&limit=1`
      );

      const data = await response.json();

      if (data && data.length > 0) {
        const { lat, lon } = data[0];

        // Leaflet uses [lat, lng]
        setCenter([parseFloat(lat), parseFloat(lon)]);
        setZoom(14);
      } else {
        window.alert("No results found. Try a different location.");
      }
    } catch (error) {
      console.error("Search error:", error);
      window.alert("Location search failed. Check your network.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectParcel = async (parcelId) => {
    try {
      await mapService.selectParcel(parcelId)
      alert('Parcel selected successfully!')
    } catch (error) {
      alert('Failed to select parcel')
    }
  }

  return (
    <div className="map-explorer-page">
      <div className="map-sidebar">
        <div className="sidebar-header">
          <h2>Satellite Land Explorer</h2>
          <p>Green markers show listings with coordinates from your database.</p>
        </div>

        <div className="search-section">
          <div className="search-input-group">
            <input
              type="text"
              placeholder="Search location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={handleSearch}>
              <FaSearch />
            </button>
          </div>
        </div>

        <div className="legend">
          <h4>Legend</h4>
          <div className="legend-item">
            <span className="legend-color available"></span>
            <span>Available</span>
          </div>
          <div className="legend-item">
            <span className="legend-color sold"></span>
            <span>Sold</span>
          </div>
          <div className="legend-item">
            <span className="legend-color reserved"></span>
            <span>Reserved</span>
          </div>
        </div>

        <div className="parcels-list">
          <h4>Available Parcels ({parcels.filter(p => p.availability === 'available').length})</h4>
          {parcels.filter(p => p.availability === 'available').map(parcel => (
            <div
              key={parcel._id}
              className={`parcel-item ${selectedParcel?._id === parcel._id ? 'selected' : ''}`}
              onClick={() => handleParcelClick(parcel)}
            >
              <div className="parcel-info">
                <span className="parcel-area">{formatArea(parcel.area)}</span>
                <span className="parcel-price">{formatPrice(parcel.price)}</span>
              </div>
              <span className="parcel-status available">
                {parcel.availability}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="map-container">
        {loading ? (
          <div className="map-loading">
            <div className="spinner"></div>
            <span>Loading map...</span>
          </div>
        ) : (
          <SatelliteMap
            center={center}
            zoom={zoom}
            parcels={parcels}
            onParcelClick={handleParcelClick}
            selectedParcel={selectedParcel}
          />
        )}

        {selectedParcel && (
          <div className="parcel-details">
            <button
              className="close-details"
              onClick={() => setSelectedParcel(null)}
            >
              <FaTimes />
            </button>
            <h3>Parcel Details</h3>
            <div className="detail-row">
              <span>Area:</span>
              <span>{formatArea(selectedParcel.area)}</span>
            </div>
            <div className="detail-row">
              <span>Price:</span>
              <span>{formatPrice(selectedParcel.price)}</span>
            </div>
            <div className="detail-row">
              <span>Status:</span>
              <span className={`status ${selectedParcel.availability}`}>
                {selectedParcel.availability}
              </span>
            </div>
            <div className="detail-row">
              <span>Owner:</span>
              <span>{selectedParcel.owner?.name || 'Not specified'}</span>
            </div>

            {selectedParcel.availability === 'available' && (
              <button
                className="btn btn-primary btn-full"
                onClick={() => handleSelectParcel(selectedParcel._id)}
              >
                Select This Parcel
              </button>
            )}

            <Link
              to={`/property/${selectedParcel._id}`}
              className="btn btn-outline btn-full"
            >
              View Details
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default MapExplorer
