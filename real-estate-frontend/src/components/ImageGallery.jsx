import { useState } from 'react'
import { FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa'
import { getImageUrl } from '../utils/helpers'
import './ImageGallery.css'

function ImageGallery({ images = [], title }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  if (!images || images.length === 0) {
    return (
      <div className="image-gallery">
        <div className="gallery-placeholder">
          <span>No images available</span>
        </div>
      </div>
    )
  }

  const goToPrevious = (e) => {
    e.stopPropagation()
    setCurrentIndex(prev => prev === 0 ? images.length - 1 : prev - 1)
  }

  const goToNext = (e) => {
    e.stopPropagation()
    setCurrentIndex(prev => prev === images.length - 1 ? 0 : prev + 1)
  }

  const openLightbox = () => {
    setLightboxOpen(true)
  }

  return (
    <>
      <div className="image-gallery">
        <div className="main-image">
          <img 
            src={getImageUrl(images[currentIndex])} 
            alt={`${title} - Image ${currentIndex + 1}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={(e) => {
              e.target.src = '/placeholder-property.jpg'
            }}
          />
          <button className="expand-btn" onClick={openLightbox}>
            <FaExpand />
          </button>
          {images.length > 1 && (
            <>
              <button className="nav-btn prev" onClick={goToPrevious}>
                <FaChevronLeft />
              </button>
              <button className="nav-btn next" onClick={goToNext}>
                <FaChevronRight />
              </button>
            </>
          )}
        </div>
        
        {images.length > 1 && (
          <div className="thumbnail-strip">
            {images.slice(0, 6).map((image, index) => (
              <button
                key={index}
                className={`thumbnail ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
              >
                <img 
                  src={getImageUrl(image)} 
                  alt={`Thumbnail ${index + 1}`}
                  onError={(e) => {
                    e.target.src = '/placeholder-property.jpg'
                  }}
                />
              </button>
            ))}
            {images.length > 6 && (
              <div className="more-images">+{images.length - 6}</div>
            )}
          </div>
        )}
      </div>

      {lightboxOpen && (
        <div className="lightbox" onClick={() => setLightboxOpen(false)}>
          <button className="lightbox-close" onClick={() => setLightboxOpen(false)}>
            &times;
          </button>
          <button className="lightbox-nav prev" onClick={goToPrevious}>
            <FaChevronLeft />
          </button>
          <img 
            src={getImageUrl(images[currentIndex])} 
            alt={`${title} - Image ${currentIndex + 1}`}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
          />
          <button className="lightbox-nav next" onClick={goToNext}>
            <FaChevronRight />
          </button>
          <div className="lightbox-counter">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  )
}

export default ImageGallery
