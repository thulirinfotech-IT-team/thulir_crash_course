import { useState } from 'react'
import './Navbar.css'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <img src="/thulir-logo.jpeg" alt="Thulir Info Tech Logo" className="navbar-logo-img" />
          <div className="logo-text">
        
          
          </div>
        </div>
        
        {/* Desktop Menu */}
        <ul className="navbar-links">
          <li><a href="#highlights">Highlights</a></li>
          <li><a href="#why-join">Why Join</a></li>
          <li><a href="#curriculum">Curriculum</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#feedback">Feedback</a></li>
        </ul>
        
        {/* Desktop CTA Button */}
        <a href="https://forms.gle/qdTHQRj9W5T1Ryqc6" target="_blank" rel="noopener noreferrer" className="navbar-cta">Enroll Now</a>
        
        {/* Hamburger Menu Button - Mobile */}
        <button 
          className="navbar-mobile-toggle" 
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span style={{ fontSize: '1.5rem' }}>☰</span>
        </button>
      </div>
      
      {/* Mobile Menu Dropdown */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`} style={{
        maxHeight: mobileMenuOpen ? '400px' : '0',
        overflow: 'hidden',
        transition: 'max-height 0.3s ease'
      }}>
        <ul className="navbar-links" style={{ 
          flexDirection: 'column', 
          padding: '1rem',
          display: 'flex'
        }}>
          <li><a href="#highlights" onClick={closeMobileMenu}>Highlights</a></li>
          <li><a href="#why-join" onClick={closeMobileMenu}>Why Join</a></li>
          <li><a href="#curriculum" onClick={closeMobileMenu}>Curriculum</a></li>
          <li><a href="#pricing" onClick={closeMobileMenu}>Pricing</a></li>
          <li><a href="#testimonials" onClick={closeMobileMenu}>Testimonials</a></li>
          <li><a href="#faq" onClick={closeMobileMenu}>FAQ</a></li>
          <li><a href="#feedback" onClick={closeMobileMenu}>Feedback</a></li>
          <li><a href="https://forms.gle/qdTHQRj9W5T1Ryqc6" target="_blank" rel="noopener noreferrer" className="navbar-cta" style={{ textAlign: 'center', display: 'block' }}>Enroll Now</a></li>
        </ul>
      </div>
    </nav>
  )
}
