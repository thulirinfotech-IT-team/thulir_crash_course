import './CourseHighlights.css'

export default function CourseHighlights() {
  const highlights = [
    { icon: '🎨', title: 'Canva & Social Media Marketing', desc: 'Master visual design and social platforms' },
    { icon: '🤖', title: 'AI Tools for Marketing', desc: 'Leverage AI to boost productivity' },
    { icon: '📊', title: 'Performance Marketing', desc: 'Google Ads, Bing Ads & Analytics' },
    { icon: '🌐', title: 'Web Designing Basics', desc: 'Create stunning landing pages' }
  ]
  return (
    <section id="highlights" className="section">
      <div className="container">
        <div className="section-title">
          <h2><span className="text-gradient">Course Highlights</span></h2>
          <p>Everything you need to become a digital marketing expert</p>
        </div>
        <div className="grid grid-4">
          {highlights.map((item, index) => (
            <div key={index} className="highlight-card">
              <span className="highlight-icon">{item.icon}</span>
              <h3 className="highlight-title">{item.title}</h3>
              <p className="highlight-description">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
