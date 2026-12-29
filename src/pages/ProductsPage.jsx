import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import PageBanner from '../components/PageBanner';
import Reveal from '../components/Reveal';

export default function ProductsPage({ onOpenModal }) {
  return (
    <>
      <PageBanner
        title="Our Product Range"
        subtitle="Leading supplier of shrink packaging machines, Polyolefin (POF) films, strapping machines, and sleeve wrappers in India."
        crumbs={[{ label: 'Products' }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Packaging Systems &amp; Materials</span>
            <h2>Built for Speed, Consistency &amp; Long-Term Value</h2>
            <p>
              At Intellipack Shrink Packaging Systems, every machine and film is engineered to help businesses achieve faster operations, reduced downtime, and dependable packaging quality.
            </p>
          </div>

          <div className="grid-2">
            {PRODUCTS.map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 80} style={{ height: '100%' }}>
                <article className="card">
                  <Link to={`/products/${product.slug}`} className="card-media contain" style={{ aspectRatio: '16 / 10' }}>
                    <img src={product.image} alt={product.name} />
                  </Link>
                  <div className="card-body">
                    <h3 className="card-title" style={{ fontSize: '1.25rem' }}>
                      {product.name}
                    </h3>
                    <p className="card-text">{product.description}</p>
                    <div className="tag-row" style={{ marginBottom: '18px' }}>
                      {product.bestSuitedFor.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                    <div className="card-actions">
                      <Link to={`/products/${product.slug}`} className="btn btn-outline btn-sm">
                        View Details &amp; Gallery
                        <ArrowRight size={15} />
                      </Link>
                      <button
                        type="button"
                        className="btn btn-whatsapp btn-sm"
                        onClick={() =>
                          onOpenModal({ requestType: 'order', selectedItem: product.name })
                        }
                      >
                        <MessageCircle size={15} />
                        Order / Get Quote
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
