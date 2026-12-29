import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Wrench } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';

export default function ServicesPage({ onOpenModal }) {
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Complete packaging support from consultation and system integration to maintenance, spare parts, and customization."
        crumbs={[{ label: 'Services' }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Lifecycle Support</span>
            <h2>End-to-End Engineering Support Across India</h2>
            <p>
              At Intellipack Shrink Packaging Systems, we do more than supply machines — we partner with you to maximize uptime, optimize output, and keep your line running strong.
            </p>
          </div>

          <div className="grid-2">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 80} style={{ height: '100%' }}>
                <article className="card">
                  <Link to={`/services/${service.slug}`} className="card-media" style={{ aspectRatio: '16 / 10' }}>
                    <img src={service.image} alt={service.name} />
                  </Link>
                  <div className="card-body">
                    <h3 className="card-title" style={{ fontSize: '1.25rem' }}>
                      {service.name}
                    </h3>
                    <p className="card-text">{service.description}</p>
                    <div className="card-actions">
                      <Link to={`/services/${service.slug}`} className="btn btn-outline btn-sm">
                        View Details
                        <ArrowRight size={15} />
                      </Link>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() =>
                          onOpenModal({ requestType: 'service', selectedItem: service.name })
                        }
                      >
                        <Wrench size={15} />
                        Request Service
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
