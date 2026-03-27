import './WhyJoin.css'

export default function WhyJoin() {
  const reasons = [
    { icon: '💰', title: 'Income Generation', desc: 'Start earning from day one with practical skills' },
    { icon: '💵', title: '100% Refund Policy', desc: '₹2,399 refund if not satisfied within 10 days' },
    { icon: '🛠️', title: 'Practical Training', desc: 'Hands-on projects and real-world scenarios' },
    { icon: '📺', title: 'Live Sessions', desc: 'Interactive sessions with industry experts' },
    { icon: '📜', title: 'Certification', desc: 'Get certified upon course completion' }
  ]
  return (
    <section id="why-join" className="section">
      <div className="container">
        <div className="section-title">
          <h2>Why <span className="text-gradient">Join This Course</span>?</h2>
          <p>We ensure your success in the digital marketing field</p>
        </div>
        <div className="grid grid-3">
          {reasons.map((reason, index) => (
            <div key={index} className="why-join-card">
              <span className="why-join-number">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="why-join-title">{reason.title}</h3>
              <p className="why-join-description">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
