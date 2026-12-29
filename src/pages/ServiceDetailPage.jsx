import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import PageBanner from '../components/PageBanner';

export default function ServiceDetailPage({ onOpenModal }) {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Service not found</h2>
          <p style={{ margin: '12px 0 24px', color: 'var(--text-muted)' }}>
            Please browse our available packaging support services.
          </p>
          <Link to="/services" className="btn btn-primary">
            View All Services
          </Link>
        </div>
      </section>
    );
  }

  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageBanner
        title={service.name}
        subtitle={service.headline}
        crumbs={[
          { label: 'Services', to: '/services' },
          { label: service.name },
        ]}
      />

      <section className="section">
        <div className="container detail-grid">
          <div className="media-tile" style={{ aspectRatio: '4 / 3' }}>
            <img
              src={service.image}
              alt={service.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div>
            <span className="eyebrow">Service Overview</span>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '14px' }}>
              {service.headline}
            </h2>
            <p style={{ marginBottom: '22px' }}>{service.description}</p>

            <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{service.highlightsTitle}</h3>
            <ul className="check-list">
              {service.highlights.map((h) => (
                <li key={h}>
                  <CheckCircle2 size={18} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '30px' }}>
              <button
                type="button"
                className="btn btn-whatsapp"
                onClick={() =>
                  onOpenModal({ requestType: 'service', selectedItem: service.name })
                }
              >
                <MessageCircle size={18} />
                Request This Service on WhatsApp
              </button>
              <Link to="/services" className="btn btn-outline">
                <ArrowLeft size={16} />
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '24px' }}>
            More Services
          </h2>
          <div className="grid-3">
            {others.map((s) => (
              <article key={s.slug} className="card">
                <Link to={`/services/${s.slug}`} className="card-media">
                  <img src={s.image} alt={s.name} />
                </Link>
                <div className="card-body">
                  <h3 className="card-title">{s.name}</h3>
                  <p className="card-text">{s.shortDesc}</p>
                  <Link to={`/services/${s.slug}`} className="btn btn-outline btn-sm">
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
