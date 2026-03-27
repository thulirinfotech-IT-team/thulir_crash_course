import { useState } from 'react'
import './FAQ.css'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const faqs = [
    { q: 'Is this course suitable for beginners?', a: 'Absolutely! This course is designed for complete beginners and covers everything from basics to advanced strategies.' },
    { q: 'Do I need any prior experience?', a: 'No prior experience required. We start from the fundamentals and build up your skills gradually.' },
    { q: 'What is the course duration?', a: 'The course is self-paced with lifetime access. You can complete it in 4-6 weeks with regular study.' },
    { q: 'Is there a refund policy?', a: 'Yes! We offer a 100% money-back guarantee within 10 days if you are not satisfied.' },
    { q: 'Will I get a certificate?', a: 'Yes, you will receive a certificate of completion after finishing the course.' },
    { q: 'Are there live sessions?', a: 'Yes, we conduct live Q&A sessions where you can interact with industry experts.' }
  ]
  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-title">
          <h2>Frequently <span className="text-gradient">Asked Questions</span></h2>
          <p>Got questions? We've got answers!</p>
        </div>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'active' : ''}`}>
              <button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="faq-question">
                <h3>{faq.q}</h3>
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-content">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
