import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function About() {
  return (
    <main>
      <section className="about-hero">
        <div className="about-hero__image">
          <img
            src="https://images.unsplash.com/photo-1558171813-1c088753a7f8?w=1400&q=80"
            alt="Lemme studio"
          />
        </div>
        <div className="about-hero__content container">
          <p className="section__eyebrow">Our Story</p>
          <h1>Clothing that lets you be you</h1>
          <p>
            Lemme was founded in 2024 with a simple belief: great clothes shouldn't complicate your life.
            We create timeless essentials with premium materials and thoughtful design — pieces you'll reach
            for again and again.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="about-block">
            <h2>Our Mission</h2>
            <p>
              To make quality fashion accessible without sacrificing ethics or aesthetics. Every Lemme piece
              is designed to last — in your wardrobe and in the world.
            </p>
          </div>
          <div className="about-block">
            <h2>Our Values</h2>
            <ul className="about-values">
              <li><strong>Quality First</strong> — Premium fabrics, honest construction, no shortcuts.</li>
              <li><strong>Sustainability</strong> — Responsible sourcing and reduced waste in every collection.</li>
              <li><strong>Inclusivity</strong> — Style for every body, every identity, every moment.</li>
              <li><strong>Transparency</strong> — Clear pricing, honest marketing, real people behind the brand.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="container about-stats__grid">
          <div>
            <span className="about-stats__number">12K+</span>
            <span className="about-stats__label">Happy Customers</span>
          </div>
          <div>
            <span className="about-stats__number">50+</span>
            <span className="about-stats__label">Curated Styles</span>
          </div>
          <div>
            <span className="about-stats__number">4.8</span>
            <span className="about-stats__label">Average Rating</span>
          </div>
          <div>
            <span className="about-stats__number">100%</span>
            <span className="about-stats__label">Satisfaction Guarantee</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-team">
          <p className="section__eyebrow">The Team</p>
          <h2 className="section__title">Meet the founders</h2>
          <div className="about-team__grid">
            <div className="team-card">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                alt="Alex Rivera"
              />
              <h3>Alex Rivera</h3>
              <p>Co-Founder & Creative Director</p>
            </div>
            <div className="team-card">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80"
                alt="Jordan Lee"
              />
              <h3>Jordan Lee</h3>
              <p>Co-Founder & CEO</p>
            </div>
            <div className="team-card">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80"
                alt="Sam Chen"
              />
              <h3>Sam Chen</h3>
              <p>Head of Design</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <h2>Ready to find your style?</h2>
          <Link to="/shop" className="btn btn--primary">
            Explore the Collection
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  )
}
