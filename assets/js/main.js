document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Icons ---------- */
const icons = {
  branding: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2 3 7v6c0 5 4 8.5 9 9 5-.5 9-4 9-9V7l-9-5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 12.5 11 14.5 15.5 10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  web: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3Z" stroke="currentColor" stroke-width="1.6"/></svg>',
  digital: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 17 9 11l4 4 8-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 7h6v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  consulting: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 20V10M12 20V4M20 20v-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  events: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  supply: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M21 8 12 3 3 8l9 5 9-5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 8v8l9 5 9-5V8M12 13v8" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
};

/* ---------- Data ---------- */
const services = [
  { icon:'branding', title:'Marketing & Branding', desc:'Helping businesses build memorable brands through strategic marketing and creative execution.',
    items:['Brand Strategy','Brand Identity Design','Graphic Design','Content Creation','Social Media Management','Campaign Development'] },
  { icon:'web', title:'Website Development', desc:'Creating modern websites that showcase your business and convert visitors into customers.',
    items:['Corporate Websites','Landing Pages','E-commerce Stores','Website Maintenance','SEO','Hosting Support'] },
  { icon:'digital', title:'Digital Marketing', desc:'Driving measurable growth through data-driven digital marketing strategies.',
    items:['Meta Advertising','Google Ads','Search Engine Marketing','Email Marketing','Social Advertising','Performance Analytics'] },
  { icon:'consulting', title:'Business Consulting & Development', desc:'Supporting businesses with strategic planning and sustainable growth solutions.',
    items:['Business Development','Business Strategy','Market Research','Go-to-Market Strategy','Growth Planning','Process Improvement'] },
  { icon:'events', title:'Project & Event Management', desc:'Planning and delivering projects and events with precision and professionalism.',
    items:['Corporate Events','Brand Activations','Product Launches','Event Coordination','Project Planning','Campaign Management'] },
  { icon:'supply', title:'General Supply & Procurement', desc:'Providing quality products and procurement solutions for organizations across multiple industries.',
    items:['Office Supplies','ICT Equipment','Corporate Gifts','Promotional Merchandise','PPE & Safety Equipment','Custom Procurement'] },
];

const process = [
  { n:'01', title:'Discover', desc:'We take time to understand your business, goals, challenges, and opportunities.' },
  { n:'02', title:'Strategize', desc:'We develop practical strategies tailored to your objectives.' },
  { n:'03', title:'Create & Develop', desc:'Our team brings ideas to life through design, technology, marketing, and project planning.' },
  { n:'04', title:'Execute', desc:'We manage implementation efficiently while maintaining quality and communication.' },
  { n:'05', title:'Measure & Grow', desc:'We monitor performance, optimize outcomes, and identify opportunities for continuous improvement.' },
];

const whyUs = [
  { title:'Strategic Thinking', desc:"We don't just deliver services—we develop solutions aligned with your business goals." },
  { title:'Creative Excellence', desc:'Innovative ideas backed by professional execution.' },
  { title:'Results-Driven Approach', desc:'Every project is designed to create measurable business impact.' },
  { title:'End-to-End Solutions', desc:'From strategy and planning to execution and procurement, we provide integrated support.' },
  { title:'Reliable Delivery', desc:'Committed to professionalism, quality, and meeting deadlines.' },
  { title:'Client-Centric Partnership', desc:'We work collaboratively with every client to build long-term relationships and sustainable growth.' },
];

const projectCategories = ['All','Marketing Campaigns','Brand Identity','Website Development','Digital Marketing','Corporate Events','Consulting','Procurement'];

const projects = [
  { cat:'Marketing Campaigns', tag:'Retail', title:'National Product Launch Campaign', desc:'A multi-channel campaign that introduced a new retail product line to market.' },
  { cat:'Brand Identity', tag:'Corporate', title:'Corporate Rebrand & Identity System', desc:'A complete visual identity refresh aligning brand perception with business strategy.' },
  { cat:'Website Development', tag:'Education', title:'Institutional Website Redesign', desc:'A modern, conversion-focused website built for an education sector client.' },
  { cat:'Digital Marketing', tag:'Hospitality', title:'Performance Marketing Growth Sprint', desc:'A data-driven digital campaign that grew qualified leads across paid channels.' },
  { cat:'Corporate Events', tag:'Mining', title:'Annual Corporate Conference', desc:'End-to-end planning and delivery of a multi-day corporate conference.' },
  { cat:'Consulting', tag:'SMME', title:'Go-to-Market Strategy Engagement', desc:'Strategic advisory supporting a growing SMME entering a new market.' },
  { cat:'Procurement', tag:'Government', title:'Corporate Supply & Equipment Rollout', desc:'Reliable procurement and delivery of ICT equipment and office supplies at scale.' },
  { cat:'Brand Identity', tag:'Healthcare', title:'Healthcare Brand Refresh', desc:'A trust-building brand identity project for a growing healthcare provider.' },
  { cat:'Marketing Campaigns', tag:'Non-Profit', title:'Awareness & Fundraising Campaign', desc:'A cause-driven campaign designed to grow awareness and community support.' },
];

