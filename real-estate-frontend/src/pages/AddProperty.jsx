import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaUpload, FaTimes, FaInfoCircle } from 'react-icons/fa'
import { useProperty } from '../context/PropertyContext'
import { PROPERTY_TYPES, INDIAN_STATES, RERA_STATES } from '../utils/constants'
import { validatePropertyForm } from '../utils/validators'
import './AddProperty.css'

function AddProperty() {
  const navigate = useNavigate()
  const { addProperty } = useProperty()
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [showReraVerify, setShowReraVerify] = useState(false)
  const [reraLoading, setReraLoading] = useState(false)
  const [reraResult, setReraResult] = useState(null)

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
    reraNumber: '',
    reraVerified: false,
    amenities: [],
    images: []
  })

  const [imagePreviews, setImagePreviews] = useState([])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    if (name === 'reraNumber') {
      setReraResult(null)
    }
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
      images: [...prev.images, ...files]
    }))
  }

  const removeImage = (index) => {
    setImagePreviews(prev => prev.filter((_, i) => i !== index))
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  const handleAmenityChange = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }))
  }

  const verifyRera = async () => {
    if (!formData.reraNumber) return
    
    setReraLoading(true)
    try {
      const response = await fetch('/api/rera/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ reraNumber: formData.reraNumber })
      })
      const data = await response.json()
      setReraResult(data)
      
      if (data.verified) {
        setFormData(prev => ({ ...prev, reraVerified: true }))
      }
    } catch (error) {
      setReraResult({ verified: false, message: 'Failed to verify RERA number' })
    } finally {
      setReraLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const validation = validatePropertyForm(formData)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setLoading(true)
    try {
      const propertyData = new FormData()
      Object.keys(formData).forEach(key => {
        if (key === 'images') {
          formData.images.forEach(img => propertyData.append('images', img))
        } else if (key === 'amenities') {
          propertyData.append('amenities', JSON.stringify(formData.amenities))
        } else {
          propertyData.append(key, formData[key])
        }
      })

      await addProperty(propertyData)
      navigate('/dashboard')
    } catch (error) {
      setErrors({ submit: 'Failed to add property. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const amenityOptions = [
    'Parking', 'Power Backup', 'Lift', 'Garden', 'Swimming Pool',
    'Gym', 'Club House', 'Security', 'Water Supply', 'Gas Pipeline'
  ]

  return (
    <div className="add-property-page">
      <div className="container">
        <div className="page-header">
          <h1>Add New Property</h1>
          <p>Fill in the details to list your property</p>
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
                placeholder="e.g., Spacious 3BHK Apartment in Downtown"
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
                placeholder="Describe your property..."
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
                  placeholder="Enter price"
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
                {errors.type && <span className="error-text">{errors.type}</span>}
              </div>

              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="available">Available</option>
                  <option value="under_agreement">Under Agreement</option>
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
                placeholder="Street address"
                className={errors.location ? 'error' : ''}
              />
              {errors.location && <span className="error-text">{errors.location}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  className={errors.city ? 'error' : ''}
                />
                {errors.city && <span className="error-text">{errors.city}</span>}
              </div>

              <div className="form-group">
                <label>State *</label>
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
                  placeholder="Area in sq ft"
                  className={errors.area ? 'error' : ''}
                />
                {errors.area && <span className="error-text">{errors.area}</span>}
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
            <h3>
              <FaInfoCircle /> RERA Verification
              <span className="optional-tag">(Optional)</span>
            </h3>
            
            <div className="form-group">
              <label>RERA Registration Number</label>
              <div className="rera-input-group">
                <input
                  type="text"
                  name="reraNumber"
                  value={formData.reraNumber}
                  onChange={handleChange}
                  placeholder="e.g., UP/2023/1234/ABC"
                />
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={verifyRera}
                  disabled={!formData.reraNumber || reraLoading}
                >
                  {reraLoading ? 'Verifying...' : 'Verify'}
                </button>
              </div>
              {reraResult && (
                <div className={`rera-result ${reraResult.verified ? 'verified' : 'failed'}`}>
                  {reraResult.verified ? (
                    <>
                      <span>✓ Verified</span>
                      <p>{reraResult.message}</p>
                    </>
                  ) : (
                    <>
                      <span>✗ Not Verified</span>
                      <p>{reraResult.message}</p>
                    </>
                  )}
                </div>
              )}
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
                <span>Click to upload images</span>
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
                      onClick={() => removeImage(index)}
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
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Property'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddProperty
