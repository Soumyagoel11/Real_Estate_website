import api from './api'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

const MOCK_PROPERTIES = [
  {
    _id: '1',
    title: 'Luxury 3BHK Apartment in Cyber City',
    description: 'Beautiful 3 bedroom apartment with modern amenities, fully furnished, located in the heart of the city.',
    price: 8500000,
    priceType: 'sale',
    type: 'apartment',
    status: 'available',
    location: 'Sector 21',
    city: 'Gurgaon',
    state: 'Haryana',
    area: 1800,
    bedrooms: 3,
    bathrooms: 2,
    furnishing: 'furnished',
    verified: true,
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'],
    owner: { name: 'John Sharma', phone: '+91 9876543210' },
    createdAt: new Date().toISOString(),
    latitude: 28.4595,
    longitude: 77.0266,
  },
  {
    _id: '2',
    title: 'Spacious 4BHK Villa with Garden',
    description: 'Stunning villa with private garden, swimming pool, and modern interiors.',
    price: 25000000,
    priceType: 'sale',
    type: 'villa',
    status: 'available',
    location: 'Whitefield',
    city: 'Bangalore',
    state: 'Karnataka',
    area: 3500,
    bedrooms: 4,
    bathrooms: 4,
    furnishing: 'furnished',
    verified: true,
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'],
    owner: { name: 'Priya Patel', phone: '+91 9876543211' },
    createdAt: new Date().toISOString(),
    latitude: 12.9716,
    longitude: 77.5946,
  },
  {
    _id: '3',
    title: 'Modern 2BHK Flat in IT Park',
    description: 'Great location near IT companies, with gym, club house, and 24/7 security.',
    price: 4500000,
    priceType: 'sale',
    type: 'apartment',
    status: 'available',
    location: 'Hinjewadi',
    city: 'Pune',
    state: 'Maharashtra',
    area: 1100,
    bedrooms: 2,
    bathrooms: 2,
    furnishing: 'semi-furnished',
    verified: true,
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'],
    owner: { name: 'Rahul Mehta', phone: '+91 9876543212' },
    createdAt: new Date().toISOString(),
    latitude: 18.5204,
    longitude: 73.8567,
  },
  {
    _id: '4',
    title: 'Commercial Office Space in Business Park',
    description: 'Prime office space in downtown business district, fully fitted with modern amenities.',
    price: 15000000,
    priceType: 'sale',
    type: 'office',
    status: 'available',
    location: 'Connaught Place',
    city: 'Delhi',
    state: 'Delhi',
    area: 2500,
    bedrooms: 0,
    bathrooms: 2,
    furnishing: 'furnished',
    verified: true,
    images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=800'],
    owner: { name: 'Amit Kumar', phone: '+91 9876543213' },
    createdAt: new Date().toISOString(),
    latitude: 28.6139,
    longitude: 77.2090,
  },
  {
    _id: '5',
    title: 'Residential Plot in Gated Society',
    description: 'Clear title plot in premium gated community, ready to build.',
    price: 3500000,
    priceType: 'sale',
    type: 'plot',
    status: 'available',
    location: 'ECity',
    city: 'Hyderabad',
    state: 'Telangana',
    area: 2400,
    bedrooms: 0,
    bathrooms: 0,
    furnishing: 'unfurnished',
    verified: false,
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'],
    owner: { name: 'Suresh Reddy', phone: '+91 9876543214' },
    createdAt: new Date().toISOString(),
    latitude: 17.3850,
    longitude: 78.4867,
  },
  {
    _id: '6',
    title: 'Cozy 1BHK Studio Apartment',
    description: 'Perfect for young professionals, close to metro station and shopping mall.',
    price: 25000,
    priceType: 'rent',
    type: 'apartment',
    status: 'available',
    location: 'Andheri East',
    city: 'Mumbai',
    state: 'Maharashtra',
    area: 550,
    bedrooms: 1,
    bathrooms: 1,
    furnishing: 'furnished',
    verified: true,
    images: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800'],
    owner: { name: 'Mumbai Realty', phone: '+91 9876543215' },
    createdAt: new Date().toISOString(),
    latitude: 19.0760,
    longitude: 72.8777,
  },
]

function formDataToCreatePayload(fd) {
  const get = (k) => fd.get(k)
  const num = (k, d = 0) => {
    const v = fd.get(k)
    if (v === null || v === undefined || v === '') return d
    const n = parseFloat(v)
    return Number.isNaN(n) ? d : n
  }
  const int = (k, d = 0) => {
    const v = fd.get(k)
    if (v === null || v === undefined || v === '') return d
    const n = parseInt(v, 10)
    return Number.isNaN(n) ? d : n
  }
  const location = get('location') || ''
  const state = get('state') || ''
  const city = get('city') || ''
  const address = [location, state].filter(Boolean).join(', ') || city || '—'

  return {
    title: get('title') || 'Untitled',
    overview: get('description') || null,
    price: num('price', 0),
    property_type: get('type') || 'apartment',
    city: city || '—',
    address,
    bedrooms: int('bedrooms', 0),
    bathrooms: int('bathrooms', 0),
    area_sqft: num('area', 0),
  }
}

