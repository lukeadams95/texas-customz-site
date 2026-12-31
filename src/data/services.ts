// Everything on the two service pages: /trucks-suvs/ and /rvs-trailers/.
// Each service is one section. Its `id` is the #anchor used by the footer and homepage links.

export const TRUCKS_HREF = '/trucks-suvs/';
export const RVS_HREF = '/rvs-trailers/';

export type Service = {
  id: string;
  /** Section heading */
  title: string;
  /** Short label for the jump links at the top of the page */
  short: string;
  /** One paragraph, or a list of paragraphs */
  text: string | string[];
  points: string[];
  image: string;
  alt: string;
  width?: number;
  height?: number;
  /** CSS object-position for the photo */
  pos?: string;
  /** Optional titled notes under the text: a side-by-side comparison, or a single dealer note */
  compare?: { title: string; text: string }[];
};
export type Brand = { title: string; image: string; alt: string };
export type Faq = { q: string; a: string };

export const TRUCKS: Service[] = [
  {
    id: 'lift-kits-leveling-kits', title: 'Lift Kits & Leveling Kits', short: 'Lift & leveling kits',
    text: "Whether you want a full suspension lift or just want to level out the front end, we handle the install and everything that comes with it. We look at the whole setup: steering, gearing, driveshaft, alignment and your safety sensors, so your truck looks right and drives right.",
    points: ['Suspension lift kits', 'Front leveling kits', 'Help picking the right setup', 'Lift kit matched with your wheel and tire package for proper clearance and fit'],
    compare: [
      { title: 'Leveling kit', text: 'Raises the front so your truck sits level, with room for slightly bigger tires. Simpler and more budget-friendly.' },
      { title: 'Suspension lift kit', text: 'Raises the whole truck for more ground clearance and room for much bigger wheels and tires.' },
    ],
    image: '/uploads/work/toyota-tundra-bds-fox-lift-hero-bryan-tx-01.webp', alt: 'Gray Toyota Tundra with a BDS Fox lift driving through dry grass', width: 1600, height: 900,
  },
  {
    id: 'suspension-steering', title: 'Suspension & Steering Repair', short: 'Suspension & steering',
    text: "Steering and suspension go hand in hand. Along with lift and leveling kits, we handle steering repairs and upgrades so your truck or SUV handles the way it should. Before a lift kit goes on, we inspect the suspension to make sure it's safe.",
    points: ['Suspension inspection before a lift kit', 'Ball joints', 'Tie rods', 'Wheel bearings', 'Brakes'],
    image: '/uploads/work/toyota-tundra-bds-fox-lift-bryan-tx-03.webp', alt: 'Close-up of a Fox shock absorber on the lifted suspension of a Toyota Tundra', width: 1600, height: 1066,
  },
  {
    id: 'regearing-driveshafts', title: 'Re-Gearing & Driveshafts', short: 'Re-gearing',
    text: "Larger tires can make your truck feel sluggish. Re-gearing the differentials restores that performance, and we handle the driveshaft work so the whole setup works together.",
    points: ['Differential re-gearing', 'Driveshaft installations', 'Differentials & lockers', 'Axles & hubs'],
    compare: [
      { title: 'Yukon Gear & Axle dealer', text: 'An aftermarket drivetrain brand best known for ring-and-pinion gear sets, axle shafts, differentials, lockers, and rebuild kits for off-road 4x4s, trucks, and performance/classic builds.' },
    ],
    image: '/uploads/regearing-and-driveshafts.jpg', alt: 'Differential ring gear and pinion gear', width: 660, height: 400,
  },
  {
    id: 'alignments', title: 'Alignments', short: 'Alignments',
    text: "We laser align your vehicle, then confirm it on a road test drive. Whether it's after a lift, a leveling kit, or steering work, we want your truck or SUV to drive right.",
    points: ['Laser aligned, confirmed on road test drive', 'Suspension inspections', 'After a lift or leveling kit', 'After steering work'],
    image: '/uploads/differential-gears-shop-lift.webp', alt: 'Differential and pinion gear on a shop bench with a truck on the lift behind', width: 1125, height: 843,
  },
  {
    id: 'wheels-tires', title: 'Wheels & Tires', short: 'Wheels & tires',
    text: 'Wheels and tires are one of the most popular upgrades for truck and SUV owners. We handle them along with lift and leveling kits, so everything works together.',
    points: ['Wheel upgrades', 'Tire upgrades', 'Paired with your lift'],
    image: '/uploads/work/toyota-sequoia-wheels-tires-bryan-tx-05.webp', alt: 'Custom black Toyota Sequoia with off-road wheels and tires parked near a lake', width: 1600, height: 900,
  },
  {
    id: 'bumpers-lighting-accessories', title: 'Bumpers, Lighting & Accessories', short: 'Bumpers & lighting',
    text: 'From heavy-duty bumpers and lighting to color-matched parts, we help truck and SUV owners customize their vehicle.',
    points: ['Heavy-duty bumpers', 'Lighting upgrades', 'Halogen to LED headlights and fog lights', 'Koning Rock Lights: 8, 12 and 16-piece kits with a 2-year warranty', 'Color-matched bumpers and mirrors', 'Color-matched door handles and emblems'],
    compare: [{ title: 'Dealer for', text: 'Morimoto, Rigid Industries, Baja Designs and Rough Country.' }],
    image: '/uploads/work/ford-f250-color-matched-fabfours-bryan-tx-01.webp', alt: 'White Ford F-250 with a matching white Fab Fours front bumper and grille guard', width: 1600, height: 1066,
  },
  {
    id: 'fabrication-welding-paint-body', title: 'Fabrication, Welding & Custom Paint', short: 'Fabrication & paint',
    text: 'Our shop is very diversified, with many skill sets and tools. We do fabrication and welding, plus color matching and paint for custom builds. We specialize in special requests, and we do oddball jobs.',
    points: ['Custom fabrication', 'Welding for repairs and custom builds', 'Color matching', 'Paint for custom builds'],
    image: '/uploads/work/20211019-071503.webp', alt: 'Chevy pickup with a custom purple paint job in the shop', width: 1600, height: 1200,
  },
  {
    id: 'safety-sensors', title: 'Safety Sensor Compatibility', short: 'Safety sensors',
    text: "Today's trucks and SUVs are loaded with safety sensors. When you add accessories, we make sure these features are compatible and working properly.",
    points: ['Parking aids', 'Blind spot monitoring', 'Adaptive cruise control', 'Front-facing cameras'],
    image: '/uploads/work/20211021-090357.webp', alt: 'Lifted Chevy Silverado HD with a new front bumper', width: 1600, height: 1200,
  },
];

