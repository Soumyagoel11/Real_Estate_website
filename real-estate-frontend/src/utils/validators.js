export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePhone = (phone) => {
  const re = /^[6-9]\d{9}$/
  return re.test(phone)
}

export const validatePassword = (password) => {
  return password.length >= 6
}

export const validateReraNumber = (reraNumber) => {
  const re = /^[A-Z]{2}\d{4}\/[A-Z]{2,4}\/\d{4,5}$/
  return re.test(reraNumber)
}

export const validatePropertyForm = (formData) => {
  const errors = {}

  if (!formData.title?.trim()) {
    errors.title = 'Title is required'
  } else if (formData.title.length < 10) {
    errors.title = 'Title must be at least 10 characters'
  }

  if (!formData.price || formData.price <= 0) {
    errors.price = 'Valid price is required'
  }

  if (!formData.location?.trim()) {
    errors.location = 'Location is required'
  }

  if (!formData.city?.trim()) {
    errors.city = 'City is required'
  }

  if (!formData.type) {
    errors.type = 'Property type is required'
  }

  if (!formData.area || formData.area <= 0) {
    errors.area = 'Valid area is required'
  }

  if (formData.bedrooms && (formData.bedrooms < 0 || formData.bedrooms > 20)) {
    errors.bedrooms = 'Invalid number of bedrooms'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

export const validateRegisterForm = (formData) => {
  const errors = {}

  if (!formData.name?.trim()) {
    errors.name = 'Name is required'
  }

  if (!formData.email) {
    errors.email = 'Email is required'
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Invalid email format'
  }

  if (!formData.password) {
    errors.password = 'Password is required'
  } else if (!validatePassword(formData.password)) {
    errors.password = 'Password must be at least 6 characters'
  }

  if (formData.phone && !validatePhone(formData.phone)) {
    errors.phone = 'Invalid phone number'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

export const validateLoginForm = (formData) => {
  const errors = {}

  if (!formData.email) {
    errors.email = 'Email is required'
  }

  if (!formData.password) {
    errors.password = 'Password is required'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}
