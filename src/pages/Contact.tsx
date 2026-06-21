import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="contact-page">
      <div className="contact-page__hero">
        <div className="container">
          <p className="section__eyebrow">Get in touch</p>
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Our team typically responds within 24 hours.</p>
        </div>
      </div>

      <div className="container contact-page__grid">
        <div className="contact-info">
          <div className="contact-info__item">
            <Mail size={20} />
            <div>
              <h3>Email</h3>
              <p>hello@lemme.co</p>
              <p>support@lemme.co</p>
            </div>
          </div>
          <div className="contact-info__item">
            <Phone size={20} />
            <div>
              <h3>Phone</h3>
              <p>+1 (555) 123-4567</p>
              <p>Mon–Fri, 9am–6pm EST</p>
            </div>
          </div>
          <div className="contact-info__item">
            <MapPin size={20} />
            <div>
              <h3>Store</h3>
              <p>284 Fashion Ave, Suite 12</p>
              <p>New York, NY 10018</p>
            </div>
          </div>
          <div className="contact-info__item">
            <Clock size={20} />
            <div>
              <h3>Store Hours</h3>
              <p>Mon–Sat: 10am – 8pm</p>
              <p>Sunday: 11am – 6pm</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrap">
          {submitted ? (
            <div className="contact-success">
              <CheckCircle size={48} />
              <h2>Message Sent!</h2>
              <p>Thanks for reaching out. We'll get back to you soon.</p>
              <button onClick={() => setSubmitted(false)} className="btn btn--outline">
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Send us a message</h2>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input id="name" type="text" required placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select id="subject" required>
                  <option value="">Select a topic</option>
                  <option value="order">Order Inquiry</option>
                  <option value="returns">Returns & Exchanges</option>
                  <option value="wholesale">Wholesale</option>
                  <option value="press">Press & Media</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={5} required placeholder="How can we help?" />
              </div>
              <button type="submit" className="btn btn--primary btn--full">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
