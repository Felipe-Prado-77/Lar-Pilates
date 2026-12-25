import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initPlataformas() {
  const palco = document.querySelector('#plataformas-palco');
  const tv = palco?.querySelector('.device-tv');
  const outros = palco ? Array.from(palco.querySelectorAll('.device:not(.device-tv)')) : [];

  if (!palco || !tv || !outros.length) return;

  // Calcula a distância exata de cada dispositivo até o centro da TV
  const distanciaAteTV = (el) => {
    const tvRect = tv.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    return (tvRect.left + tvRect.width / 2) - (elRect.left + elRect.width / 2);
  };

  gsap.from(outros, {
    x: (_, el) => distanciaAteTV(el),
    scale: 0.72,
    opacity: 0,
    stagger: 0.08,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '#plataformas',
      start: 'top 75%',
      end: 'center 45%',
      scrub: 1,
      invalidateOnRefresh: true
    }
  });
}