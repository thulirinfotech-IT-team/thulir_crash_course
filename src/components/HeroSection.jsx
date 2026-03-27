import './HeroSection.css'

export default function HeroSection() {
  return (
    <section id="hero" className="hero">
      {/* Animated Background Orbs */}
      <div className="hero-orb orb-1"></div>
      <div className="hero-orb orb-2"></div>
      <div className="hero-orb orb-3"></div>
      
      {/* Floating Shapes */}
      <div className="floating-shape shape-1"></div>
      <div className="floating-shape shape-2"></div>
      <div className="floating-shape shape-3"></div>
      
      {/* Grid Pattern */}
      <div className="hero-grid"></div>
      
      <div className="hero-content">
        {/* Company Logo */}
        <div className="hero-logo">
          {/*<img src="/thulir-logo.jpeg" alt="Thulir Info Tech Logo" className="logo-image" />*/}
          <div className="hero-logo-text">
            <span className="logo-company">Thulir Info Tech</span>
            
          </div>
        </div>
        
        <span className="hero-badge animate-bounce-subtle">Limited Time Offer - Save 80%</span>
        
        <h1 className="hero-title">
          Master<br></br>
          <span className="text-gradient">Digital Marketing</span>
        </h1>
        
        <p className="hero-description">
          <span className="highlight-date">Starts 25 Feb 2026</span>
          <br></br>
          Perfect for: Pre & Final Year Students | Job Seekers | Home Makers
        </p>
        
        <div className="hero-buttons">
          <a href="https://forms.gle/qdTHQRj9W5T1Ryqc6" target="_blank" rel="noopener noreferrer" className="hero-button">Enroll Now</a>
          <a href="#curriculum" className="hero-button-secondary">View Curriculum</a>
        </div>
        
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-number">10+</span>
            <span className="hero-stat-label">Years Experience</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">5000+</span>
            <span className="hero-stat-label">Students</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">4.9</span>
            <span className="hero-stat-label">Rating</span>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
      </div>
    </section>
  )
}
