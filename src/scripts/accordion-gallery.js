import { gsap } from 'gsap';

export function initAccordionGallery(container, options = {}) {
  if (!container) return null;

  const {
    items = [],
    defaultIndex = 2,
    accentColor = '#D8C1A1',
    overlayColor = '#0b0b0c',
    textColor = '#ffffff',
    height = 500,
    gap = 12,
    radius = 16,
    expandRatio = 0.52,
    orientation = 'horizontal',
    duration = 0.6,
    ease = 'power3.out',
    parallax = 0.5,
    tilt = 8,
    stagger = 0.06,
    trigger = 'hover',
    showLabels = true,
    grayscale = true
  } = options;

  const count = items.length;
  if (!count) return null;

  const vertical = orientation === 'vertical';
  let active = Math.min(Math.max(defaultIndex, 0), count - 1);
  let tl = null;
  let firstRun = true;
  let mediaSize = 320;

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  container.classList.add('accordion-gallery');
  if (vertical) container.classList.add('accordion-gallery--vertical');
  container.setAttribute('role', 'list');
  container.setAttribute('aria-label', 'História do Pilates');

  container.style.setProperty('--ag-accent', accentColor);
  container.style.setProperty('--ag-overlay', overlayColor);
  container.style.setProperty('--ag-text', textColor);
  container.style.setProperty('--ag-gap', `${gap}px`);
  container.style.setProperty('--ag-radius', `${radius}px`);
  container.style.height = vertical ? `${Math.round(height * 1.6)}px` : `${height}px`;

  container.innerHTML = '';

  const panelRefs = [];
  const mediaRefs = [];
  const barRefs = [];
  const textRefs = [];

  items.forEach((item, i) => {
    const panel = document.createElement(item.link ? 'a' : 'div');
    panel.className = 'ag-panel';
    panel.style.borderRadius = `${radius}px`;
    if (item.link) panel.href = item.link;
    panel.setAttribute('role', 'listitem');
    panel.tabIndex = 0;
    panel.setAttribute('aria-label', item.label || `Etapa ${i + 1}`);

    const frame = document.createElement('span');
    frame.className = 'ag-panel__frame';

    const media = document.createElement('span');
    media.className = 'ag-panel__media';

    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.alt || item.label || '';
    img.draggable = false;
    media.appendChild(img);

    const overlay = document.createElement('span');
    overlay.className = 'ag-panel__overlay';
    overlay.setAttribute('aria-hidden', 'true');

    frame.append(media, overlay);
    panel.appendChild(frame);

    let bar = null;
    let textWrap = null;

    if (showLabels) {
      const labelEl = document.createElement('span');
      labelEl.className = 'ag-panel__label';

      bar = document.createElement('span');
      bar.className = 'ag-panel__bar';

      textWrap = document.createElement('span');
      textWrap.className = 'ag-panel__text-wrap';

      if (item.year) {
        const yearEl = document.createElement('span');
        yearEl.className = 'ag-panel__year';
        yearEl.textContent = item.year;
        textWrap.appendChild(yearEl);
      }

      if (item.label) {
        const titleEl = document.createElement('span');
        titleEl.className = 'ag-panel__text';
        titleEl.textContent = item.label;
        textWrap.appendChild(titleEl);
      }

      if (item.description) {
        const descEl = document.createElement('span');
        descEl.className = 'ag-panel__desc';
        descEl.textContent = item.description;
        textWrap.appendChild(descEl);
      }

      labelEl.append(bar, textWrap);
      panel.appendChild(labelEl);
    }

    panel.addEventListener('mouseenter', () => {
      if (trigger === 'hover') setActive(i);
    });

    panel.addEventListener('focus', () => setActive(i));

    panel.addEventListener('click', (e) => {
      if (i !== active) {
        e.preventDefault();
        setActive(i);
      }
    });

    panel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setActive((i + 1) % count);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setActive((i - 1 + count) % count);
      }
    });

    container.appendChild(panel);
    panelRefs.push(panel);
    mediaRefs.push(media);
    barRefs.push(bar);
    textRefs.push(textWrap);
  });

  function applyLayout(animate) {
    const r = Math.min(Math.max(expandRatio, 0.2), 0.9);
    const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;

    tl?.kill();
    const dur = animate && !prefersReduced ? duration : 0;
    tl = gsap.timeline();

    panelRefs.forEach((panel, i) => {
      const isActive = i === active;
      panel.classList.toggle('ag-panel--active', isActive);
      if (isActive) panel.setAttribute('aria-current', 'true');
      else panel.removeAttribute('aria-current');

      const media = mediaRefs[i];
      const bar = barRefs[i];
      const text = textRefs[i];

      const rot = isActive ? 0 : i < active ? tilt : -tilt;
      const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };

      tl.to(panel, { flexGrow: isActive ? grow : 1, ...rotProp, duration: dur, ease }, 0);

      if (media) {
        const drift = Math.max(-1.5, Math.min(1.5, active - i));
        const shift = drift * parallax * mediaSize * 0.06;
        const gray = grayscale ? (isActive ? 0 : 1) : 0;
        tl.to(
          media,
          {
            xPercent: -50,
            yPercent: -50,
            x: vertical ? 0 : isActive ? 0 : shift,
            y: vertical ? (isActive ? 0 : shift) : 0,
            '--ag-gray': gray,
            '--ag-dim': isActive ? 0 : 0.35,
            duration: dur,
            ease
          },
          0
        );
      }

      if (showLabels && bar && text) {
        if (isActive) {
          tl.to([bar, text], { opacity: 1, x: 0, duration: dur, ease, stagger: prefersReduced ? 0 : stagger }, 0);
        } else {
          tl.to([bar, text], { opacity: 0, x: -14, duration: dur * 0.6, ease }, 0);
        }
      }
    });
  }

  function setActive(index) {
    if (index === active) return;
    active = index;
    applyLayout(true);
  }

  const measure = () => {
    const rect = container.getBoundingClientRect();
    const total = vertical ? rect.height : rect.width;
    const usable = Math.max(total - gap * (count - 1), 120);
    mediaSize = Math.max(140, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22);
    container.style.setProperty('--ag-media-size', `${mediaSize}px`);
    applyLayout(!firstRun);
    firstRun = false;
  };

  const ro = new ResizeObserver(measure);
  ro.observe(container);
  measure();

  return () => {
    ro.disconnect();
    tl?.kill();
  };
}