// Casita & off-road camper builds: every price and option on
// /services/casita-off-road-campers/ comes from this file.

export const CASITA_HREF = '/services/casita-off-road-campers/';

/** Quote link that pre-selects the vehicle and service and names the build in Project Details. */
export const casitaQuote = (build?: string) =>
  `/request-a-quote/?vehicle=Trailer&service=casita${build ? `&build=${build}` : ''}#quote-form`;

export const STOCK_UPGRADE = {
  price: '$5,500',
  features: [
    '5,200 lb torsion axle upgrade',
    'Steel wheels and trailer tires',
    'Keeps your stock chassis',
    'Option to add 2" to 4" of lift',
  ],
};

export const ROAMER_BUILDS = [
  {
    key: 'roamer-axle',
    name: 'Full Chassis + 5,200 lb Axle',
    price: '$10,925',
    text: 'Our full chassis with a 5,200 lb torsion axle. The simplest way to get the stronger frame.',
    note: 'Bilstein or Fox shocks can be added to this one.',
  },
  {
    key: 'roamer-timbren',
    name: 'Full Chassis + Timbren Axle-Less',
    price: '$11,500',
    text: 'Timbren Axle-Less springs let each wheel move on its own, with no axle tube running underneath to catch on rocks and ruts.',
    note: 'More clearance under the middle of the camper.',
  },
  {
    key: 'roamer-air',
    name: 'Full Chassis + Air Ride',
    price: '$13,500',
    text: 'Air springs carry the camper instead of rubber or steel, to soften rough roads for the trailer and everything inside it.',
    note: 'The top suspension option we offer.',
  },
];

export const ROAMER_ALL = [
  'Full subchassis, much stronger than factory',
  '4" of lift from the chassis alone',
  '2" receiver hitch at no extra charge',
  'Ready for a rear deck and high-clearance jacks',
];

type Row = { name: string; detail?: string; price: string };
export const PARTS: { title: string; note: string; rows: Row[] }[] = [
  {
    title: 'Wheels',
    note: 'Average prices, per wheel. Two wheels minimum. 16" trailer or 17" truck sizes.',
    rows: [
      { name: '16" steel trailer wheels', detail: 'Bullet hole or mod style, in white, black or silver', price: '$75' },
      { name: 'Steel off-road truck wheels', price: '$140' },
      { name: '16" aluminum trailer wheels', price: '$220' },
      { name: 'Aluminum off-road truck wheels', price: '$280' },
      { name: 'Specific custom wheels', detail: 'Such as Pro Comp or Method Race Wheels', price: 'Quoted' },
    ],
  },
  {
    title: 'Tires',
    note: 'Per tire. Prices can change with the market.',
    rows: [
      { name: 'Standard trailer tire', detail: 'ST235/80R16', price: '$175' },
      { name: 'Toyo A/T III all-terrain', detail: 'Light truck radial, LT265/75R16', price: '$280' },
    ],
  },
  {
    title: 'Shocks',
    note: 'For the 5,200 lb torsion axle. You need the bracket kit plus two shocks.',
    rows: [
      { name: 'Bracket kit', detail: 'Welded to the chassis', price: '$375' },
      { name: 'Bilstein 5100', price: '$115 each' },
      { name: 'Fox 2.0', price: '$179 each' },
    ],
  },
];

