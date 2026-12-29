// Shared business facts and navigation. Edit here and every page updates.

export const SITE = {
  name: 'Texas Customs and Accessories',
  tagline: 'Your One Stop Custom Shop',
  url: 'https://texascustomz.com',
  phone: '(979) 778-0626',
  phoneHref: 'tel:+19797780626',
  street: '3907 Elaine Drive',
  city: 'Bryan',
  region: 'TX',
  zip: '77808',
  hours: 'Mon–Fri 8:30am–5:30pm',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=3907+Elaine+Dr+Bryan+TX+77808',
  logo: '/uploads/official-logo-1.webp',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/Texas-Customs-114166938605250/' },
    { label: 'Instagram', href: 'https://www.instagram.com/texascustomz/?hl=en' },
  ],
};

export const QUOTE_HREF = '/request-a-quote/#quote-form';

export type NavLink = { label: string; href: string };

export const TRUCK_SERVICES: NavLink[] = [
  { label: 'Lift Kits & Leveling Kits', href: '/trucks-suvs/#lift-kits-leveling-kits' },
  { label: 'Suspension & Steering Repair', href: '/trucks-suvs/#suspension-steering' },
  { label: 'Re-Gearing & Driveshafts', href: '/trucks-suvs/#regearing-driveshafts' },
  { label: 'Alignments', href: '/trucks-suvs/#alignments' },
  { label: 'Wheels & Tires', href: '/trucks-suvs/#wheels-tires' },
  { label: 'Bumpers, Lighting & Accessories', href: '/trucks-suvs/#bumpers-lighting-accessories' },
  { label: 'Safety Sensor Compatibility', href: '/trucks-suvs/#safety-sensors' },
  { label: 'Fabrication, Welding & Custom Paint', href: '/trucks-suvs/#fabrication-welding-paint-body' },
];

export const RV_SERVICES: NavLink[] = [
  { label: 'Casita & Off-Road Camper Builds', href: '/services/casita-off-road-campers/' },
  { label: 'RV Roof Replacement & Spray-On Roofs', href: '/rvs-trailers/#rv-roof-replacement' },
  { label: 'RV & Motorhome Paint and Body', href: '/rvs-trailers/#rv-paint-and-body' },
  { label: 'RV & Motorhome Fiberglass Repair', href: '/rvs-trailers/#rv-fiberglass-repair' },
  { label: 'RV Insurance Claim Repairs', href: '/rvs-trailers/#rv-insurance-claims' },
  { label: 'Trailer Repairs', href: '/rvs-trailers/#trailer-repairs' },
  { label: 'Flat Tow Setups (Demco, Roadmaster, Blue Ox)', href: '/rvs-trailers/#flat-tow-setups' },
];

/** Links in the "About Us" dropdown */
export const ABOUT_LINKS: NavLink[] = [
  { label: 'About Us', href: '/about/' },
  { label: 'Our Work', href: '/our-work/' },
  { label: 'Reviews', href: '/reviews/' },
];

export const QUICK_LINKS: NavLink[] = [
  { label: 'About Us', href: '/about/' },
  { label: 'Our Work', href: '/our-work/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Contact', href: '/contact/' },
];
