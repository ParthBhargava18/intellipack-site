import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/siteData';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-grid">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span>{item.question}</span>
              <ChevronDown size={18} />
            </button>
            <div className="faq-panel" aria-hidden={!isOpen}>
              <div className="faq-panel-inner">
                <div className="faq-answer">{item.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
