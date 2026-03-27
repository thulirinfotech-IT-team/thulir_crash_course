import { useState } from 'react'
import './Feedback.css'

export default function Feedback() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Create email body
    const emailBody = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0ARating: ${formData.rating}/5%0D%0A%0D%0AFeedback:%0D%0A${formData.message}`
    
    // Open email client
    window.location.href = `mailto:Vgmmeridiangroups@gmail.com?subject=New Feedback from ${formData.name}&body=${emailBody}`
    
    // Show success message
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', rating: 5, message: '' })
    }, 3000)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="feedback" className="section">
      <div className="container">
        <div className="feedback-wrapper">
          <div className="feedback-card glass-card">
            <div className="section-title">
              <h2>Share Your <span className="text-gradient">Feedback</span></h2>
              <p>We'd love to hear from you! Your feedback helps us improve.</p>
            </div>

            {submitted ? (
              <div className="feedback-success">
                <div className="success-icon">✓</div>
                <h3>Thank You!</h3>
                <p>Your feedback has been sent to Vgmmeridiangroups@gmail.com</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="feedback-form">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Rating</label>
                  <div className="rating-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className={`star-btn ${star <= formData.rating ? 'active' : ''}`}
                        onClick={() => setFormData({ ...formData, rating: star })}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Feedback</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what you think..."
                    required
                    rows="5"
                    className="form-input"
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary submit-btn">
                  Submit Feedback
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
