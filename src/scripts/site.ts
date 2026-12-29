// Site-wide behaviour: header menus, FAQ accordions, quote/contact forms,
// homepage vehicle picker and the Our Work gallery. No framework needed.
import { sendForm } from './forms';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const params = new URLSearchParams(location.search);

/* ---------- Desktop mega-menus ---------- */
const dds = $$('[data-dd]');
let closeTimer: number | undefined;
function setDropdown(key: string | null) {
  window.clearTimeout(closeTimer);
  dds.forEach((dd) => {
    const k = dd.dataset.dd!;
    const open = k === key;
    $('[data-dd-toggle]', dd)?.setAttribute('aria-expanded', String(open));
    const panel = $(`[data-dd-panel="${k}"]`);
    if (panel) panel.hidden = !open;
  });
}
const closeSoon = () => { closeTimer = window.setTimeout(() => setDropdown(null), 120); };
dds.forEach((dd) => {
  const key = dd.dataset.dd!;
  const panel = $(`[data-dd-panel="${key}"]`);
  const btn = $('[data-dd-toggle]', dd)!;
  for (const el of [dd, panel]) {
    el?.addEventListener('mouseenter', () => setDropdown(key));
    el?.addEventListener('mouseleave', closeSoon);
  }
  btn.addEventListener('click', () => setDropdown(btn.getAttribute('aria-expanded') === 'true' ? null : key));
});
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (!t.closest('[data-dd], [data-dd-panel]')) setDropdown(null);
});

/* ---------- Mobile menu ---------- */
const menu = $('[data-menu]');
const menuBtn = $('[data-menu-open]');
function setMenu(open: boolean) {
  if (!menu) return;
  menu.hidden = !open;
  menuBtn?.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}
menuBtn?.addEventListener('click', () => setMenu(true));
$$('[data-menu-close]').forEach((el) => el.addEventListener('click', () => setMenu(false)));
$$('[data-acc-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    const sub = document.getElementById(btn.getAttribute('aria-controls')!);
    if (sub) sub.hidden = !open;
    const icon = $('.mm-acc-icon', btn);
    if (icon) icon.textContent = open ? '–' : '+';
  });
});
window.addEventListener('resize', () => { if (window.innerWidth >= 1024 && menu && !menu.hidden) setMenu(false); });

/* ---------- FAQ accordions (FAQ page + service pages) ---------- */
$$('[data-faq-toggle]').forEach((btn) => {
  const answer = btn.nextElementSibling as HTMLElement | null;
  const icon = btn.lastElementChild as HTMLElement | null;
  if (!answer) return;
  const sync = () => {
    const open = answer.style.display !== 'none';
    btn.setAttribute('aria-expanded', String(open));
    if (icon) icon.textContent = open ? '–' : '+';
  };
  sync();
  btn.addEventListener('click', () => {
    answer.style.display = answer.style.display === 'none' ? 'block' : 'none';
    sync();
  });
});

/* ---------- FAQ page: highlight the category in view ---------- */
const cats = $$<HTMLAnchorElement>('[data-faq-cat]');
if (cats.length) {
  const ids = cats.map((a) => a.hash.slice(1));
  const spy = () => {
    let cur = '';
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 170) cur = id;
    }
    if (cur) cats.forEach((a) => a.classList.toggle('is-active', a.hash === '#' + cur));
  };
  window.addEventListener('scroll', spy, { passive: true });
  cats.forEach((a) => a.addEventListener('click', () => cats.forEach((b) => b.classList.toggle('is-active', b === a))));
}

/* ---------- Escape closes overlays ---------- */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  setDropdown(null);
  if (menu && !menu.hidden) setMenu(false);
});

/* ---------- Homepage hero: "What are you bringing in?" ---------- */
const heroVehicle = $<HTMLSelectElement>('[data-hero-vehicle]');
heroVehicle?.addEventListener('change', () => {
  const v = encodeURIComponent(heroVehicle.value);
  $$<HTMLAnchorElement>('a[href^="/request-a-quote/?vehicle="]').forEach((a) => {
    a.setAttribute('href', `/request-a-quote/?vehicle=${v}#quote-form`);
  });
});

