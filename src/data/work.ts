// Our Work gallery. Add a project here and it shows up on /our-work/ (and in its category filter).

export const WORK_CATEGORIES = [
  { key: 'lifted-trucks', label: 'Lifted Trucks' },
  { key: 'suspension', label: 'Suspension' },
  { key: 'bumpers-lighting', label: 'Bumpers & Lighting' },
  { key: 'rv-roofs', label: 'RV Roofs' },
  { key: 'rv-paint-body', label: 'RV Paint & Body' },
  { key: 'trailers', label: 'Trailers' },
  { key: 'casita-builds', label: 'Casita Builds' },
  { key: 'custom-fabrication', label: 'Custom Fabrication' },
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number]['key'];

export const PROJECTS: { title: string; cat: WorkCategory; image?: string }[] = [
  { title: "Alber's Casita: Boondocker Edition", cat: 'casita-builds', image: '/uploads/20190730-174824.webp' },
  { title: 'Torque Tube Design', cat: 'casita-builds', image: '/uploads/20190425-171718-1.webp' },
  { title: '"Basic" Casita Build', cat: 'casita-builds', image: '/uploads/20181024-181832.webp' },
  { title: 'Skid Plate and Floor Insulation on a Casita', cat: 'casita-builds', image: '/uploads/casita-skid-plate-1024x576.webp' },
  { title: 'Casita Propane/Generator Storage Cabinet', cat: 'custom-fabrication', image: '/uploads/casita-generator-storage-1024x576.webp' },
  { title: 'A/C Upgrade on a New Peterbilt', cat: 'custom-fabrication', image: '/uploads/peterbilt-ac-1024x576.webp' },
  { title: "Hillman's Utility Trailer Build", cat: 'trailers', image: '/uploads/20190419-174152.webp' },
];
