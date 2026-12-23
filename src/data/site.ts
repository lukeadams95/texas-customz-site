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
  { label: 'Lift Kits & Leveling Kits', href: '/services/lift-kits-leveling-kits/' },
  { label: 'Suspension & Steering Repair', href: '/services/suspension-steering/' },
  { label: 'Re-Gearing & Driveshafts', href: '/services/regearing-driveshafts/' },
  { label: 'Alignments', href: '/services/alignments/' },
  { label: 'Wheels & Tires', href: '/services/wheels-tires/' },
  { label: 'Bumpers, Lighting & Accessories', href: '/services/bumpers-lighting-accessories/' },
  { label: 'Safety Sensor Compatibility', href: '/services/safety-sensors/' },
  { label: 'Fabrication, Welding, Paint & Body', href: '/services/fabrication-welding-paint-body/' },
];

export const RV_SERVICES: NavLink[] = [
  { label: 'Casita & Off-Road Camper Builds', href: '/services/casita-off-road-campers/' },
  { label: 'RV Roof Replacement & Spray-On Roofs', href: '/services/rv-roof-replacement/' },
  { label: 'RV & Motorhome Paint and Body', href: '/services/rv-paint-and-body/' },
  { label: 'RV & Motorhome Fiberglass Repair', href: '/services/rv-fiberglass-repair/' },
  { label: 'RV Insurance Claim Repairs', href: '/services/rv-insurance-claims/' },
  { label: 'Trailer Repairs', href: '/services/trailer-repairs/' },
  { label: 'Flat Tow Setups (Demco, Roadmaster, Blue Ox)', href: '/services/flat-tow-setups/' },
];

/** Top-level nav items after the two service dropdowns. `key` matches a page's `active` prop. */
export const NAV_LINKS: (NavLink & { key: string })[] = [
  { key: 'casitas', label: 'Casitas', href: '/services/casita-off-road-campers/' },
  { key: 'work', label: 'Our Work', href: '/our-work/' },
  { key: 'about', label: 'About Us', href: '/about/' },
  { key: 'reviews', label: 'Reviews', href: '/reviews/' },
  { key: 'faq', label: 'FAQ', href: '/faq/' },
  { key: 'contact', label: 'Contact', href: '/contact/' },
];

export const QUICK_LINKS: NavLink[] = [
  { label: 'About Us', href: '/about/' },
  { label: 'Our Work', href: '/our-work/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Contact', href: '/contact/' },
];