/* ---------- Request a Quote form ---------- */
const VEHICLE_PARAM: Record<string, string> = {
  Truck: 'Truck / SUV', SUV: 'Jeep', RV: 'RV / Motorhome', Trailer: 'Casita / Travel Trailer', Other: 'Something else',
};
const SERVICE_PARAM: Record<string, string> = {
  'lift-kits': 'Lift Kits & Leveling Kits', 'rv-roof': 'RV Roof Replacement & Spray-On Roofs', 'rv-insurance': 'RV Insurance Claim Repairs',
  'rv-paint-body': 'RV & Motorhome Paint and Body', 'trailer-repairs': 'Trailer Repairs', 'suspension-steering': 'Suspension & Steering Repair',
  'regearing-driveshafts': 'Re-Gearing & Driveshafts', alignments: 'Alignments', 'wheels-tires': 'Wheels & Tires', 'bumpers-lighting': 'Bumpers',
  'safety-sensors': 'Safety Sensor Compatibility', fabrication: 'Fabrication', 'flat-tow': 'Flat Tow Setups (Demco, Roadmaster, Blue Ox)',
  'rv-fiberglass': 'RV & Motorhome Fiberglass Repair', casita: 'Casita & Off-Road Camper Builds',
};
// Casita page buttons: ?build= starts the Project Details box with the chosen build.
const BUILD_PARAM: Record<string, string> = {
  'stock-upgrade': 'Stock Upgrade (Tier 1)', 'roamer-axle': 'The Roamer: Full Chassis + 5,200 lb Axle',
  'roamer-timbren': 'The Roamer: Full Chassis + Timbren Axle-Less', 'roamer-air': 'The Roamer: Full Chassis + Air Ride',
  solar: 'Off-Grid Solar',
};
const vehicleSelect = $<HTMLSelectElement>('[data-vehicle-select]');
const serviceSelect = $<HTMLSelectElement>('[data-service-select]');
const insField = $('[data-ins-field]');
if (vehicleSelect) {
  const v = VEHICLE_PARAM[params.get('vehicle') ?? ''];
  if (v) vehicleSelect.value = v;
}
// Only repairs can be insurance claims, so builds, flat tow setups and truck work never ask.
// "RV Insurance Claim Repairs" already answers the question.
const CLAIM_SERVICES = ['rv-roof', 'rv-paint-body', 'rv-fiberglass', 'trailer-repairs'].map((k) => SERVICE_PARAM[k]);
if (serviceSelect) {
  const s = SERVICE_PARAM[params.get('service') ?? ''];
  if (s) serviceSelect.value = s;
  const syncIns = () => {
    if (!insField) return;
    const ask = CLAIM_SERVICES.includes(serviceSelect.value);
    insField.style.display = ask ? 'block' : 'none';
    // A disabled field is left out of the submission.
    $<HTMLSelectElement>('select', insField)!.disabled = !ask;
  };
  serviceSelect.addEventListener('change', syncIns);
  syncIns();
}
const details = $<HTMLTextAreaElement>('[data-quote-form] textarea[name="details"]');
const build = BUILD_PARAM[params.get('build') ?? ''];
if (details && build && !details.value) details.value = `Build I'm interested in: ${build}\n`;
const fileInput = $<HTMLInputElement>('[data-file-input]');
const fileCount = $('[data-file-count]');
fileInput?.addEventListener('change', () => {
  const n = fileInput.files?.length ?? 0;
  if (fileCount) fileCount.textContent = n ? `${n} photo${n > 1 ? 's' : ''} selected` : '';
});

/* ---------- Form submit (quote + contact) ---------- */
for (const [sel, kind] of [['[data-quote-form]', 'quote'], ['[data-contact-form]', 'contact']] as const) {
  const form = $<HTMLFormElement>(sel);
  if (!form) continue;
  const card = form.closest('[data-form-body]')?.parentElement;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submit = $<HTMLButtonElement>('button[type="submit"]', form);
    if (submit) submit.disabled = true;
    try {
      await sendForm(kind, new FormData(form));
      const body = $('[data-form-body]', card ?? document);
      const done = $('[data-form-success]', card ?? document);
      if (body) body.style.display = 'none';
      if (done) done.style.display = 'contents';
      card?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      console.error(err);
      alert('Sorry, something went wrong sending your message. Please call us at (979) 778-0626.');
    } finally {
      if (submit) submit.disabled = false;
    }
  });
}

/* ---------- Our Work: filter + lightbox ---------- */
const work = $('[data-work]');
if (work) {
  const tiles = $$<HTMLAnchorElement>('.tile', work);
  const chips = $$<HTMLButtonElement>('[data-filter]', work);
  const more = $<HTMLButtonElement>('[data-more]', work);
  const PAGE = 24;
  let matching = tiles;
  let shown = PAGE;
  let visible = tiles;
  const render = () => {
    tiles.forEach((t) => { t.hidden = true; });
    visible = matching.slice(0, shown);
    visible.forEach((t) => { t.hidden = false; });
    if (more) more.hidden = shown >= matching.length;
  };
  const filter = (key: string) => {
    if (!chips.some((c) => c.dataset.filter === key)) key = 'all';
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === key)));
    matching = tiles.filter((t) => key === 'all' || t.dataset.cat === key);
    shown = PAGE;
    render();
  };
  more?.addEventListener('click', () => { shown += PAGE; render(); });
  chips.forEach((c) => c.addEventListener('click', () => filter(c.dataset.filter!)));
  filter(params.get('category') ?? 'all');

  const lb = $('[data-lightbox]')!;
  const img = $('[data-lb-img]', lb)!;
  const ph = $('[data-lb-ph]', lb)!;
  let idx = -1;
  const show = (i: number) => {
    const n = visible.length;
    if (!n) return;
    idx = (i + n) % n;
    const t = visible[idx];
    const { title = '', label = '', image } = t.dataset;
    img.hidden = !image;
    ph.hidden = !!image;
    img.style.backgroundImage = image ? `url(${image})` : 'none';
    img.setAttribute('aria-label', title);
    $('[data-lb-ph-text]', lb)!.textContent = `[ Photo — ${title} ]`;
    $('[data-lb-title]', lb)!.textContent = title;
    $('[data-lb-label]', lb)!.textContent = label;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const close = () => { lb.hidden = true; idx = -1; document.body.style.overflow = ''; };
  tiles.forEach((t) => t.addEventListener('click', (e) => { e.preventDefault(); show(visible.indexOf(t)); }));
  lb.addEventListener('click', close);
  $$('[data-lb-stop]', lb).forEach((el) => el.addEventListener('click', (e) => e.stopPropagation()));
  $('[data-lb-close]', lb)!.addEventListener('click', close);
  $('[data-lb-prev]', lb)!.addEventListener('click', (e) => { e.stopPropagation(); show(idx - 1); });
  $('[data-lb-next]', lb)!.addEventListener('click', (e) => { e.stopPropagation(); show(idx + 1); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'ArrowLeft') show(idx - 1);
  });
}

/* ---------- Home links: on the homepage, scroll to top instead of reloading ---------- */
if (location.pathname === '/') {
  $$<HTMLAnchorElement>('a[href="/"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }),
  );
}
