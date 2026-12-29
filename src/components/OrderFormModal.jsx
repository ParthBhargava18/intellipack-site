import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import OrderForm from './OrderForm';

export default function OrderFormModal({ isOpen, onClose, requestType, selectedItem }) {
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 id="order-modal-title">Send Order or Service Request</h3>
            <p>Fill in the quick form below — your details open straight in WhatsApp.</p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          <OrderForm
            defaultType={requestType || 'order'}
            defaultItem={selectedItem || ''}
            compact
          />
        </div>
      </div>
    </div>
  );
}
