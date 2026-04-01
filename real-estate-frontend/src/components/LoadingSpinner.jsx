import './LoadingSpinner.css'

function LoadingSpinner({ size = 'medium', text = '' }) {
  return (
    <div className={`loading-spinner ${size}`}>
      <div className="spinner-ring"></div>
      {text && <p className="loading-text">{text}</p>}
    </div>
  )
}

export default LoadingSpinner
