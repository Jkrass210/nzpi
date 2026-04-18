export function initGuaranteeAnimation() {
  const box = document.querySelector('.js-box-guarantee');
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