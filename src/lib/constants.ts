export const SITE = {
  name: 'BT Designer & Bablu Tailor',
  tagline: '40+ Years of Bespoke Tailoring Excellence',
  established: '1983',
  phone: '9009771466',
  whatsapp: '919009771466',
  address: {
    line1: '001, Bablu Designer & Cutpees',
    line2: 'In Front Of Bablu Tailor, Devi Ji Road',
    city: 'Maihar',
    pin: '485771',
    state: 'Madhya Pradesh',
    full: '001, Bablu Designer & Cutpees, In Front Of Bablu Tailor, Devi Ji Road, Maihar, Maihar-485771, Madhya Pradesh',
  },
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.123456789!2d80.7731!3d24.2678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDevi+Ji+Road%2C+Maihar%2C+Madhya+Pradesh+485771!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  socialDescription:
    'Premium bespoke tailoring in Maihar since 1983. Specialising in embroidered blazers, wedding sherwanis & custom designer suits. Visit us on Devi Ji Road, Maihar – Madhya Pradesh.',
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/collections', label: 'Collections' },
  { href: '/order', label: 'Place Order' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/contact', label: 'Contact' },
] as const;

export const WHATSAPP_URL = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

export const CALL_URL = `tel:+${SITE.whatsapp}`;