const industries = ['Corporate','Government','Mining','Education','Healthcare','Retail','Hospitality','SMMEs','Non-Profit Organisations'];

const insights = [
  { tag:'Marketing Insights', title:'5 Marketing Trends Shaping Business Growth in 2026' },
  { tag:'Business Growth', title:'How to Build a Go-to-Market Strategy That Works' },
  { tag:'Branding Tips', title:'What Makes a Brand Identity Memorable' },
  { tag:'Digital Trends', title:'Getting the Most Out of Your Digital Ad Spend' },
];

/* ---------- Renderers ---------- */
const servicesGrid = document.getElementById('servicesGrid');
services.forEach(s => {
  const card = document.createElement('div');
  card.className = 'service-card reveal';
  card.innerHTML = `
    <div class="service-icon">${icons[s.icon]}</div>
    <h3>${s.title}</h3>
    <p>${s.desc}</p>
    <ul class="service-list">${s.items.map(i => `<li>${i}</li>`).join('')}</ul>
  `;
  servicesGrid.appendChild(card);
});

const processTrack = document.getElementById('processTrack');
process.forEach(p => {
  const step = document.createElement('div');
  step.className = 'process-step reveal';
  step.innerHTML = `<div class="process-num">${p.n}</div><h3>${p.title}</h3><p>${p.desc}</p>`;
  processTrack.appendChild(step);
});

const whyGrid = document.getElementById('whyGrid');
whyUs.forEach(w => {
  const card = document.createElement('div');
  card.className = 'why-card reveal';
  card.innerHTML = `
    <div class="why-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="m5 13 4 4L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <h3>${w.title}</h3><p>${w.desc}</p>`;
  whyGrid.appendChild(card);
});

const projectFilters = document.getElementById('projectFilters');
const projectsGrid = document.getElementById('projectsGrid');

function renderProjects(filter){
  projectsGrid.innerHTML = '';
  projects
    .filter(p => filter === 'All' || p.cat === filter)
    .forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card reveal in-view';
      card.innerHTML = `
        <div class="project-media"><span>${p.cat}</span></div>
        <div class="project-body">
          <span class="tag">${p.tag}</span>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
        </div>`;
      projectsGrid.appendChild(card);
    });
}

projectCategories.forEach(cat => {
  const chip = document.createElement('button');
  chip.className = 'filter-chip' + (cat === 'All' ? ' active' : '');
  chip.textContent = cat;
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderProjects(cat);
  });
  projectFilters.appendChild(chip);
});
renderProjects('All');

const industriesGrid = document.getElementById('industriesGrid');
industries.forEach(i => {
  const pill = document.createElement('div');
  pill.className = 'industry-pill reveal';
  pill.textContent = i;
  industriesGrid.appendChild(pill);
});

const insightsGrid = document.getElementById('insightsGrid');
insights.forEach(i => {
  const card = document.createElement('div');
  card.className = 'insight-card reveal';
  card.innerHTML = `<span class="tag">${i.tag}</span><h3>${i.title}</h3>`;
  insightsGrid.appendChild(card);
});

/* ---------- Header scroll state + progress bar ---------- */
const header = document.getElementById('siteHeader');
const progressBar = document.getElementById('progressBar');

function onScroll(){
  header.classList.toggle('scrolled', window.scrollY > 40);
  const h = document.documentElement;
  const scrollPct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progressBar.style.width = scrollPct + '%';
}
window.addEventListener('scroll', onScroll, { passive:true });
onScroll();

/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});
mainNav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Active nav link on scroll ---------- */
const sections = ['home','about','services','projects','insights','contact'].map(id => document.getElementById(id));
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && sectionObserver.observe(s));

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---------- Contact form ---------- */
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  form.querySelectorAll('[required]').forEach(field => {
    const wrapper = field.closest('.form-field');
    const ok = field.type === 'email'
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())
      : field.value.trim().length > 0;
    wrapper.classList.toggle('invalid', !ok);
    if (!ok) valid = false;
  });

  if (!valid) return;

  formSuccess.classList.add('show');
  form.reset();
  setTimeout(() => formSuccess.classList.remove('show'), 6000);
});

form.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('input', () => field.closest('.form-field').classList.remove('invalid'));
});
