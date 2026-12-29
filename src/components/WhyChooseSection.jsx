import React from 'react';
import { Award, Globe, Headphones, Layers, Sliders } from 'lucide-react';
import { WHY_CHOOSE } from '../data/siteData';
import Reveal from './Reveal';

const ICON_MAP = {
  Award,
  Layers,
  Globe,
  Headphones,
  Sliders,
};

export default function WhyChooseSection() {
  return (
    <section className="section section-dark">
      <div className="container">
        <Reveal className="section-header center">
          <span className="eyebrow eyebrow-dark">Why Choose Intellipack</span>
          <h2>Delivering Reliability. Ensuring Quality. Building Trust.</h2>
          <p>
            Proven engineering, full lifecycle support, and adaptable systems built to fit your production goals — from prototype to high-volume runs.
          </p>
        </Reveal>

        <div className="why-grid">
          {WHY_CHOOSE.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Award;
            return (
              <Reveal key={item.title} delay={idx * 70} style={{ height: '100%' }}>
                <div className="why-card" style={{ height: '100%' }}>
                  <span className="why-icon">
                    <Icon size={22} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
