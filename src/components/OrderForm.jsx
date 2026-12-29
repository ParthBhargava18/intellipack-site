import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  MessageCircle,
  Package,
  Wrench,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatOrderWhatsAppMessage,
} from '../config/siteConfig';
import { PRODUCTS, SERVICES } from '../data/siteData';

export default function OrderForm({
  defaultType = 'order',
  defaultItem = '',
  compact = false,
}) {
  const [requestType, setRequestType] = useState(defaultType);
  const [item, setItem] = useState(
    defaultItem || (defaultType === 'order' ? PRODUCTS[0].name : SERVICES[0].name)
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [quantity, setQuantity] = useState('');
  const [machineInfo, setMachineInfo] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setRequestType(defaultType);
    if (defaultItem) {
      setItem(defaultItem);
    } else {
      setItem(defaultType === 'order' ? PRODUCTS[0].name : SERVICES[0].name);
    }
    setSubmitted(null);
  }, [defaultType, defaultItem]);

  const options = requestType === 'order' ? PRODUCTS : SERVICES;
  const selectedProduct =
    requestType === 'order' ? PRODUCTS.find((p) => p.name === item) : null;

  function switchType(type) {
    setRequestType(type);
    setItem(type === 'order' ? PRODUCTS[0].name : SERVICES[0].name);
    setErrors({});
    setSubmitted(null);
  }

  function getPayload() {
    return {
      requestType,
      name,
      phone,
      email,
      company,
      item,
      quantity,
      machineInfo,
      message,
    };
  }

  function validate() {
    const next = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Enter a valid 10-digit phone number.';
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!item) next.item = 'Please choose an option.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const text = formatOrderWhatsAppMessage(getPayload());
    const url = buildWhatsAppUrl(text);
    setSubmitted({ text, url });
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  async function handleCopy(text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const previewText = formatOrderWhatsAppMessage({
    ...getPayload(),
    name: name || 'Your Name',
    phone: phone || 'XXXXXXXXXX',
  });

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="segmented" role="tablist" aria-label="Request Type">
        <button
          type="button"
          role="tab"
          aria-selected={requestType === 'order'}
          className={`segmented-btn ${requestType === 'order' ? 'active' : ''}`}
          onClick={() => switchType('order')}
        >
          <Package size={16} />
          Product Order / Quote
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={requestType === 'service'}
          className={`segmented-btn ${requestType === 'service' ? 'active' : ''}`}
          onClick={() => switchType('service')}
        >
          <Wrench size={16} />
          Service Request
        </button>
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor={`name-${compact ? 'c' : 'm'}`}>
            Full Name<span className="req">*</span>
          </label>
          <input
            id={`name-${compact ? 'c' : 'm'}`}
            type="text"
            placeholder="e.g. Rajesh Kumar"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor={`phone-${compact ? 'c' : 'm'}`}>
            Phone / WhatsApp<span className="req">*</span>
          </label>
          <input
            id={`phone-${compact ? 'c' : 'm'}`}
            type="tel"
            placeholder="10-digit mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>

        <div className="field">
          <label htmlFor={`email-${compact ? 'c' : 'm'}`}>Email (optional)</label>
          <input
            id={`email-${compact ? 'c' : 'm'}`}
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor={`company-${compact ? 'c' : 'm'}`}>Company / City</label>
          <input
            id={`company-${compact ? 'c' : 'm'}`}
            type="text"
            placeholder="e.g. ABC Foods, Ghaziabad"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <div className="field full">
          <label htmlFor={`item-${compact ? 'c' : 'm'}`}>
            {requestType === 'order' ? 'Select Product' : 'Select Service'}
            <span className="req">*</span>
          </label>
          <select
            id={`item-${compact ? 'c' : 'm'}`}
            value={item}
            onChange={(e) => setItem(e.target.value)}
          >
            {options.map((opt) => (
              <option key={opt.slug} value={opt.name}>
                {opt.name}
              </option>
            ))}
            <option value={requestType === 'order' ? 'Custom Packaging Line / Multiple Items' : 'General Technical Support'}>
              {requestType === 'order'
                ? 'Custom Packaging Line / Multiple Items'
                : 'General Technical Support'}
            </option>
          </select>
          {errors.item && <span className="field-error">{errors.item}</span>}
        </div>

        {requestType === 'order' ? (
          <div className="field full">
            <label htmlFor={`qty-${compact ? 'c' : 'm'}`}>
              Quantity / Roll Size / Capacity
            </label>
            <input
              id={`qty-${compact ? 'c' : 'm'}`}
              type="text"
              placeholder={selectedProduct?.qtyPlaceholder || 'e.g. 2 machines or 20 film rolls'}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
        ) : (
          <div className="field full">
            <label htmlFor={`machine-${compact ? 'c' : 'm'}`}>
              Machine Model / Issue Summary
            </label>
            <input
              id={`machine-${compact ? 'c' : 'm'}`}
              type="text"
              placeholder="e.g. Semi-auto tunnel heater replacement or AMC visit"
              value={machineInfo}
              onChange={(e) => setMachineInfo(e.target.value)}
            />
          </div>
        )}

        <div className="field full">
          <label htmlFor={`msg-${compact ? 'c' : 'm'}`}>Additional Details</label>
          <textarea
            id={`msg-${compact ? 'c' : 'm'}`}
            rows={compact ? 2 : 3}
            placeholder={
              requestType === 'order'
                ? 'Product dimensions, film width/thickness, or delivery timeline...'
                : 'Preferred visit date, urgency, or spare parts needed...'
            }
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </div>

      <div className="form-footer">
        <button type="submit" className="btn btn-whatsapp">
          <MessageCircle size={18} />
          Send {requestType === 'order' ? 'Order Request' : 'Service Request'} on WhatsApp
        </button>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <span className="form-hint">
            Opens WhatsApp directly to {SITE_CONFIG.whatsappDisplay}
          </span>
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--teal)',
              fontWeight: 600,
              fontSize: '0.82rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: 0,
            }}
          >
            {showPreview ? <EyeOff size={14} /> : <Eye size={14} />}
            {showPreview ? 'Hide message preview' : 'Preview WhatsApp message'}
          </button>
        </div>

        {showPreview && (
          <div className="preview-box">
            <strong style={{ fontSize: '0.82rem', color: '#166534' }}>
              WhatsApp Message Preview
            </strong>
            <pre>{previewText}</pre>
          </div>
        )}

        {submitted && (
          <div className="success-banner" role="status">
            <strong>
              <CheckCircle2 size={18} />
              Ready to send on WhatsApp!
            </strong>
            <p style={{ fontSize: '0.88rem', color: '#14532d' }}>
              If WhatsApp didn’t open automatically (popup blocked), use the button below to launch it with your pre-filled details.
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <a
                href={submitted.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <ExternalLink size={15} />
                Open WhatsApp Now
              </a>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => handleCopy(submitted.text)}
              >
                <Copy size={15} />
                {copied ? 'Copied!' : 'Copy Message'}
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
