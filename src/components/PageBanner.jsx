import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { PAGE_BANNER_BG } from '../data/siteData';

export default function PageBanner({ title, subtitle, crumbs = [] }) {
  return (
    <section className="page-banner">
      <img src={PAGE_BANNER_BG} alt="" className="page-banner-bg" />
      <div className="container page-banner-inner">
        {crumbs.length > 0 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((c, idx) => (
              <React.Fragment key={c.label}>
                <ChevronRight size={14} />
                {c.to && idx < crumbs.length - 1 ? (
                  <Link to={c.to}>{c.label}</Link>
                ) : (
                  <span>{c.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
