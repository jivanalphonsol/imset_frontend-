// Verified against https://imset.co.in/ — update here and it flows through the whole site.
export const site = {
  name: 'IMSET',
  tagline: 'Biosafety cabinets & laboratory equipment',
  url: 'https://imset.co.in',
  phone: '+91 93200 59699',
  phoneHref: 'tel:+919320059699',
  whatsappHref: 'https://api.whatsapp.com/send?phone=919320059699',
  salesEmail: 'marketing.imset@gmail.com',
  secondaryEmail: 'imset.in@gmail.com',
  // The live site shows one address only; confirm it is the official registered one.
  address: 'IMSET House, Grand Square, Behind Bhakti Park, Anand Nagar, Ghodbunder Road, Thane (W) - 400 615',
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('IMSET House, Grand Square, Behind Bhakti Park, Anand Nagar, Ghodbunder Road, Thane (W) 400615'),
  facebook: 'https://www.facebook.com/imsetIndia',
  instagram: 'https://instagram.com/imsetbiosafetycabinet',
  // Claims taken from the existing website. Confirm before publishing.
  certifications: ['ISO 9001:2015', 'CE', 'GMP'],
  stats: [
    { value: '5,500+', label: 'Biosafety cabinet installations' },
    { value: '4,000+', label: ' service/client support' },
    { value: '450+', label: 'Happiest Clients' },
  ],
};