export const RVS: Service[] = [
  {
    id: 'rv-roof-replacement', title: 'RV Roof Replacement & Spray-On Roofs', short: 'RV roofs',
    text: [
      'Standard RV roof membranes wear out fast, especially in Texas, where relentless UV rays, blistering summer heat, and sudden storms dry them out, crack the seams, and leave them prone to leaks. Even hail storms that look harmless can bruise and weaken the membrane beneath the surface, creating hidden damage that slowly turns into costly leaks over time.',
      'Instead of paying to patch or replace a fragile membrane every few years, a lifetime spray-on RV roof liner creates one seamless, waterproof, maintenance-free barrier. Short of a tree falling on it, it\'s indestructible.',
      'We do full replacements and spray-on roofs for RVs, motorhomes and travel trailers.',
    ],
    points: ['Full roof replacement', 'Spray-on roof systems', 'Leak repair'],
    compare: [
      { title: 'Full replacement', text: 'Best when the roof or the structure under it is damaged, worn out or leaking in more than one spot.' },
      { title: 'Spray-on roof', text: 'A seamless coating sprayed over the roof to seal it and protect it from the weather.' },
    ],
    image: '/uploads/featured-rv-roof.webp', alt: 'Technician spraying a new seamless roof onto an RV', width: 990, height: 600,
  },
  {
    id: 'rv-paint-and-body', title: 'RV & Motorhome Paint and Body', short: 'Paint & body',
    text: "From a scraped corner to serious storm or collision damage, we repair RV and motorhome bodies and match the paint so it looks right again. It's all done here, so your rig doesn't get passed around between shops.",
    points: ['Collision damage repair', 'Hail and storm damage', 'Paint matching', 'Panel and spot painting'],
    image: '/uploads/work/20221201-190930.webp', alt: 'RV masked with plastic while its body is prepared for red paint', width: 1600, height: 1200,
  },
  {
    id: 'rv-fiberglass-repair', title: 'RV & Motorhome Fiberglass Repair', short: 'Fiberglass',
    text: 'Damage from storms or collisions can leave your RV or motorhome with cracked or broken fiberglass. We repair it, then do the paint and body work to finish the job.',
    points: ['Cracks and holes', 'Storm and hail damage', 'Refinished to blend in'],
    image: '/uploads/work/20240104-140025.webp', alt: 'Hyper Lite travel trailer front cap during fiberglass hail repair', width: 1600, height: 1200,
  },
  {
    id: 'rv-insurance-claims', title: 'RV Insurance Claim Repairs', short: 'Insurance claims',
    text: 'When a storm or collision damages your RV or motorhome, we inspect and document the damage, help you through the insurance claim process, and make the repairs.',
    points: ['Hail, wind and collision damage', 'Roofs, fiberglass, paint and body', 'Help with your claim'],
    image: '/uploads/work/20211110-112716.webp', alt: 'Motorhome collision damage marked up for an insurance repair', width: 1600, height: 1200,
  },
  {
    id: 'trailer-repairs', title: 'Trailer Repairs', short: 'Trailer repairs',
    text: 'From repairs to custom work, we handle all kinds of trailers in our Bryan shop, and we specialize in special requests.',
    points: ['Repairs and welding', 'Custom fabrication', 'Paint and body', 'Oddball jobs'],
    image: '/uploads/work/20210424-114123.webp', alt: 'Stabilizer jack installed under a trailer frame', width: 1600, height: 1200,
  },
  {
    id: 'flat-tow-setups', title: 'Flat Tow Setups', short: 'Flat tow',
    text: 'Want to bring your vehicle along behind your motorhome? We install flat tow setups from the brands you know, done in our Bryan shop.',
    points: ['Demco', 'Roadmaster', 'Blue Ox'],
    image: '/uploads/work/20261210-101811.webp', alt: 'Gray SUV flat-towed behind a motorhome outside the Texas Customz shop', width: 1600, height: 1200,
  },
];

