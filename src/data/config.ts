export const STUDIO_CONFIG = {
  businessName: 'JAY BHADRA PHOTOGRAPHY',
  businessNameMr: 'जय भद्रा फोटोग्राफी',
  owner: 'Anurag Jadhav',
  ownerMr: 'अनुराग जाधव',
  phoneDisplay: '9226857190',
  whatsappDisplay: '+91 9226857190',
  telHref: 'tel:+919226857190',
  whatsappNumber: '919226857190',
  whatsappUrl: 'https://wa.me/919226857190',
  // Editable: add when provided by studio owner
  instagramUrl: '',
  locationEn: '',
  locationMr: '',
};

export const GMC_CONFIG = {
  name: 'Gadekar Market Complex',
  initiative: 'GADEKAR MARKET COMPLEX – DIGITAL KRANTI',
  url: 'https://gadekarmarketcomplex.app/',
};

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
