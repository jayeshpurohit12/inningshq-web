export const BUSINESS = {
  legalName: 'INNINGS HQ',
  brandName: 'Innings HQ',
  entityType: 'Sole Proprietorship',
  proprietor: 'Jayesh Purohit',
  udyamNumber: 'UDYAM-MP-37-0079537',
  email: 'Jayesh.purohit.yt@gmail.com',
  phoneDisplay: '+91 7354360460',
  phoneHref: 'tel:+917354360460',
  streetAddress: '75, Sakhawal Nagar',
  city: 'Ratlam',
  state: 'Madhya Pradesh',
  postalCode: '457001',
  country: 'India',
  fullAddress: '75, Sakhawal Nagar, Ratlam, Madhya Pradesh 457001, India',
  domain: 'https://inningshq.sbs',
  lastUpdated: 'December 30, 2026',
  year: 2026,
  nicActivity: 'Computer programming & mobile software services',
} as const;

export const SITE_LINKS = [
  { label: 'Overview', to: '/' },
  { label: 'Showcase', to: '/#showcase' },
  { label: 'Features', to: '/#features' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Contact', to: '/contact' },
] as const;

export const DELETION_MAILTO =
  `mailto:${BUSINESS.email}?subject=Account%20Deletion%20Request%20-%20INNINGS%20HQ`;

export const SUPPORT_MAILTO =
  `mailto:${BUSINESS.email}?subject=INNINGS%20HQ%20Support%20Inquiry`;
