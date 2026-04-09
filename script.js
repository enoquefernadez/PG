// O Manuscrito de Enoque — interações da página
(function(){
  'use strict';

  // 1. Scroll-reveal suave em blocos principais
  const revealTargets = document.querySelectorAll('section .wrap > *, .scripture-banner blockquote, .card, .part, .tcard');
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)';
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealTargets.forEach(el => io.observe(el));

  // 2. Smooth scroll para âncoras internas (caso o browser não trate)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // 3. Header com sombra/escurecimento extra ao fazer scroll
  const header = document.querySelector('header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 40) {
        header.style.background = 'rgba(11,8,5,0.92)';
        header.style.boxShadow = '0 1px 0 rgba(201,150,43,0.18)';
      } else {
        header.style.background = 'rgba(11,8,5,0.72)';
        header.style.boxShadow = 'none';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 4. Contador animado de leitores no hero
  const proofText = document.querySelector('.proof-bar p b');
  if (proofText) {
    const target = 4200;
    const duration = 1800;
    const start = performance.now();
    function tick(now){
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.floor(target * eased);
      proofText.firstChild && (proofText.innerHTML = value.toLocaleString('pt-PT') + ' leitores portugueses');
      if (t < 1) requestAnimationFrame(tick);
    }
    // só dispara quando entra no viewport
    const proofIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          requestAnimationFrame(tick);
          proofIO.disconnect();
        }
      });
    }, { threshold: 0.5 });
    proofIO.observe(proofText);
  }

})();
