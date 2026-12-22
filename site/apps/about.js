// About Me: ANTRIKSH at a glance.
import { h, setupRoot, iconSVG } from './projects.kit.js';
import resume from '../lib/resume-data.js';

// Original badge icons for attribute cards
const BADGES = {
  motion: `<svg viewBox="0 0 32 32" width="32" height="32"><rect x="3" y="6" width="26" height="20" rx="3" fill="#2457c9" stroke="#16449a"/><polygon points="13,11 22,16 13,21" fill="#fff"/></svg>`,
  video: `<svg viewBox="0 0 32 32" width="32" height="32"><rect x="4" y="5" width="24" height="22" rx="2" fill="#2c3e50" stroke="#1a252f"/><rect x="7" y="9" width="18" height="10" fill="#7db8ff"/><path d="M7 22h18" stroke="#f8a24a" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  design: `<svg viewBox="0 0 32 32" width="32" height="32"><circle cx="16" cy="16" r="11" fill="#eef3fd" stroke="#2457c9" stroke-width="2"/><path d="M11 21l3-9 7 4-10 5z" fill="#f8a24a" stroke="#9e5a10" stroke-width="1.2"/></svg>`,
  team: `<svg viewBox="0 0 32 32" width="32" height="32"><circle cx="12" cy="11" r="4" fill="#3b7ff0"/><circle cx="21" cy="12" r="3.2" fill="#6f9ae8"/><path d="M5 25c0-4 3.2-7 7-7s7 3 7 7" fill="#2457c9"/><path d="M17 25c0-3 2.2-5.4 5-5.4s5 2.4 5 5.4" fill="#6f9ae8"/></svg>`,
};

export default {
  id: 'about',
  title: 'About Me',
  icon: 'about',
  size: [660, 590],
  minSize: [360, 320],
  single: true,
  resizable: true,
  mount(root, ctx) {
    const bag = setupRoot(root);
    const nameEl = h('h1', { class: 'ab-name', text: resume.name });
    const roleEl = h('p', { class: 'ab-role', text: resume.tagline.replace(/\s*\|\s*/g, ' · ') });
    const locEl = h('p', { class: 'ab-loc' }, h('span', { class: 'ab-pin', 'aria-hidden': 'true' }), h('span', { text: resume.location }));
    const bioEl = h('p', { class: 'ab-bio', text: resume.summary });

    const cards = resume.highlights.map((hl) => h('article', { class: 'ab-card' },
      h('span', { class: 'ab-badge', html: BADGES[hl.key] || '' }),
      h('div', { class: 'ab-card-text' }, h('h3', { text: hl.title }), h('p', { text: hl.text }))));

    const chips = resume.chips.map((c) => h('li', { class: 'ab-chip', text: c }));

    const btnResume = h('button', { class: 'xp-btn default', type: 'button' }, h('span', { html: iconSVG('doc', 16) }), 'Open My Resume');
    const btnProjects = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('folder', 16) }), 'View My Projects');
    const btnContact = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('mail', 16) }), 'Contact Me');
    const btnBehance = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('web', 16) }), 'Behance');
    btnResume.addEventListener('click', () => ctx.openApp('resume'));
    btnProjects.addEventListener('click', () => ctx.openApp('projects'));
    btnContact.addEventListener('click', () => ctx.openApp('contact'));

    let behanceUrl = resume.behance;
    btnBehance.addEventListener('click', () => {
      if (behanceUrl) window.open(behanceUrl, '_blank', 'noopener');
    });

    const avatarImg = h('img', {
      src: '/images/profile-photo.jpg',
      alt: 'Portrait of ANTRIKSH',
      style: { width: '100%', height: '100%', objectFit: 'cover', borderRadius: '3px', display: 'block' },
    });
    const avatar = h('div', { class: 'ab-avatar' }, avatarImg);

    root.append(
      h('div', { class: 'ab-scroll' },
        h('header', { class: 'ab-head' },
          avatar,
          h('div', { class: 'ab-id' }, h('div', { class: 'ab-nameline' }, nameEl), roleEl, locEl)),
        h('div', { class: 'ab-body' },
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Professional Summary' }), bioEl),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Career Objective' }), h('p', { class: 'ab-bio', text: resume.objective })),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Professional Attributes' }), h('div', { class: 'ab-cards' }, cards)),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Core Skills & Tools' }), h('ul', { class: 'ab-chips' }, chips)))),
      h('footer', { class: 'ab-actions' }, btnResume, btnProjects, btnContact, btnBehance));

    let alive = true;
    ctx.site.then((site) => {
      if (!alive) return;
      const s = (site && site.settings) || {};
      if (s.displayName) nameEl.textContent = s.displayName;
      if (s.role) roleEl.textContent = s.role;
      if (s.location) locEl.lastChild.textContent = s.location;
      if (s.about) bioEl.textContent = s.about;
      if (s.behance) behanceUrl = s.behance;
    }).catch(() => {});

    return {
      unmount() { alive = false; bag.dispose(); },
      onFocus() {},
    };
  },
};