export const ACCESSORIES: {
  title: string; image?: string; alt?: string; pos?: string; needsChassis?: boolean; text: string; rows: Row[]; colorLink?: boolean;
}[] = [
  {
    title: 'Propane Cabinet',
    image: '/uploads/work/20210424-114038.webp',
    alt: 'Black propane cabinet holding two tanks on a Casita tongue',
    text: 'Covers and protects your tanks. Comes in gloss white, gloss black or satin.',
    rows: [
      { name: 'Steel', price: '$1,295' },
      { name: 'Aluminum', price: '$1,495' },
      { name: 'Custom or powder coat color', price: '+$99' },
    ],
    colorLink: true,
  },
  {
    title: 'Rear Deck',
    image: '/uploads/work/20220624-184617.webp',
    alt: 'Diamond tread rear deck on a Casita with a spare tire',
    pos: 'center 62%',
    needsChassis: true,
    text: 'Room for gear off the back, with a diamond tread or smooth plate top.',
    rows: [
      { name: 'Rectangular, 24" x 60"', price: '$1,495' },
      { name: 'Contoured to the camper', price: '$2,495' },
    ],
  },
  {
    title: 'High-Clearance Scissor Jacks',
    image: '/uploads/work/20210424-114123.webp',
    alt: 'Scissor jack tucked up against the frame of a Casita',
    needsChassis: true,
    text: 'Leveling jacks that tuck up against the frame, out of the way of the trail.',
    rows: [{ name: 'High-clearance scissor jacks', price: '$495' }],
  },
  {
    title: 'Lower Front Spray-On Bedliner',
    image: '/uploads/work/20210412-181722.webp',
    alt: 'Black spray-on bedliner on the lower front of a Casita',
    text: 'Protects the fiberglass from rock chips. Black, silver or saddle tan metallic.',
    rows: [
      { name: 'Standard colors', price: '$1,295' },
      { name: 'Custom color, with UV topcoat', price: '+$250' },
    ],
  },
  {
    title: 'Armored LED Marker Lights',
    image: '/uploads/work/20210424-114243.webp',
    alt: 'Amber LED marker light in a metal guard on a Casita',
    text: 'LED marker lights behind metal guards. Prices include parts and labor.',
    rows: [
      { name: 'Front only, set of 2', price: '$218.99' },
      { name: 'Front and rear, set of 4', price: '$437.99' },
    ],
  },
  {
    title: 'Hitch & Generator Rack',
    image: '/uploads/work/20191201-151344.webp',
    alt: 'Casita tongue carrying a generator above two propane tanks',
    pos: 'center 55%',
    text: 'Carry bikes, cargo and power with you. Photo shows a generator strapped on top of a propane cabinet.',
    rows: [
      { name: '2" receiver hitch, stock chassis', price: '$439.95' },
      { name: '2" receiver hitch, full chassis', price: 'No charge' },
      { name: 'Stromberg CC-255 generator rack', price: '$326.33' },
    ],
  },
];

export const MORE_OPTIONS = [
  'Solar panels', 'LED interior lights', 'LED porch and exterior lights', 'Rigid scene lighting', 'Rock lights',
  'Aluminum skid plates', 'Underbody insulation', 'Self-composting toilet', 'Special requests',
];

export const CASITA_FAQS = [
  {
    q: 'What does it cost to take my Casita off-road?',
    a: 'The Roamer starts at $10,925 for a full chassis with a 5,200 lb axle. With Timbren Axle-Less springs it is $11,500, and with air ride it is $13,500. If you mostly stay on pavement and want a better axle, wheels and tires, the Stock Upgrade starts at $5,500.',
  },
  {
    q: 'Which build is right for me?',
    a: 'If you camp at regular campgrounds and want a stronger axle, go with the Stock Upgrade. If you want to reach secluded spots on rough roads in the mountains or desert, go with The Roamer, because the factory chassis is the weak point out there.',
  },
  {
    q: 'Why replace the chassis instead of just lifting it?',
    a: 'The factory chassis is light, and it flexes. Lift alone does not fix that. Our full chassis takes the flex out, adds 4" of lift by itself, and gives the off-road suspension something solid to mount to.',
  },
  {
    q: 'How much lift can I get?',
    a: 'The full chassis adds 4" by itself. On a stock chassis, the Stock Upgrade can be set up with 2" to 4" of lift.',
  },
  {
    q: 'Will a lifted torsion axle ride differently?',
    a: 'It can. When the lift comes from changing the start angle of the torsion axle, we have found the ride gets bouncier. If you want both lift and a good ride, the full chassis is the better way to get there.',
  },
  {
    q: 'What is the difference between torsion, Timbren and air ride?',
    a: 'A torsion axle uses rubber inside the axle tube and is the simplest and lowest-cost option. Timbren Axle-Less springs bolt to each side of the frame, so there is no axle tube hanging underneath. Air ride uses air springs and is our top option.',
  },
  {
    q: 'Are wheels and tires included?',
    a: 'The Stock Upgrade comes with steel wheels and trailer tires. For The Roamer, tell us which wheels and tires you want from the price list above, and your quote will show exactly what is included.',
  },
  {
    q: 'Which add-ons need the full chassis?',
    a: 'The rear deck and the high-clearance scissor jacks. Everything else on the price list, including a receiver hitch, can go on a stock chassis. Shocks are for builds with the 5,200 lb torsion axle.',
  },
  {
    q: 'Do you work on campers other than Casitas?',
    a: 'Yes. We install Timbren Axle-Less suspension and off-grid solar on other off-road campers too. The prices on this page are for Casitas, so send us your make, model and photos for a quote.',
  },
  {
    q: 'Do I need to call, and will you come to me?',
    a: 'You do not need to call. Send the quote form with your camper\'s year and model, the build you want and a few photos. All work is done at our shop at 3907 Elaine Drive in Bryan, TX. We do not offer mobile service.',
  },
];
