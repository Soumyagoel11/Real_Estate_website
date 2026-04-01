import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FaUpload, FaTimes } from 'react-icons/fa'
import { useProperty } from '../context/PropertyContext'
import { propertyService } from '../services/propertyService'
import { PROPERTY_TYPES, INDIAN_STATES } from '../utils/constants'
import { validatePropertyForm } from '../utils/validators'
import LoadingSpinner from '../components/LoadingSpinner'
import './AddProperty.css'

function EditProperty() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { updateProperty } = useProperty()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    priceType: 'sale',
    type: '',
    status: 'available',
    location: '',
    city: '',
    state: '',
    area: '',
    bedrooms: '',
    bathrooms: '',
    furnishing: 'unfurnished',
    amenities: [],
    newImages: []
  })

  const [existingImages, setExistingImages] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])

  useEffect(() => {
    loadProperty()
  }, [id])

  const loadProperty = async () => {
    try {
      const data = await propertyService.getPropertyById(id)
      const property = data.property
      
      setFormData({
        title: property.title || '',
        description: property.description || '',
        price: property.price || '',
        priceType: property.priceType || 'sale',
        type: property.type || '',
        status: property.status || 'available',
        location: property.location || '',
        city: property.city || '',
        state: property.state || '',
        area: property.area || '',
        bedrooms: property.bedrooms || '',
        bathrooms: property.bathrooms || '',
        furnishing: property.furnishing || 'unfurnished',
        amenities: property.amenities || [],
        newImages: []
      })
      
      setExistingImages(property.images || [])
    } catch (error) {
      console.error('Error loading property:', error)
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files)
    const newPreviews = files.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }))
    setImagePreviews(prev => [...prev, ...newPreviews])
    setFormData(prev => ({
      ...prev,
      newImages: [...prev.newImages, ...files]
    }))
  }

  const removeNewImage = (index) => {
    setImagePreviews(prev => prev.filter((_, i) => i !== index))
    setFormData(prev => ({
      ...prev,
      newImages: prev.newImages.filter((_, i) => i !== index)
    }))
  }

  const removeExistingImage = (index) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index))
  }

  const handleAmenityChange = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const validation = validatePropertyForm(formData)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setSubmitting(true)
    try {
      const propertyData = new FormData()
      Object.keys(formData).forEach(key => {
        if (key === 'newImages') {
          formData.newImages.forEach(img => propertyData.append('images', img))
        } else if (key === 'amenities') {
          propertyData.append('amenities', JSON.stringify(formData.amenities))
        } else if (key !== 'newImages') {
          propertyData.append(key, formData[key])
        }
      })
      propertyData.append('existingImages', JSON.stringify(existingImages))

      await updateProperty(id, propertyData)
      navigate('/dashboard')
    } catch (error) {
      setErrors({ submit: 'Failed to update property. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  const amenityOptions = [
    'Parking', 'Power Backup', 'Lift', 'Garden', 'Swimming Pool',
    'Gym', 'Club House', 'Security', 'Water Supply', 'Gas Pipeline'
  ]

  if (loading) {
    return <LoadingSpinner text="Loading property..." />
  }

  return (
    <div className="add-property-page">
      <div className="container">
        <div className="page-header">
          <h1>Edit Property</h1>
          <p>Update your property details</p>
        </div>

        <form onSubmit={handleSubmit} className="property-form">
          <div className="form-section">
            <h3>Basic Information</h3>
            
            <div className="form-group">
              <label>Property Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={errors.title ? 'error' : ''}
              />
              {errors.title && <span className="error-text">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className={errors.price ? 'error' : ''}
                />
                {errors.price && <span className="error-text">{errors.price}</span>}
              </div>

              <div className="form-group">
                <label>Price Type</label>
                <select name="priceType" value={formData.priceType} onChange={handleChange}>
                  <option value="sale">For Sale</option>
                  <option value="rent">For Rent</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Property Type *</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className={errors.type ? 'error' : ''}
                >
                  <option value="">Select type</option>
                  {PROPERTY_TYPES.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="available">Available</option>
                  <option value="under_agreement">Under Agreement</option>
                  <option value="sold">Sold</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Location</h3>
            
            <div className="form-group">
              <label>Address *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className={errors.location ? 'error' : ''}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>State</label>
                <select name="state" value={formData.state} onChange={handleChange}>
                  <option value="">Select state</option>
                  {INDIAN_STATES.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Property Details</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>Area (sq ft) *</label>
                <input
                  type="number"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Bedrooms</label>
                <select name="bedrooms" value={formData.bedrooms} onChange={handleChange}>
                  <option value="">Select</option>
                  {[0, 1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num}>{num === 0 ? 'Studio' : num}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Bathrooms</label>
                <select name="bathrooms" value={formData.bathrooms} onChange={handleChange}>
                  <option value="">Select</option>
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Furnishing</label>
              <select name="furnishing" value={formData.furnishing} onChange={handleChange}>
                <option value="unfurnished">Unfurnished</option>
                <option value="furnished">Furnished</option>
                <option value="semi-furnished">Semi-Furnished</option>
              </select>
            </div>
          </div>

          <div className="form-section">
            <h3>Amenities</h3>
            
            <div className="amenities-grid">
              {amenityOptions.map(amenity => (
                <label key={amenity} className="amenity-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                  />
                  <span>{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-section">
            <h3>Images</h3>
            
            {existingImages.length > 0 && (
              <div className="image-previews">
                {existingImages.map((img, index) => (
                  <div key={index} className="image-preview">
                    <img src={img} alt={`Existing ${index + 1}`} />
                    <button
                      type="button"
                      className="remove-image"
                      onClick={() => removeExistingImage(index)}
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="image-upload-area">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                id="image-upload"
              />
              <label htmlFor="image-upload" className="upload-label">
                <FaUpload />
                <span>Add more images</span>
              </label>
            </div>

            {imagePreviews.length > 0 && (
              <div className="image-previews">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="image-preview">
                    <img src={preview.preview} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      className="remove-image"
                      onClick={() => removeNewImage(index)}
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {errors.submit && (
            <div className="form-error">{errors.submit}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditProperty
