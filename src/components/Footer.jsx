import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { LOGO_IMAGE, SERVICES } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(
    'Hello Intellipack, I would like a quote for shrink packaging solutions.'
  );

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/">
              <img src={LOGO_IMAGE} alt="Intellipack Shrink Packaging Solutions" />
            </Link>
            <p>
              Trusted packaging solutions provider with {SITE_CONFIG.experienceYears} years of engineering expertise. Innovating shrink packaging systems that power businesses across India.
            </p>
            <div style={{ marginTop: '18px' }}>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={16} />
                Order on WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h4>Useful Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul className="footer-links">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Need Help?</h4>
            <div className="footer-contact-item">
              <Phone size={16} />
              <div>
                <a href={SITE_CONFIG.primaryPhoneHref}>{SITE_CONFIG.primaryPhone}</a>
              </div>
            </div>
            <div className="footer-contact-item">
              <MessageCircle size={16} style={{ color: '#4ade80' }} />
              <div>
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {SITE_CONFIG.whatsappDisplay}
                </a>
              </div>
            </div>
            <div className="footer-contact-item">
              <Mail size={16} />
              <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>
            </div>
            <div className="footer-contact-item">
              <MapPin size={16} />
              <span>{SITE_CONFIG.address}</span>
            </div>
            <div className="footer-contact-item">
              <Clock size={16} />
              <span>
                {SITE_CONFIG.hours}
                <br />
                {SITE_CONFIG.sundayHours}
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{`© ${year} ${SITE_CONFIG.brandFullName}. All rights reserved.`}</span>
          <span>Serving Food, Pharma, FMCG, Logistics &amp; Industrial Packaging</span>
        </div>
      </div>
    </footer>
  );
}
