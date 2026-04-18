export function initLeavAnimation() {
  const box = document.querySelector('.js-box-leav');
  if (!box) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      box.classList.add('is-visible');
      obs.unobserve(box);
    });
  }, {
    threshold: 0.3
  });

  observer.observe(box);
}