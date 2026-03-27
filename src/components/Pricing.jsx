import './Pricing.css'

export default function Pricing() {
  const features = ['Lifetime Access', 'Live Q&A Sessions', 'Practical Projects', 'Certificate of Completion', '10-Day Money Back Guarantee']
  return (
    <section id="pricing" className="section">
      <div className="container">
        <div className="pricing-card pricing-card-featured">
          <span className="pricing-badge">Special Offer</span>
          
          <div className="section-title">
            <span className="badge">Special Launch Offer</span>
            <h2>Get Started Today</h2>
          </div>
          
          <div className="pricing-price">
            ₹1,199<span>/course</span>
          </div>
          
          <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <p><span className="text-gradient" style={{ fontWeight: '600' }}>+ Bonuses worth ₹45,000</span> included</p>
          </div>
          
          <ul className="pricing-features">
            {features.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          
          <a href="https://forms.gle/qdTHQRj9W5T1Ryqc6" target="_blank" rel="noopener noreferrer" className="pricing-button">Enroll Now</a>
          
          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--white-40)', fontSize: '0.9rem' }}>
            Secure Payment | 10-Day Money Back Guarantee
          </p>
        </div>
      </div>
    </section>
  )
}
