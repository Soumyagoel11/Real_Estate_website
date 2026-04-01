import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import {
  FaHome,
  FaMapMarkerAlt,
  FaHeart,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaSun,
  FaMoon,
} from 'react-icons/fa'
import './Navbar.css'

function Navbar() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsProfileOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="navbar-brand-mark">
            <FaHome className="brand-icon" />
          </span>
          <span className="navbar-brand-text">EstateHub</span>
        </Link>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/properties" className="nav-link">
            Properties
          </Link>
          <Link to="/map-explorer" className="nav-link">
            <FaMapMarkerAlt aria-hidden /> Map Explorer
          </Link>

          {user ? (
            <>
              <Link to="/wishlist" className="nav-link">
                <FaHeart aria-hidden /> Wishlist
              </Link>
              <div className="profile-dropdown">
                <button
                  type="button"
                  className="profile-btn"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                >
                  <FaUser aria-hidden /> {user.name?.split(' ')[0]}
                </button>
                {isProfileOpen && (
                  <div className="dropdown-menu">
                    <Link to="/dashboard" onClick={() => setIsProfileOpen(false)}>
                      Dashboard
                    </Link>
                    <Link to="/add-property" onClick={() => setIsProfileOpen(false)}>
                      Add Property
                    </Link>
                    <button type="button" onClick={handleLogout}>
                      <FaSignOutAlt aria-hidden /> Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline btn-nav">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-nav">
                Register
              </Link>
            </div>
          )}

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <FaMoon aria-hidden /> : <FaSun aria-hidden />}
            <span className="theme-toggle-label">{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
