import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import PageBanner from '../components/PageBanner';

export default function ProductDetailPage({ onOpenModal }) {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setActiveImg(0);
  }, [slug]);

  if (!product) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Product not found</h2>
          <p style={{ margin: '12px 0 24px', color: 'var(--text-muted)' }}>
            Please browse our available packaging machines and films.
          </p>
          <Link to="/products" className="btn btn-primary">
            View All Products
          </Link>
        </div>
      </section>
    );
  }

  const currentImage = product.gallery[activeImg] || product.gallery[0];
  const others = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <>
      <PageBanner
        title={product.name}
        subtitle={product.headline}
        crumbs={[
          { label: 'Products', to: '/products' },
          { label: product.name },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div>
              <div className="gallery-main">
                <img src={currentImage.src} alt={currentImage.label} />
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '8px', textAlign: 'center' }}>
                {currentImage.label}
              </p>
              {product.gallery.length > 1 && (
                <div className="gallery-thumbs">
                  {product.gallery.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      className={`gallery-thumb ${i === activeImg ? 'active' : ''}`}
                      onClick={() => setActiveImg(i)}
                      aria-label={`View ${img.label}`}
                    >
                      <img src={img.src} alt={img.label} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <span className="eyebrow">Product Specifications</span>
              <h2 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '14px' }}>
                {product.headline}
              </h2>
              <p style={{ marginBottom: '22px' }}>{product.description}</p>

              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Key Features</h3>
              <ul className="check-list">
                {product.features.map((feat) => (
                  <li key={feat}>
                    <CheckCircle2 size={18} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '26px' }}>
                Best Suited For
              </h3>
              <div className="tag-row">
                {product.bestSuitedFor.map((item) => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '30px' }}>
                <button
                  type="button"
                  className="btn btn-whatsapp"
                  onClick={() =>
                    onOpenModal({ requestType: 'order', selectedItem: product.name })
                  }
                >
                  <MessageCircle size={18} />
                  Order / Get Quote on WhatsApp
                </button>
                <Link to="/products" className="btn btn-outline">
                  <ArrowLeft size={16} />
                  All Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '24px' }}>
            Explore Other Products
          </h2>
          <div className="grid-3">
            {others.map((p) => (
              <article key={p.slug} className="card">
                <Link to={`/products/${p.slug}`} className="card-media contain">
                  <img src={p.image} alt={p.name} />
                </Link>
                <div className="card-body">
                  <h3 className="card-title">{p.name}</h3>
                  <p className="card-text">{p.shortDesc}</p>
                  <Link to={`/products/${p.slug}`} className="btn btn-outline btn-sm">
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
