const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealHeroElements() {
  document.querySelectorAll<HTMLElement>('.hero-anim').forEach((el) => {
    if (prefersReducedMotion) {
      el.classList.add('visible');
      return;
    }
    const delay = parseInt(el.style.getPropertyValue('--delay') || '0');
    setTimeout(() => el.classList.add('visible'), delay + 100);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', revealHeroElements);
} else {
  revealHeroElements();
}