function formDataToUpdatePayload(fd) {
  const payload = {}
  const title = fd.get('title')
  if (title) payload.title = title
  const overview = fd.get('description')
  if (overview !== null && overview !== '') payload.overview = overview
  const price = fd.get('price')
  if (price !== null && price !== '') {
    const p = parseFloat(price)
    if (!Number.isNaN(p)) payload.price = p
  }
  const type = fd.get('type')
  if (type) payload.property_type = type
  const city = fd.get('city')
  if (city) payload.city = city
  const location = fd.get('location') || ''
  const state = fd.get('state') || ''
  if (location || state || city) {
    payload.address = [location, state].filter(Boolean).join(', ') || city
  }
  const bedrooms = fd.get('bedrooms')
  if (bedrooms !== null && bedrooms !== '') {
    const b = parseInt(bedrooms, 10)
    if (!Number.isNaN(b)) payload.bedrooms = b
  }
  const bathrooms = fd.get('bathrooms')
  if (bathrooms !== null && bathrooms !== '') {
    const b = parseInt(bathrooms, 10)
    if (!Number.isNaN(b)) payload.bathrooms = b
  }
  const area = fd.get('area')
  if (area !== null && area !== '') {
    const a = parseFloat(area)
    if (!Number.isNaN(a)) payload.area_sqft = a
  }
  return payload
}

function normalizeListItem(p) {
  if (!p || p._id) return p
  const id = p.id
  const cover = p.cover_image ? String(p.cover_image).trim() : ''
  const imgs = cover ? [cover] : []
  const firstLine = p.address ? String(p.address).split(',')[0]?.trim() : ''
  return {
    _id: String(id),
    id,
    title: p.title,
    price: p.price,
    priceType: 'sale',
    type: p.property_type,
    status: p.status ?? 'available',
    location: firstLine || p.city,
    city: p.city,
    state: '',
    area: p.area_sqft ?? 0,
    bedrooms: p.bedrooms ?? 0,
    bathrooms: p.bathrooms ?? 0,
    furnishing: 'unfurnished',
    verified: false,
    images: imgs,
    owner: { name: '', phone: '' },
    createdAt: new Date().toISOString(),
  }
}

function normalizeDetail(p) {
  if (!p || p._id) return p
  const images = (p.images || [])
    .map((i) => (typeof i === 'string' ? i.trim() : String(i.image_url || '').trim()))
    .filter(Boolean)
  const amenityNames = (p.amenities || [])
    .map((a) => (typeof a === 'string' ? a : a.amenity?.name))
    .filter(Boolean)
  const cover = p.cover_image ? String(p.cover_image).trim() : ''
  const imageList =
    images.length > 0 ? images : cover ? [cover] : []
  const firstLine = (p.address || '').split(',')[0]?.trim()
  return {
    _id: String(p.id),
    id: p.id,
    title: p.title,
    description: p.overview,
    overview: p.overview,
    price: p.price,
    priceType: 'sale',
    type: p.property_type,
    status: p.status ?? 'available',
    location: firstLine || p.city,
    city: p.city,
    state: '',
    latitude: p.latitude,
    longitude: p.longitude,
    area: p.area_sqft ?? 0,
    bedrooms: p.bedrooms ?? 0,
    bathrooms: p.bathrooms ?? 0,
    furnishing: 'unfurnished',
    verified: false,
    images: imageList,
    amenities: amenityNames,
    owner: { name: 'Listing agent', phone: '' },
    three_d_tour_url: p.three_d_tour_url,
    satellite_view_url: p.satellite_view_url,
    createdAt: new Date().toISOString(),
    panoramaImage: p.three_d_tour_url || 'https://pannellum.org/images/alma.jpg',
    floorPlan: 'https://images.unsplash.com/photo-1536895058696-a69b1c7ba34e?w=1200',
    priceHistory: [
      { year: '2019', price: p.price * 0.75 },
      { year: '2020', price: p.price * 0.82 },
      { year: '2021', price: p.price * 0.88 },
      { year: '2022', price: p.price * 0.94 },
      { year: '2023', price: p.price }
    ],
    lifestyleScores: {
      walkability: 85,
      transit: 78,
      schools: 92
    }
  }
}

function searchParamsFromFilters(filters = {}) {
  const params = { limit: 100, offset: 0 }
  if (filters.city) params.city = filters.city
  if (filters.minPrice) params.min_price = filters.minPrice
  if (filters.maxPrice) params.max_price = filters.maxPrice
  if (filters.bedrooms) params.bedrooms = filters.bedrooms
  if (filters.type) params.property_type = filters.type
  return params
}

