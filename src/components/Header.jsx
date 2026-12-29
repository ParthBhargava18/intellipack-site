import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { LOGO_IMAGE, PRODUCTS, SERVICES } from '../data/siteData';

export default function Header({ onOpenModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const quickWaUrl = buildWhatsAppUrl(
    'Hello Intellipack, I would like to enquire about your packaging machines / shrink films.'
  );

  function closeMobile() {
    setMobileOpen(false);
  }

  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>Trusted Shrink Packaging Partner Across India Since {SITE_CONFIG.foundedYear}</span>
          <div className="top-strip-links">
            <a href={SITE_CONFIG.primaryPhoneHref} className="top-strip-link">
              <Phone size={13} />
              {SITE_CONFIG.primaryPhone}
            </a>
            <a href={SITE_CONFIG.emailHref} className="top-strip-link">
              <Mail size={13} />
              {SITE_CONFIG.email}
            </a>
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="top-strip-link"
              style={{ color: '#4ade80', fontWeight: 600 }}
            >
              <MessageCircle size={13} />
              WhatsApp: {SITE_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="container header-inner">
        <Link to="/" className="brand-logo" onClick={closeMobile} aria-label="Intellipack Home">
          <img src={LOGO_IMAGE} alt="Intellipack Shrink Packaging Solutions" />
        </Link>

        <nav className="nav-desktop" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>

          <div className="nav-item">
            <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Products <ChevronDown size={15} />
            </NavLink>
            <div className="dropdown-panel">
              {PRODUCTS.map((p) => (
                <Link key={p.slug} to={`/products/${p.slug}`} className="dropdown-link">
                  <strong>{p.name}</strong>
                  <span>{p.shortDesc}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="nav-item">
            <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Services <ChevronDown size={15} />
            </NavLink>
            <div className="dropdown-panel">
              {SERVICES.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="dropdown-link">
                  <strong>{s.name}</strong>
                  <span>{s.shortDesc}</span>
                </Link>
              ))}
            </div>
          </div>

          <NavLink to="/about-us" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            About Us
          </NavLink>
          <NavLink to="/contact-us" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Contact
          </NavLink>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onOpenModal({ requestType: 'order', selectedItem: '' })}
          >
            Order / Enquire
          </button>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-nav-group">
          <Link to="/" className="mobile-nav-link" onClick={closeMobile}>
            Home
          </Link>
        </div>
        <div className="mobile-nav-group">
          <Link to="/products" className="mobile-nav-link" onClick={closeMobile}>
            Products
          </Link>
          <div className="mobile-sublinks">
            {PRODUCTS.map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                className="mobile-sublink"
                onClick={closeMobile}
              >
                {p.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="mobile-nav-group">
          <Link to="/services" className="mobile-nav-link" onClick={closeMobile}>
            Services
          </Link>
          <div className="mobile-sublinks">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="mobile-sublink"
                onClick={closeMobile}
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="mobile-nav-group">
          <Link to="/about-us" className="mobile-nav-link" onClick={closeMobile}>
            About Us
          </Link>
          <Link to="/contact-us" className="mobile-nav-link" onClick={closeMobile}>
            Contact Us
          </Link>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              closeMobile();
              onOpenModal({ requestType: 'order', selectedItem: '' });
            }}
          >
            Order / Enquire Now
          </button>
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
