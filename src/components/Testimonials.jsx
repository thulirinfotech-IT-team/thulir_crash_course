import './Testimonials.css'

export default function Testimonials() {
  const testimonials = [
    { name: 'Priya Sharma', role: 'Student', text: 'This course changed my career trajectory. Got a job within 2 months!', rating: 5 },
    { name: 'Rahul Verma', role: 'Job Seeker', text: 'Practical knowledge that actually helped me land a digital marketing role.', rating: 5 },
    { name: 'Anjali Patel', role: 'Home Maker', text: 'Now I run my own online business from home. Highly recommended!', rating: 5 },
    { name: 'Karthik R', role: 'Professional', text: 'Best investment I made. The AI tools section is worth alone.', rating: 5 }
  ]
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-title">
          <h2>What Our <span className="text-gradient">Students Say</span></h2>
          <p>Real results from our successful students</p>
        </div>
        <div className="grid grid-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-rating">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="testimonial-quote">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{testimonial.name[0]}</div>
                <div>
                  <p className="testimonial-name">{testimonial.name}</p>
                  <p className="testimonial-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
