const dadosBeneficios = [
  {
    titulo: 'Postura & Coluna',
    descricao: 'Menos tensões na lombar e ombros com alinhamento real no dia a dia.'
  },
  {
    titulo: 'Core & Força Profunda',
    descricao: 'Abdômen firme e musculatura estabilizadora ativa sem sobrecarga.'
  },
  {
    titulo: 'Mobilidade & Flexibilidade',
    descricao: 'Articulações mais soltas e movimentos fluidos em qualquer idade.'
  },
  {
    titulo: 'Respiração & Mente',
    descricao: 'Foco presente para reduzir o estresse e dormir melhor.'
  },
  {
    titulo: 'Rotina Sem Impacto',
    descricao: 'Aulas guiadas no tapete de casa, no seu ritmo e sem aparelhos.'
  }
];

const TEMPO_TROCA = 5000;

export function initBeneficios() {
  const tabs = document.querySelectorAll('.beneficio-tab');
  const imagens = document.querySelectorAll('.showcase-img');
  const tituloEl = document.querySelector('#showcase-titulo');
  const descricaoEl = document.querySelector('#showcase-descricao');
  const conteudoEl = document.querySelector('#showcase-conteudo');
  const showcaseEl = document.querySelector('#beneficios-showcase');

  if (!tabs.length || !imagens.length) return;

  let indiceAtual = 0;
  let timer = null;
  let pausado = false;

  function ativarCard(index) {
    indiceAtual = index;
    const item = dadosBeneficios[index];

    tabs.forEach((tab, i) => {
      const ativo = i === index;
      tab.classList.toggle('ativo', ativo);
      tab.setAttribute('aria-selected', String(ativo));

      const barra = tab.querySelector('.tab-progresso');
      if (barra) {
        barra.style.animation = 'none';
        void barra.offsetWidth;
        if (ativo) {
          barra.style.animation = `progressoTab ${TEMPO_TROCA}ms linear forwards`;
          barra.style.animationPlayState = pausado ? 'paused' : 'running';
        }
      }
    });

    imagens.forEach((img, i) => {
      img.classList.toggle('ativa', i === index);
    });

    conteudoEl.classList.add('trocando');
    setTimeout(() => {
      tituloEl.textContent = item.titulo;
      descricaoEl.textContent = item.descricao;
      conteudoEl.classList.remove('trocando');
    }, 180);
  }

  function reiniciarTimer() {
    clearInterval(timer);
    if (pausado) return;
    timer = setInterval(() => {
      ativarCard((indiceAtual + 1) % tabs.length);
    }, TEMPO_TROCA);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      ativarCard(index);
      reiniciarTimer();
    });

    tab.addEventListener('mouseenter', () => {
      if (index !== indiceAtual) ativarCard(index);
      reiniciarTimer();
    });
  });

  showcaseEl?.addEventListener('mouseenter', () => {
    pausado = true;
    clearInterval(timer);
    const barraAtiva = document.querySelector('.beneficio-tab.ativo .tab-progresso');
    if (barraAtiva) barraAtiva.style.animationPlayState = 'paused';
  });

  showcaseEl?.addEventListener('mouseleave', () => {
    pausado = false;
    const barraAtiva = document.querySelector('.beneficio-tab.ativo .tab-progresso');
    if (barraAtiva) barraAtiva.style.animationPlayState = 'running';
    reiniciarTimer();
  });

  ativarCard(0);
  reiniciarTimer();
}