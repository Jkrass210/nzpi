import { createSwiper, isSwiperInitialized } from './swiperUtils.js';

function destroySwiper(element) {
  if (element?.swiper && !element.swiper.destroyed) {
    element.swiper.destroy(true, true);
  }
}

function isDetailPairReady(mainSlider, previewSlider) {
  const main = mainSlider.swiper;
  const preview = previewSlider.swiper;

  return (
    main &&
    preview &&
    !main.destroyed &&
    !preview.destroyed &&
    main.thumbs?.swiper === preview
  );
}

function scheduleDetailInit(callback) {
  requestAnimationFrame(() => requestAnimationFrame(callback));
}

function initDetailSwipers() {
  const detailBlocks = document.querySelectorAll('.swiper-main-ditail');

  detailBlocks.forEach((mainSlider) => {
    if (!(mainSlider instanceof HTMLElement)) return;

    const parent = mainSlider.closest('.box-detail-swiper');
    if (!parent) return;

    const previewSlider = parent.querySelector('.swiper-preview-ditail');
    if (!(previewSlider instanceof HTMLElement)) return;
    if (!mainSlider.querySelector('.swiper-slide') || !previewSlider.querySelector('.swiper-slide')) {
      return;
    }

    if (isDetailPairReady(mainSlider, previewSlider)) return;

    const run = () => {
      if (isDetailPairReady(mainSlider, previewSlider)) return;
      if (!mainSlider.querySelector('.swiper-slide') || !previewSlider.querySelector('.swiper-slide')) {
        return;
      }

      if (isSwiperInitialized(mainSlider) || isSwiperInitialized(previewSlider)) {
        destroySwiper(previewSlider);
        destroySwiper(mainSlider);
      }

      const previewSwiper = createSwiper(previewSlider, {
        slidesPerView: 'auto',
        spaceBetween: 8,
        watchSlidesProgress: true,
        observer: true,
        observeParents: true,
        breakpoints: {
          1000: { spaceBetween: 12 },
        },
        navigation: {
          nextEl: parent.querySelector('.swiper-ditail-nav__btn.--next'),
          prevEl: parent.querySelector('.swiper-ditail-nav__btn.--prev'),
        },
      });

      if (!previewSwiper) return;

      createSwiper(mainSlider, {
        effect: 'fade',
        observer: true,
        observeParents: true,
        thumbs: {
          swiper: previewSwiper,
        },
      });
    };

    if (mainSlider.offsetParent === null || previewSlider.offsetParent === null) {
      scheduleDetailInit(run);
      return;
    }

    run();
  });
}

export function detailSwiper() {
  initDetailSwipers();
  window.addEventListener('load', initDetailSwipers, { once: true });
}
