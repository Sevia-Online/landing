const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const orbs = document.querySelectorAll<HTMLElement>('.orb');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        orbs[0].style.transform = `translateY(${scrollY * 0.08}px)`;
        orbs[1].style.transform = `translateY(${scrollY * -0.05}px)`;
        orbs[2].style.transform = `translateY(${scrollY * 0.06}px)`;
        ticking = false;
      });
      ticking = true;
    }
  });
}
