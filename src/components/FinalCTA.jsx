import './FinalCTA.css'

export default function FinalCTA() {
  return (
    <section id="final-cta" className="section">
      <div className="container">
        <div className="cta-container">
          <div style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>🎯</div>
          <h2 className="cta-title">
            <span className="text-gradient">Limited Seats</span><br></br>
            Enroll Today!
          </h2>
          <p className="cta-description">
            Don't miss this opportunity to transform your career. Join hundreds of successful students now!
          </p>
          <div className="cta-buttons">
            <a href="https://forms.gle/qdTHQRj9W5T1Ryqc6" target="_blank" rel="noopener noreferrer" className="cta-button-primary">Enroll Now for ₹1,199</a>
          </div>
          <p style={{ marginTop: '1.5rem', color: 'var(--white-40)' }}>
            10-Day Money Back Guarantee | Secure Payment
          </p>
        </div>
      </div>
    </section>
  )
}
