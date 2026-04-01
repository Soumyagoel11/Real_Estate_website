import { createContext, useContext, useState, useCallback } from 'react'
import { propertyService } from '../services/propertyService'

const PropertyContext = createContext(null)

export function PropertyProvider({ children }) {
  const [properties, setProperties] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [filters, setFilters] = useState({
    city: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: ''
  })

  const fetchProperties = useCallback(async (filterParams = {}) => {
    const data = await propertyService.getProperties({ ...filters, ...filterParams })
    setProperties(data)
    return data
  }, [filters])

  const addProperty = async (propertyData) => {
    const data = await propertyService.addProperty(propertyData)
    setProperties(prev => [data.property, ...prev])
    return data
  }

  const updateProperty = async (id, propertyData) => {
    const data = await propertyService.updateProperty(id, propertyData)
    setProperties(prev => prev.map(p => p._id === id ? data.property : p))
    return data
  }

  const deleteProperty = async (id) => {
    await propertyService.deleteProperty(id)
    setProperties(prev => prev.filter(p => p._id !== id))
  }

  const addToWishlist = async (propertyId) => {
    await propertyService.addToWishlist(propertyId)
    setWishlist(prev => [...prev, propertyId])
  }

  const removeFromWishlist = async (propertyId) => {
    await propertyService.removeFromWishlist(propertyId)
    setWishlist(prev => prev.filter(id => id !== propertyId))
  }

  const fetchWishlist = useCallback(async () => {
    const data = await propertyService.getWishlist()
    setWishlist(data.map((item) => String(item._id ?? item.id)))
    return data
  }, [])

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  return (
    <PropertyContext.Provider value={{
      properties,
      wishlist,
      filters,
      fetchProperties,
      addProperty,
      updateProperty,
      deleteProperty,
      addToWishlist,
      removeFromWishlist,
      fetchWishlist,
      updateFilters
    }}>
      {children}
    </PropertyContext.Provider>
  )
}

export function useProperty() {
  const context = useContext(PropertyContext)
  if (!context) {
    throw new Error('useProperty must be used within a PropertyProvider')
  }
  return context
}
