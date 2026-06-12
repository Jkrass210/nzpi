const swiperInstances = new Set();

export function isSwiperAvailable() {
  return typeof Swiper !== 'undefined';
}

export function isSwiperInitialized(element) {
  return Boolean(element?.swiper || element?.classList.contains('swiper-initialized'));
}

/**
 * Создаёт Swiper с защитой от повторной инициализации и ошибок.
 */
export function createSwiper(element, options) {
  if (!isSwiperAvailable()) {
    console.warn('[Swiper] Библиотека Swiper не загружена');
    return null;
  }

  if (!(element instanceof HTMLElement) || isSwiperInitialized(element)) {
    return element?.swiper ?? null;
  }

  try {
    const instance = new Swiper(element, options);
    swiperInstances.add(instance);
    return instance;
  } catch (error) {
    console.error('[Swiper] Ошибка инициализации:', element, error);
    return null;
  }
}

let updateScheduled = false;

/** Пересчёт размеров после смены layout (aside, шрифты, load). */
export function scheduleSwiperUpdate() {
  if (updateScheduled) return;
  updateScheduled = true;

  const updateAll = () => {
    swiperInstances.forEach((instance) => {
      if (instance && !instance.destroyed) {
        instance.update();
      }
    });
  };

  requestAnimationFrame(() => {
    requestAnimationFrame(updateAll);
  });

  window.addEventListener('load', updateAll, { once: true });
}
