export const PROPERTY_TYPES = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'house', label: 'House' },
  { value: 'villa', label: 'Villa' },
  { value: 'plot', label: 'Plot/Land' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'office', label: 'Office' },
  { value: 'shop', label: 'Shop' },
  { value: 'warehouse', label: 'Warehouse' }
]

export const BEDROOM_OPTIONS = [1, 2, 3, 4, 5, 6]

export const BATHROOM_OPTIONS = [1, 2, 3, 4, 5]

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi'
]

export const PROPERTY_STATUS = [
  { value: 'available', label: 'Available' },
  { value: 'sold', label: 'Sold' },
  { value: 'under_agreement', label: 'Under Agreement' }
]

export const RERA_STATES = [
  { code: 'UP', name: 'Uttar Pradesh RERA' },
  { code: 'MH', name: 'Maharashtra RERA' },
  { code: 'HR', name: 'Haryana RERA' },
  { code: 'KA', name: 'Karnataka RERA' },
  { code: 'TN', name: 'Tamil Nadu RERA' },
  { code: 'GJ', name: 'Gujarat RERA' },
  { code: 'RJ', name: 'Rajasthan RERA' },
  { code: 'MP', name: 'Madhya Pradesh RERA' },
  { code: 'DL', name: 'Delhi RERA' }
]

export const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || ''

export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'
