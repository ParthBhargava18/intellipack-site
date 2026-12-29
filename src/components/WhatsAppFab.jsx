import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';

export default function WhatsAppFab() {
  const url = buildWhatsAppUrl(
    'Hello Intellipack, I have a question regarding an order or packaging service.'
  );
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-fab"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={20} />
      <span>WhatsApp Us</span>
    </a>
  );
}
