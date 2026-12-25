const SVG_NS = 'http://www.w3.org/2000/svg';
const VIEW_WIDTH = 1440;
const VIEW_HEIGHT = 120;
const MAX_FLING = 4000;
const WAVE_LENGTH = 960;
const TAU = Math.PI * 2;

const wrapOffset = (value, length) =>
  length > 0 ? (((value % length) + length) % length) - length : value;

const wavePath = (amplitude, baseline) => {
  const from = -100;
  const to = VIEW_WIDTH + 100;
  const k = TAU / WAVE_LENGTH;
  const y = x => baseline + amplitude * Math.cos(k * (x - VIEW_WIDTH / 2));
  const slope = x => -amplitude * k * Math.sin(k * (x - VIEW_WIDTH / 2));
  const count = Math.ceil((to - from) / (WAVE_LENGTH / 8));
  const step = (to - from) / count;
  const f = n => n.toFixed(2);
  let d = `M${f(from)},${f(y(from))}`;
  for (let i = 0; i < count; i++) {
    const x0 = from + i * step;
    const x1 = x0 + step;
    d += ` C${f(x0 + step / 3)},${f(y(x0) + (slope(x0) * step) / 3)} ${f(x1 - step / 3)},${f(y(x1) - (slope(x1) * step) / 3)} ${f(x1)},${f(y(x1))}`;
  }
  return d;
};

const getPathD = (shape, curveAmount, fontSize) => {
  const baseline = VIEW_HEIGHT / 2 + fontSize * 0.36;
  if (shape === 'line') return `M-100,${baseline} L${VIEW_WIDTH + 100},${baseline}`;
  if (shape === 'wave') return wavePath(curveAmount * 0.25, baseline);
  return `M-100,40 Q500,${40 + curveAmount} 1540,40`;
};

export function initCurvedLoop(container, options = {}) {
  if (!container) return null;

  const {
    marqueeText = 'RESPIRAÇÃO ✦ EQUILÍBRIO ✦ FORÇA ✦ CONSISTÊNCIA ✦ BEM-ESTAR ✦',
    speed = 2,
    curveAmount = 220,
    direction = 'left',
    interactive = true,
    pauseOnHover = false,
    color = '#6b7a4f',
    shape = 'arc',
    fontSize = 72,
    fontWeight = 700,
    letterSpacing = 2,
    className = ''
  } = options;

  const body = marqueeText.replace(/\s+$/, '');
  const text = `${body}\u00A0`;
  const pathId = `curve-${Math.random().toString(36).slice(2, 9)}`;
  const d = getPathD(shape, curveAmount, fontSize);

  container.classList.add('curved-loop-jacket');
  container.style.cursor = interactive ? 'grab' : 'auto';
  container.style.touchAction = interactive ? 'pan-y' : 'auto';
  container.innerHTML = '';

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'curved-loop-svg');
  svg.setAttribute('viewBox', `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', marqueeText);
  svg.style.fontSize = `${fontSize}px`;
  svg.style.fontWeight = fontWeight;
  svg.style.letterSpacing = `${letterSpacing}px`;

  const measureText = document.createElementNS(SVG_NS, 'text');
  measureText.setAttribute('xml:space', 'preserve');
  if (className) measureText.setAttribute('class', className);
  measureText.style.visibility = 'hidden';
  measureText.style.opacity = '0';
  measureText.style.pointerEvents = 'none';
  measureText.textContent = text;

  const defs = document.createElementNS(SVG_NS, 'defs');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('id', pathId);
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'transparent');
  defs.appendChild(path);

  const visibleText = document.createElementNS(SVG_NS, 'text');
  visibleText.setAttribute('xml:space', 'preserve');
  if (className) visibleText.setAttribute('class', className);
  visibleText.setAttribute('fill', color);

  const textPath = document.createElementNS(SVG_NS, 'textPath');
  textPath.setAttribute('href', `#${pathId}`);
  textPath.setAttribute('xml:space', 'preserve');
  visibleText.appendChild(textPath);

  svg.append(measureText, defs, visibleText);
  container.appendChild(svg);

  let spacing = 0;
  let offset = 0;
  let velocity = 0;
  let currentDir = direction;
  let hovered = false;
  let visible = true;
  let raf = 0;
  let last = 0;

  const drag = { active: false, x: 0, time: 0, scale: 1, velocity: 0 };
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  const setupText = () => {
    const measured = measureText.getComputedTextLength();
    if (!measured) return;
    spacing = measured;
    const totalLen = path.getTotalLength() || 1800;
    const copies = Math.ceil(totalLen / spacing) + 2;
    textPath.textContent = text.repeat(copies);
    offset = wrapOffset(offset, spacing);
    textPath.setAttribute('startOffset', `${offset}px`);
  };

  const tick = now => {
    raf = 0;
    if (!visible) return;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;

    if (!drag.active && spacing > 0) {
      const sign = currentDir === 'right' ? 1 : -1;
      const halted = reduceMotion || (pauseOnHover && hovered);
      const target = halted ? 0 : sign * speed * 60;
      velocity += (target - velocity) * (1 - Math.exp(-dt * 3));
      const step = velocity * dt;
      if (Math.abs(step) > 0.0001) {
        offset = wrapOffset(offset + step, spacing);
        textPath.setAttribute('startOffset', `${offset}px`);
      }
    }
    raf = requestAnimationFrame(tick);
  };

  const onPointerDown = e => {
    if (!interactive || !spacing) return;
    const rect = svg.getBoundingClientRect();
    drag.active = true;
    drag.x = e.clientX;
    drag.time = performance.now();
    drag.scale = VIEW_WIDTH / (rect.width || VIEW_WIDTH);
    drag.velocity = 0;
    velocity = 0;
    container.style.cursor = 'grabbing';
    container.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = e => {
    if (!drag.active) return;
    const now = performance.now();
    const delta = (e.clientX - drag.x) * drag.scale;
    const dt = Math.max(now - drag.time, 1) / 1000;
    drag.x = e.clientX;
    drag.time = now;
    drag.velocity = drag.velocity * 0.5 + (delta / dt) * 0.5;
    offset = wrapOffset(offset + delta, spacing);
    textPath.setAttribute('startOffset', `${offset}px`);
  };

  const endDrag = () => {
    if (!drag.active) return;
    drag.active = false;
    container.style.cursor = interactive ? 'grab' : 'auto';
    const fling = performance.now() - drag.time > 100 ? 0 : Math.max(-MAX_FLING, Math.min(MAX_FLING, drag.velocity));
    velocity = fling;
    if (Math.abs(fling) > 60) currentDir = fling > 0 ? 'right' : 'left';
  };

  container.addEventListener('pointerdown', onPointerDown);
  container.addEventListener('pointermove', onPointerMove);
  container.addEventListener('pointerup', endDrag);
  container.addEventListener('pointercancel', endDrag);
  container.addEventListener('pointerenter', () => { hovered = true; });
  container.addEventListener('pointerleave', () => { hovered = false; endDrag(); });

  const resizeObserver = new ResizeObserver(setupText);
  resizeObserver.observe(svg);

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  });
  intersection.observe(container);

  document.fonts?.ready.then(setupText);
  setupText();
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    intersection.disconnect();
  };
}