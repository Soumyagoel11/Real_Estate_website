import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './MapViewer.css'

// Fix generic map marker icon issue with Webpack/Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function ChangeView({ center, zoom }) {
  const map = useMap()
  useEffect(() => {
    if (center && center.length === 2 && center[0] != null && center[1] != null) {
      map.setView(center, zoom)
    }
  }, [center, zoom, map])
  return null
}

function MapViewer({ 
  center = [20.5937, 78.9629], // Default India center [lat, lng]
  zoom = 4, 
  markers = [],
  onMarkerClick,
  onMapClick,
  interactive = true 
}) {
  return (
    <div className="map-viewer">
      <MapContainer 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={interactive}
        dragging={interactive}
        style={{ height: '100%', width: '100%' }}
      >
        <ChangeView center={center} zoom={zoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((marker, index) => {
          const pos = marker.coordinates || center;
          if (!pos || pos.length !== 2 || pos[0] == null || pos[1] == null) return null;
          return (
            <Marker 
              key={index} 
              position={pos}
              eventHandlers={{
                click: () => onMarkerClick && onMarkerClick(marker),
              }}
            >
              <Popup>
                <div className="marker-popup">
                  <h4>{marker.title}</h4>
                  <p>{marker.location}</p>
                  {marker.price && <p className="font-bold mt-1">{marker.price}</p>}
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>
    </div>
  )
}

export default MapViewer
