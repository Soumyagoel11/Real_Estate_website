import api from './api'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

const MOCK_PARCELS = [
  {
    _id: '1',
    area: 2500,
    price: 5000000,
    availability: 'available',
    coordinates: [
      [77.1025, 28.5665],
      [77.1035, 28.5665],
      [77.1035, 28.5675],
      [77.1025, 28.5675],
      [77.1025, 28.5665],
    ],
    owner: { name: 'ABC Developers' },
  },
  {
    _id: '2',
    area: 3200,
    price: 7500000,
    availability: 'available',
    coordinates: [
      [77.1045, 28.5685],
      [77.1055, 28.5685],
      [77.1055, 28.5695],
      [77.1045, 28.5695],
      [77.1045, 28.5685],
    ],
    owner: { name: 'XYZ Builders' },
  },
  {
    _id: '3',
    area: 1800,
    price: 3500000,
    availability: 'sold',
    coordinates: [
      [77.1065, 28.5705],
      [77.1075, 28.5705],
      [77.1075, 28.5715],
      [77.1065, 28.5715],
      [77.1065, 28.5705],
    ],
    owner: { name: 'PQR Realty' },
  },
  {
    _id: '4',
    area: 4000,
    price: 12000000,
    availability: 'available',
    coordinates: [
      [77.1085, 28.5725],
      [77.1095, 28.5725],
      [77.1095, 28.5735],
      [77.1085, 28.5735],
      [77.1085, 28.5725],
    ],
    owner: { name: 'LMN Properties' },
  },
]

function apiStatusToAvailability(status) {
  const s = (status || 'available').toLowerCase()
  if (s === 'sold') return 'sold'
  if (s === 'under_agreement' || s === 'under_offer') return 'reserved'
  return 'available'
}

function mapPropertyToParcel(p) {
  const lat = p.latitude
  const lng = p.longitude
  if (lat == null || lng == null || Number.isNaN(lat) || Number.isNaN(lng)) {
    return null
  }
  return {
    _id: String(p.id),
    area: p.area_sqft ?? 0,
    price: p.price,
    availability: apiStatusToAvailability(p.status),
    lat,
    lng,
    title: p.title,
    city: p.city,
    property_type: p.property_type,
    owner: { name: '' },
  }
}

export const mapService = {
  async getParcels(_bounds) {
    if (USE_MOCK) return MOCK_PARCELS
    const response = await api.get('/properties/search', {
      params: { limit: 100, offset: 0 },
    })
    return response.data.map(mapPropertyToParcel).filter(Boolean)
  },

  async getParcelById(id) {
    if (USE_MOCK) return MOCK_PARCELS.find((p) => p._id === id)
    const response = await api.get(`/properties/${id}`)
    const d = response.data
    const lat = d.latitude
    const lng = d.longitude
    if (lat == null || lng == null) return null
    return {
      _id: String(d.id),
      area: d.area_sqft ?? 0,
      price: d.price,
      availability: apiStatusToAvailability(d.status),
      lat,
      lng,
      title: d.title,
      city: d.city,
      property_type: d.property_type,
      owner: { name: '' },
    }
  },

  async getParcelByCoordinates(latitude, longitude) {
    if (USE_MOCK) return MOCK_PARCELS[0]
    const response = await api.get('/properties/nearby', {
      params: { lat: latitude, lng: longitude, radius: 25 },
    })
    const list = response.data || []
    const first = list[0]
    return first ? mapPropertyToParcel(first) : null
  },

  async selectParcel(parcelId) {
    if (USE_MOCK) return { success: true }
    const response = await api.post(`/map/parcels/${parcelId}/select`)
    return response.data
  },

  async releaseParcel(parcelId) {
    if (USE_MOCK) return { success: true }
    const response = await api.delete(`/map/parcels/${parcelId}/select`)
    return response.data
  },

  async getMapConfig() {
    if (USE_MOCK) return { center: [77.1025, 28.5665], zoom: 12 }
    const response = await api.get('/map/config')
    return response.data
  },
}
