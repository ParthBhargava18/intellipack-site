import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Star,
  Truck,
  Wrench,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  ABOUT_IMAGE_PRIMARY,
  ABOUT_IMAGE_SECONDARY,
  HERO_IMAGE,
  PRODUCTS,
  SERVICES,
  TESTIMONIALS,
  TRUST_STATS,
} from '../data/siteData';
import WhyChooseSection from '../components/WhyChooseSection';
import OrderForm from '../components/OrderForm';
import FaqAccordion from '../components/FaqAccordion';
import Reveal from '../components/Reveal';

export default function HomePage({ onOpenModal }) {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-card">
            <img
              src={HERO_IMAGE}
              alt="Intellipack shrink wrapping machines, strapping tools, and POF shrink film rolls"
              className="hero-bg"
            />
            <div className="hero-overlay" />
            <div className="hero-content">
              <span className="hero-badge">Shrink Packing Systems</span>
              <h1 className="hero-title">
                Complete Packaging Solutions
                <span>For Every Industry</span>
              </h1>
              <p className="hero-subtitle">
                Delivering world-class shrink packaging systems, food-safe POF films, and end-to-end support backed by {SITE_CONFIG.experienceYears} years of engineering excellence.
              </p>
              <div className="hero-actions">
                <Link to="/products" className="btn btn-primary">
                  Explore Our Products
                  <ArrowRight size={17} />
                </Link>
                <button
                  type="button"
                  className="btn btn-whatsapp"
                  onClick={() => onOpenModal({ requestType: 'order', selectedItem: '' })}
                >
                  <MessageCircle size={17} />
                  Order on WhatsApp
                </button>
                <button
                  type="button"
                  className="btn btn-ghost-light"
                  onClick={() => onOpenModal({ requestType: 'service', selectedItem: '' })}
                >
                  Get a Free Consultation
                </button>
              </div>
            </div>
          </div>

          <div className="stats-strip">
            {TRUST_STATS.map((st) => (
              <div key={st.label} className="stat-card">
                <span className="stat-value">{st.value}</span>
                <span className="stat-label">{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section">
        <div className="container split-grid">
          <Reveal direction="left" className="media-collage">
            <div className="media-tile">
              <img
                src={ABOUT_IMAGE_PRIMARY}
                alt="Intellipack shrink packaging engineering"
              />
            </div>
            <div className="media-tile tall">
              <img
                src={ABOUT_IMAGE_SECONDARY}
                alt="Packaging automation equipment"
              />
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <span className="eyebrow">About Us</span>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 800, marginBottom: '16px' }}>
              Trusted Partner in Packaging Automation Since {SITE_CONFIG.foundedYear}
            </h2>
            <p style={{ marginBottom: '14px' }}>
              Founded in {SITE_CONFIG.foundedYear}, {SITE_CONFIG.brandFullName} has become a trusted name in the packaging industry. Backed by a team of engineers with over {SITE_CONFIG.experienceYears} years of experience, we specialize in shrink wrapping machines, strapping solutions, and high-quality packaging films designed to meet diverse industrial requirements.
            </p>
            <p>
              Our commitment to innovation, precision engineering, and customer satisfaction has enabled us to serve clients across food &amp; beverages, pharmaceuticals, logistics, consumer goods, and more.
            </p>

            <div className="feature-pills">
              <div className="feature-pill">
                <ShieldCheck size={18} />
                Food-safe POF films
              </div>
              <div className="feature-pill">
                <Wrench size={18} />
                On-site installation
              </div>
              <div className="feature-pill">
                <CheckCircle2 size={18} />
                Genuine spare parts
              </div>
              <div className="feature-pill">
                <Truck size={18} />
                Pan-India delivery
              </div>
            </div>

            <Link to="/about-us" className="btn btn-outline">
              Read Our Story
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Product Range */}
      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-header center">
            <span className="eyebrow">Our Product Range</span>
            <h2>Advanced Machines &amp; Materials Built for Efficiency</h2>
            <p>
              Whether you’re packaging small consumer products or large industrial components, our machines and films deliver reliability, consistency, and performance at every stage of your line.
            </p>
          </Reveal>

          <div className="grid-4">
            {PRODUCTS.map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 80} style={{ height: '100%' }}>
                <article className="card">
                  <Link to={`/products/${product.slug}`} className="card-media contain">
                    <img src={product.image} alt={product.name} />
                  </Link>
                  <div className="card-body">
                    <h3 className="card-title">{product.name}</h3>
                    <p className="card-text">{product.shortDesc}</p>
                    <div className="card-actions">
                      <Link to={`/products/${product.slug}`} className="btn btn-outline btn-sm">
                        View Details
                      </Link>
                      <button
                        type="button"
                        className="btn btn-whatsapp btn-sm"
                        onClick={() =>
                          onOpenModal({ requestType: 'order', selectedItem: product.name })
                        }
                      >
                        Order
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <Reveal className="section-header center">
            <span className="eyebrow">Our Services</span>
            <h2>Comprehensive Support Beyond Machinery</h2>
            <p>
              We do more than supply machines — we provide end-to-end packaging solutions designed to maximize efficiency, reduce downtime, and ensure long-term reliability.
            </p>
          </Reveal>

          <div className="grid-4">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 80} style={{ height: '100%' }}>
                <article className="card">
                  <Link to={`/services/${service.slug}`} className="card-media">
                    <img src={service.image} alt={service.name} />
                  </Link>
                  <div className="card-body">
                    <h3 className="card-title">{service.name}</h3>
                    <p className="card-text">{service.shortDesc}</p>
                    <div className="card-actions">
                      <Link to={`/services/${service.slug}`} className="btn btn-outline btn-sm">
                        View Details
                      </Link>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() =>
                          onOpenModal({ requestType: 'service', selectedItem: service.name })
                        }
                      >
                        Book
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <WhyChooseSection />

      {/* Testimonials */}
      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-header center">
            <span className="eyebrow">Client Insights</span>
            <h2>Trusted by Businesses Across India</h2>
            <p>
              Real feedback from manufacturers and buyers relying on Intellipack machines and after-sales service every day.
            </p>
          </Reveal>

          <div className="grid-3">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal key={t.name} delay={idx * 90} style={{ height: '100%' }}>
                <div className="testimonial-card">
                  <div className="stars" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="testimonial-quote">“{t.quote}”</p>
                  <div className="testimonial-author">
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Direct WhatsApp Order / Service Section */}
      <section className="section" id="order-form">
        <div className="container order-band">
          <Reveal direction="left">
            <span className="eyebrow">Fast WhatsApp Order</span>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 800, marginBottom: '16px' }}>
              Place an Order or Request Service in 30 Seconds
            </h2>
            <p style={{ marginBottom: '22px' }}>
              Choose whether you need a packaging machine, POF shrink film rolls, or service support. Submitting sends your formatted requirement directly to our WhatsApp ({SITE_CONFIG.whatsappDisplay}) so we can reply fast with pricing and availability.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 size={18} />
                Instant pre-filled WhatsApp summary — no repetitive typing
              </li>
              <li>
                <CheckCircle2 size={18} />
                Works for both new orders and maintenance / spare part requests
              </li>
              <li>
                <CheckCircle2 size={18} />
                Preview the exact message before sending
              </li>
              <li>
                <CheckCircle2 size={18} />
                Direct response during {SITE_CONFIG.hours}
              </li>
            </ul>
          </Reveal>

          <Reveal direction="right" delay={100} className="order-card">
            <OrderForm defaultType="order" />
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-header center">
            <span className="eyebrow">FAQ’s</span>
            <h2>Have Any Questions for Us?</h2>
            <p>Quick answers about our packaging machines, food-safe films, customization, and support.</p>
          </Reveal>
          <Reveal delay={80}>
            <FaqAccordion />
          </Reveal>
        </div>
      </section>
    </>
  );
}
