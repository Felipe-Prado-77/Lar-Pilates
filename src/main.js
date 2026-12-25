import './style.css';
import './scripts/texto-dinamico.js';
import './scripts/menu.js';
import { initGrainient } from './scripts/grainient.js';
import { initCurvedLoop } from './scripts/curved-loop.js';
import { initFlexCarousel } from './scripts/flex-carousel.js';
import { initAccordionGallery } from './scripts/accordion-gallery.js';
import { initBeneficios } from './scripts/beneficios.js';

initBeneficios();

import { initPlataformas } from './scripts/plataformas.js';

initPlataformas();

// Apenas 1 instância do Grainient compartilhada entre as seções Método e Galeria
initGrainient(document.querySelector('#grainient-shared-bg'), {
  colors: ['#ffffff', '#e4ecb9'],
  angle: 55,
  flow: 2,
  silk: 0.35,
  grainAmount: 0.08,
  type: 'radial',
  scale: 0.25,
  speed: 3,
  stir: 2
});

const fotosPilates = [
  { src: '/public/imagens/Pilates1.jpg', alt: 'Alongamento no tapete', title: 'Alongamento', subtitle: 'Mobilidade e fluidez' },
  { src: '/public/imagens/Pilates2.jpg', alt: 'Fortalecimento de core', title: 'Core & Postura', subtitle: 'Controle corporal' },
  { src: '/public/imagens/Pilates3.jpg', alt: 'Respiração consciente', title: 'Respiração', subtitle: 'Conexão mente e corpo' },
  { src: '/public/imagens/Pilates4.jpg', alt: 'Equilíbrio em casa', title: 'Equilíbrio', subtitle: 'No seu espaço' },
  { src: '/public/imagens/Pilates5.jpg', alt: 'Flexibilidade diária', title: 'Flexibilidade', subtitle: 'Sem impacto' }
];

initFlexCarousel(document.querySelector('#pilates-carousel'), {
  items: fotosPilates,
  preset: 'liquid',
  intro: 'rise',
  cardHeight: 0.55,
  gap: 16,
  radius: 14,
  squeeze: 0.2,
  focusOnClick: true,
  captions: true,
  captureWheel: false
});

const historiaPilates = [
  {
    image: '/public/imagens/history1.jpeg',
    year: '1883',
    label: 'Joseph Pilates',
    description: 'Nascido na Alemanha, Joseph superou problemas de saúde na infância estudando anatomia, ginástica e artes marciais.'
  },
  {
    image: '/public/imagens/history2.jpeg',
    year: '1914',
    label: 'Reabilitação na Guerra',
    description: 'Durante a Primeira Guerra Mundial, adaptou molas às camas hospitalares para reabilitar pacientes acamados.'
  },
  {
    image: '/public/imagens/history3.jpeg',
    year: '1926',
    label: 'O Estúdio em Nova York',
    description: 'Ao lado de Clara, abriu seu primeiro estúdio em Nova York e logo conquistou bailarinos e atletas.'
  },
  {
    image: '/public/imagens/history4.jpeg',
    year: '1945',
    label: 'A Contrologia',
    description: 'Publicou "Return to Life Through Contrology", definindo o controle consciente da mente sobre cada músculo.'
  },
  {
    image: '/public/imagens/history5.jpeg',
    year: 'HOJE',
    label: 'Pilates no Seu Lar',
    description: 'O método evoluiu e hoje leva força, respiração e mobilidade para qualquer espaço, no seu próprio ritmo.'
  }
];

initAccordionGallery(document.querySelector('#historia-accordion'), {
  items: historiaPilates,
  defaultIndex: 2,
  expandRatio: 0.52,
  trigger: 'hover',
  accentColor: '#D8C1A1',
  overlayColor: '#0b0b0c',
  textColor: '#ffffff',
  height: 500
});


// Mesmo fundo Grainient na seção de preços
initGrainient(document.querySelector('#planos-bg'), {
  colors: ['#ffffff', '#e4ecb9'],
  angle: 55,
  flow: 2,
  silk: 0.35,
  grainAmount: 0.08,
  type: 'radial',
  scale: 0.25,
  speed: 3,
  stir: 2
});

// Texto curvo motivacional
initCurvedLoop(document.querySelector('#planos-loop'), {
  marqueeText: 'RESPIRAÇÃO ✦ EQUILÍBRIO ✦ FORÇA ✦ CONSISTÊNCIA ✦ BEM-ESTAR ✦ SEU RITMO ✦',
  shape: 'arc',
  speed: 1.8,
  curveAmount: 180,
  direction: 'left',
  fontSize: 64,
  fontWeight: 700,
  letterSpacing: 3,
  interactive: true,
  color: '#6b7a4f'
});

initGrainient(document.querySelector('#plataformas-bg'), {
  colors: ['#121110', '#251d1d', '#ffffff'],
  type: 'linear',
  angle: 360,
  flow: 0.8,
  silk: 0.35,
  grainAmount: 0.00,
  grainSize: 0.0,
  saturation: 1.04,
  variation: 5
});