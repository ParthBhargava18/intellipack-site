import React from 'react';
import { MessageCircle, Target, Compass } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  ABOUT_IMAGE_PRIMARY,
  ABOUT_IMAGE_SECONDARY,
  ABOUT_IMAGE_VISION,
} from '../data/siteData';
import PageBanner from '../components/PageBanner';
import WhyChooseSection from '../components/WhyChooseSection';

export default function AboutPage({ onOpenModal }) {
  return (
    <>
      <PageBanner
        title="About Intellipack"
        subtitle={`Delivering smart shrink packaging solutions since ${SITE_CONFIG.foundedYear}.`}
        crumbs={[{ label: 'About Us' }]}
      />

      <section className="section">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">Our Story</span>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', fontWeight: 800, marginBottom: '16px' }}>
              Trusted Leader in Shrink Packaging Across India
            </h2>
            <p style={{ marginBottom: '14px' }}>
              Founded in {SITE_CONFIG.foundedYear}, {SITE_CONFIG.brandFullName} has established itself as a trusted leader in the packaging industry, providing complete shrink packaging solutions for businesses across India.
            </p>
            <p style={{ marginBottom: '14px' }}>
              With a team of engineers bringing over {SITE_CONFIG.experienceYears} years of industry experience, we specialize in designing, manufacturing, and supplying shrink packaging machines and materials that are reliable, efficient, and built to last.
            </p>
            <p>
              Our product line includes Shrink Wrapping Machines, Polyolefin Shrink Films, Strapping Machines, and Sleeve Wrappers — engineered to help manufacturers enhance productivity, reduce packaging costs, and maintain consistent quality standards.
            </p>
          </div>

          <div className="media-collage">
            <div className="media-tile">
              <img src={ABOUT_IMAGE_PRIMARY} alt="Intellipack engineering" />
            </div>
            <div className="media-tile tall">
              <img src={ABOUT_IMAGE_SECONDARY} alt="Intellipack packaging line" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container grid-2">
          <div className="testimonial-card">
            <span className="info-icon" style={{ marginBottom: '16px' }}>
              <Compass size={22} />
            </span>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>Our Vision</h3>
            <p style={{ marginBottom: '10px' }}>
              To be recognized as India’s most customer-centric packaging solutions provider, consistently exceeding expectations through innovation, service excellence, and sustainable solutions.
            </p>
            <p style={{ color: 'var(--text-muted)' }}>
              We envision a future where every business, regardless of scale, has access to world-class packaging systems that optimize performance and minimize waste.
            </p>
          </div>

          <div className="testimonial-card">
            <span className="info-icon" style={{ marginBottom: '16px' }}>
              <Target size={22} />
            </span>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>Our Mission</h3>
            <p style={{ marginBottom: '10px' }}>
              To deliver innovative, cost-effective, and reliable packaging solutions that help businesses improve efficiency, reduce downtime, and achieve customer delight.
            </p>
            <p style={{ color: 'var(--text-muted)' }}>
              At Intellipack, our mission goes beyond supplying machines — we build long-term partnerships driven by dependable technology and responsive service.
            </p>
          </div>
        </div>
      </section>

      <WhyChooseSection />

      <section className="section">
        <div className="container split-grid">
          <div className="media-tile">
            <img
              src={ABOUT_IMAGE_VISION}
              alt="Partner with Intellipack"
              style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
            />
          </div>
          <div>
            <span className="eyebrow">We Grow When Our Customers Succeed</span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '14px' }}>
              Partner with Intellipack
            </h2>
            <p style={{ marginBottom: '24px' }}>
              From food and pharmaceuticals to logistics and industrial manufacturing, Intellipack Shrink Packaging Systems is the preferred partner for businesses seeking efficiency, quality, and reliability in every package.
            </p>
            <button
              type="button"
              className="btn btn-whatsapp"
              onClick={() => onOpenModal({ requestType: 'order', selectedItem: '' })}
            >
              <MessageCircle size={18} />
              Start an Order or Enquiry
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
