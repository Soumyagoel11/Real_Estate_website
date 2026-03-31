import { MapContainer, TileLayer, Marker, Polygon, Popup, useMap } from "react-leaflet";
import { useEffect, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./SatelliteMap.css";

// Fix default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function getColor(status) {
  switch (status) {
    case "available":
      return "#22c55e";
    case "sold":
      return "#ef4444";
    default:
      return "#f59e0b";
  }
}

function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center.length === 2) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  return null;
}

function SatelliteMap({
  center = [20.5937, 78.9629], // Leaflet uses [lat, lng]
  zoom = 10,
  parcels = [],
  onParcelClick,
}) {

  return (
    <div className="satellite-map">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
      >
        <ChangeView center={center} zoom={zoom} />
        {/* Free Tile Layer (OpenStreetMap) */}
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Optional Satellite Layer (ESRI) */}
        {/* Uncomment if you want satellite view */}
        {/*
        <TileLayer
          attribution="Tiles &copy; Esri"
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />
        */}

        {/* Render Parcels */}
        {parcels.map((parcel) => {
          const color = getColor(parcel.availability);

          // POINT (Marker)
          if (parcel.lat != null && parcel.lng != null) {
            return (
              <Marker
                key={parcel._id}
                position={[Number(parcel.lat), Number(parcel.lng)]}
                eventHandlers={{
                  click: () => onParcelClick?.(parcel),
                }}
              >
                <Popup>
                  <b>Area:</b> {parcel.area} <br />
                  <b>Price:</b> ₹{parcel.price} <br />
                  <b>Status:</b> {parcel.availability}
                </Popup>
              </Marker>
            );
          }

          // POLYGON
          if (
            Array.isArray(parcel.coordinates) &&
            parcel.coordinates.length >= 3
          ) {
            // Convert [lng, lat] → [lat, lng]
            const positions = parcel.coordinates.map(([lng, lat]) => [
              lat,
              lng,
            ]);

            return (
              <Polygon
                key={parcel._id}
                positions={positions}
                pathOptions={{
                  color: color,
                  fillColor: color,
                  fillOpacity: 0.35,
                  weight: 2,
                }}
                eventHandlers={{
                  click: () => onParcelClick?.(parcel),
                }}
              >
                <Popup>
                  <b>Area:</b> {parcel.area} <br />
                  <b>Price:</b> ₹{parcel.price} <br />
                  <b>Status:</b> {parcel.availability}
                </Popup>
              </Polygon>
            );
          }

          return null;
        })}
      </MapContainer>
    </div>
  );
}

export default SatelliteMap;