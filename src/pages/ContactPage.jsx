import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import PageBanner from '../components/PageBanner';
import OrderForm from '../components/OrderForm';

export default function ContactPage() {
  const waUrl = buildWhatsAppUrl(
    'Hello Intellipack, I would like to discuss a packaging requirement.'
  );

  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Let’s discuss your packaging needs — send us a WhatsApp order/service request or reach out directly."
        crumbs={[{ label: 'Contact Us' }]}
      />

      <section className="section">
        <div className="container order-band">
          <div>
            <span className="eyebrow">Direct Support</span>
            <h2 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '14px' }}>
              Prefer to Talk Directly?
            </h2>
            <p style={{ marginBottom: '24px' }}>
              Call, email, or message us on WhatsApp during business hours. Our team responds promptly for orders, quotes, spare parts, and technical visits.
            </p>

            <div className="info-list">
              <div className="info-card">
                <span className="info-icon wa">
                  <MessageCircle size={20} />
                </span>
                <div>
                  <h4>WhatsApp Order &amp; Enquiry Desk</h4>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--whatsapp)', fontWeight: 600 }}>
                    {SITE_CONFIG.whatsappDisplay} — Click to Chat
                  </a>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">
                  <Phone size={20} />
                </span>
                <div>
                  <h4>Phone Numbers</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 14px' }}>
                    {SITE_CONFIG.phones.map((p) => (
                      <a key={p.href} href={p.href}>
                        {p.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">
                  <Mail size={20} />
                </span>
                <div>
                  <h4>Email Address</h4>
                  <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">
                  <MapPin size={20} />
                </span>
                <div>
                  <h4>Office Address</h4>
                  <p>{SITE_CONFIG.address}</p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">
                  <Clock size={20} />
                </span>
                <div>
                  <h4>Business Hours</h4>
                  <p>
                    {SITE_CONFIG.hours} • {SITE_CONFIG.sundayHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-card">
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '6px' }}>
              Send Order or Service Request
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
              Submit the form to send a neatly formatted message directly on WhatsApp.
            </p>
            <OrderForm defaultType="order" />
          </div>
        </div>
      </section>
    </>
  );
}
