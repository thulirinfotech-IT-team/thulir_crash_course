import './Curriculum.css'

export default function Curriculum() {
  const modules = [
    { num: 'Day 1-10', title: 'Introduction to Digital Marketing', desc: 'Fundamentals and industry overview' },
    { num: 'Day 1-10', title: 'Social Media Marketing', desc: 'Facebook, Instagram, LinkedIn strategies' },
    { num: 'Day 1-10', title: 'Content Marketing', desc: 'Create engaging content that converts' },
    { num: 'Day 1-10', title: 'Canva Mastery', desc: 'Design professional graphics easily' },
    { num: 'Day 1-10', title: 'AI Tools for Marketing', desc: 'Automate and optimize your workflow' },
    { num: 'Day 1-10', title: 'Google Ads & Analytics', desc: 'PPC campaigns and data analysis' },
    { num: 'Day 1-10', title: 'Performance Marketing', desc: 'Bing Ads and remarketing strategies' },
    { num: 'Day 1-10', title: 'Web Design Basics', desc: 'Build landing pages that convert' }
  ]
  return (
    <section id="curriculum" className="section">
      <div className="container">
        <div className="section-title">
          <h2>Course <span className="text-gradient">Curriculum</span></h2>
          <p>8 comprehensive days to make you industry-ready</p>
        </div>
        <div className="grid grid-2">
          {modules.map((module, index) => (
            <div key={index} className="curriculum-module">
              <span className="curriculum-week">{module.num}</span>
              <h3 className="curriculum-module-title">{module.title}</h3>
              <p className="curriculum-module-description">{module.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
