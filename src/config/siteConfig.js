/**
 * Central site configuration.
 * Change `whatsappNumber` below (country code + number, digits only)
 * to switch where all order/service WhatsApp messages are delivered.
 */
export const SITE_CONFIG = {
  brandName: 'Intellipack',
  brandFullName: 'Intellipack Shrink Packaging Systems',
  tagline: 'Shrink Packaging Solutions',
  foundedYear: 2013,
  experienceYears: '28+',

  // WhatsApp target for order & service enquiry forms (digits only with country code)
  whatsappNumber: '917011327665',
  whatsappDisplay: '+91-7011327665',

  // Business contact details
  primaryPhone: '+91-7011327665',
  primaryPhoneHref: 'tel:+917011327665',
  phones: [
    { label: '+91-7011327665', href: 'tel:+917011327665' },
    { label: '+91-9311119770', href: 'tel:+919311119770' },
    { label: '+91-7306291240', href: 'tel:+917306291240' },
  ],
  email: 'intellipackshrink@gmail.com',
  emailHref: 'mailto:intellipackshrink@gmail.com',
  address: 'MM-6, FF-1, DLF Ankur Vihar, Ghaziabad, Uttar Pradesh 201102',
  hours: 'Mon – Sat: 09:00 AM – 08:00 PM',
  sundayHours: 'Sunday: Closed',
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatOrderWhatsAppMessage(form) {
  const isOrder = form.requestType === 'order';
  const heading = isOrder
    ? '*NEW PRODUCT ORDER / QUOTE REQUEST*'
    : '*NEW SERVICE / SUPPORT REQUEST*';
  const dateStr = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const lines = [
    heading,
    `Source: Intellipack Website`,
    `Time: ${dateStr}`,
    `────────────────────`,
    `*Customer:* ${form.name.trim()}`,
    `*Phone:* ${form.phone.trim()}`,
  ];

  if (form.email?.trim()) {
    lines.push(`*Email:* ${form.email.trim()}`);
  }
  if (form.company?.trim()) {
    lines.push(`*Company / City:* ${form.company.trim()}`);
  }

  lines.push(`*${isOrder ? 'Product' : 'Service'}:* ${form.item}`);

  if (isOrder && form.quantity?.trim()) {
    lines.push(`*Qty / Requirement:* ${form.quantity.trim()}`);
  }
  if (!isOrder && form.machineInfo?.trim()) {
    lines.push(`*Machine / Issue:* ${form.machineInfo.trim()}`);
  }
  if (form.message?.trim()) {
    lines.push(`*Details:* ${form.message.trim()}`);
  }

  lines.push(`────────────────────`);
  lines.push(`Please share pricing and next steps.`);
  return lines.join('\n');
}