export const propertyService = {
  async getProperties(filters = {}) {
    if (USE_MOCK) {
      let results = [...MOCK_PROPERTIES]
      if (filters.type) results = results.filter((p) => p.type === filters.type)
      if (filters.city) {
        results = results.filter((p) =>
          p.city.toLowerCase().includes(filters.city.toLowerCase())
        )
      }
      if (filters.minPrice) {
        results = results.filter((p) => p.price >= parseInt(filters.minPrice, 10))
      }
      if (filters.maxPrice) {
        results = results.filter((p) => p.price <= parseInt(filters.maxPrice, 10))
      }
      return results
    }
    const response = await api.get('/properties/search', {
      params: searchParamsFromFilters(filters),
    })
    return response.data.map(normalizeListItem)
  },

  async getPropertyById(id) {
    if (USE_MOCK) {
      const property = MOCK_PROPERTIES.find((p) => p._id === id)
      if (property) {
        // Universal high-res mock 360 panorama image
        property.panoramaImage = 'https://pannellum.org/images/alma.jpg'
        
        // Mock Floor plan blueprint
        property.floorPlan = 'https://images.unsplash.com/photo-1536895058696-a69b1c7ba34e?w=1200'
        
        // Mock price history based on current price
        property.priceHistory = [
          { year: '2019', price: property.price * 0.75 },
          { year: '2020', price: property.price * 0.82 },
          { year: '2021', price: property.price * 0.88 },
          { year: '2022', price: property.price * 0.94 },
          { year: '2023', price: property.price }
        ]
        
        // Mock lifestyle AI scores
        property.lifestyleScores = {
          walkability: 85,
          transit: 78,
          schools: 92
        }
      }
      return { property }
    }
    const response = await api.get(`/properties/${id}`)
    return { property: normalizeDetail(response.data) }
  },

  async addProperty(propertyData) {
    if (USE_MOCK) {
      const title =
        propertyData instanceof FormData ? propertyData.get('title') : propertyData?.title
      return { property: { _id: String(Date.now()), title: title || 'New property' } }
    }
    const payload =
      propertyData instanceof FormData
        ? formDataToCreatePayload(propertyData)
        : propertyData
    const response = await api.post('/properties/', payload)
    return { property: normalizeListItem(response.data) }
  },

  async updateProperty(id, propertyData) {
    if (USE_MOCK) {
      const title =
        propertyData instanceof FormData ? propertyData.get('title') : propertyData?.title
      return { property: { _id: String(id), title: title || 'Updated property' } }
    }
    const payload =
      propertyData instanceof FormData
        ? formDataToUpdatePayload(propertyData)
        : propertyData
    const response = await api.put(`/properties/${id}`, payload)
    return { property: normalizeListItem(response.data) }
  },

  async deleteProperty(id) {
    if (USE_MOCK) return { success: true }
    const response = await api.delete(`/properties/${id}`)
    return response.data
  },

  async getMyProperties() {
    if (USE_MOCK) return MOCK_PROPERTIES
    const response = await api.get('/properties/me/my-properties')
    return response.data.map(normalizeListItem)
  },

  async addToWishlist(propertyId) {
    if (USE_MOCK) return { success: true }
    const response = await api.post(`/properties/${propertyId}/save`)
    return response.data
  },

  async removeFromWishlist(propertyId) {
    if (USE_MOCK) return { success: true }
    const response = await api.delete(`/properties/${propertyId}/save`)
    return response.data
  },

  async getWishlist() {
    if (USE_MOCK) return MOCK_PROPERTIES.slice(0, 3)
    const response = await api.get('/properties/me/saved-properties')
    return response.data.map((saved) => normalizeListItem(saved.property))
  },

  async searchProperties(query) {
    if (USE_MOCK) {
      return MOCK_PROPERTIES.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.city.toLowerCase().includes(query.toLowerCase())
      )
    }
    const response = await api.get('/properties/search', { params: { limit: 100 } })
    const q = query.toLowerCase()
    return response.data
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) || p.city.toLowerCase().includes(q)
      )
      .map(normalizeListItem)
  },

  async getFeaturedProperties() {
    if (USE_MOCK) return MOCK_PROPERTIES.slice(0, 4)
    const response = await api.get('/properties/search', {
      params: { limit: 4, sort_by: 'newest' },
    })
    return response.data.map(normalizeListItem)
  },

  async getNearbyProperties(latitude, longitude, radius = 5) {
    if (USE_MOCK) return MOCK_PROPERTIES
    const response = await api.get('/properties/nearby', {
      params: { lat: latitude, lng: longitude, radius },
    })
    return response.data.map(normalizeListItem)
  },

  async sendContactMessage(propertyId, { message }) {
    if (USE_MOCK) return { success: true }
    const response = await api.post(`/chat/${propertyId}`, { message })
    return response.data
  },
}