export const TRUCK_BRANDS: Brand[] = [
  { title: 'Suspension', image: '/uploads/lift-kits-leveling-kits-page-suspension-brands-collage.jpg', alt: 'Suspension brands' },
  { title: 'Wheels & tires', image: '/uploads/wheels-tires-page-wheel-tire-brands-collage.jpg', alt: 'Wheel and tire brands' },
  { title: 'Bumpers & accessories', image: '/uploads/bumpers-lighting-accessories-page-bumper-accessory-brands-collage.jpg', alt: 'Bumper and accessory brands' },
  { title: 'Lighting', image: '/uploads/bumpers-lighting-accessories-page-lighting-brands-collage.jpg', alt: 'Lighting brands' },
];
export const RV_BRANDS: Brand[] = [
  { title: 'Hitch & towing', image: '/uploads/trailer-repairs-page-hitch-towing-brands-collage.jpg', alt: 'Hitch and towing brands' },
];

export const TRUCK_FAQS: Faq[] = [
  { q: "What's the difference between a lift kit and a leveling kit?", a: 'A leveling kit raises the front of your truck so it sits level with the rear. A suspension lift kit raises the whole truck for more ground clearance and room for bigger tires.' },
  { q: 'Do I need to re-gear after a lift?', a: "It depends on how much bigger your tires are. Larger tires can make your truck feel sluggish, and re-gearing the differentials restores that performance. We'll let you know if your setup needs it." },
  { q: 'Do you do an alignment after the install?', a: 'Yes. We laser align your truck, then confirm it on a road test drive.' },
  { q: 'Will a lift or new bumper affect my safety sensors?', a: 'It can, which is why we check them. We make sure your safety features are compatible with your new setup and working properly before your truck leaves the shop. Pairing the right bumper with your truck\'s safety features is key.' },
  { q: 'Can you color match accessories to my vehicle?', a: 'Yes. We offer color-matching services for parts such as bumpers, mirrors, door handles and emblems.' },
  { q: 'Will you take on an unusual project?', a: 'Yes. We specialize in special requests, and we do oddball jobs.' },
];
export const RV_FAQS: Faq[] = [
  { q: 'How do I know if my RV roof needs to be replaced?', a: "Signs include leaks, water stains on the ceiling, soft spots when you walk on the roof, and cracked or peeling roofing. Bring it in and we'll inspect it and tell you what it needs." },
  { q: "What's the difference between a roof replacement and a spray-on roof?", a: 'A full replacement removes the old roof and replaces damaged material underneath. A spray-on roof is a seamless coating applied over the roof to seal and protect it. The right choice depends on the condition of your roof.' },
  { q: "Can you match my RV's paint?", a: 'Yes. We color match our paint work so repairs blend in with the rest of your RV.' },
  { q: 'Can you help with my insurance claim?', a: 'Yes. We help customers through the insurance claim process for RV damage from storms and collisions.' },
  { q: 'Do you repair and customize trailers?', a: 'Yes. We do trailer repairs, fabrication, welding, and paint and body in our Bryan shop.' },
  { q: 'What flat tow brands do you install?', a: 'Demco, Roadmaster and Blue Ox.' },
  { q: 'Do you come to me?', a: "No. All work is done at our shop at 3907 Elaine Drive in Bryan. We don't offer mobile repair at this time." },
];
