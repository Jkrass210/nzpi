import { createSwiper, isSwiperInitialized } from './swiperUtils.js';

const KNOWN_SWIPER_CLASSES = [
  'swiper-customers',
  'swiper-main',
  'swiper-products-list',
  'swiper-group-drop',
  'swiper-products',
  'swiper-licenses',
  'swiper-video-gallery',
  'swiper-about-production',
  'swiper-tabs-btn',
];

function getPaginationNav(slider, selector) {
  const root =
    slider.closest('.line-swiper-products') ||
    slider.closest('.video-gallery__box-swiper') ||
    slider;

  return {
    nextEl: root.querySelector(`${selector}.--next`),
    prevEl: root.querySelector(`${selector}.--prev`),
  };
}

function isDetailSwiperElement(element) {
  return (
    element.classList.contains('swiper-main-ditail') ||
    element.classList.contains('swiper-preview-ditail') ||
    Boolean(element.closest('.box-detail-swiper'))
  );
}

function hasKnownSwiperType(element) {
  return KNOWN_SWIPER_CLASSES.some((className) => element.classList.contains(className));
}

function hasSlides(element) {
  return element.querySelectorAll('.swiper-slide').length > 0;
}

/** Отложенный запуск: скрытый контейнер или поздняя вёрстка Bitrix. */
function scheduleSliderInit(slider, options) {
  if (!hasSlides(slider) || isSwiperInitialized(slider)) return;

  const run = () => {
    if (isSwiperInitialized(slider) || !hasSlides(slider)) return;

    createSwiper(slider, {
      observer: true,
      observeParents: true,
      ...options,
    });
  };

  if (slider.offsetParent === null) {
    requestAnimationFrame(() => requestAnimationFrame(run));
    return;
  }

  run();
}

function initSwiperSliders() {
  const sliders = document.querySelectorAll('.swiper');

  sliders.forEach((slider) => {
    if (!(slider instanceof HTMLElement)) return;
    if (isDetailSwiperElement(slider)) return;
    if (!hasKnownSwiperType(slider)) return;

    let uniqueOptions = {};

    if (slider.classList.contains('swiper-customers')) {
      uniqueOptions = {
        slidesPerView: 'auto',
        watchSlidesProgress: true,
        speed: 1200,
        breakpoints: {
          0: { spaceBetween: 36 },
          1000: { spaceBetween: 56 },
          1400: { spaceBetween: 76 },
        },
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
        navigation: {
          nextEl: slider.querySelector('.swiper-nav-group-btn.--next'),
          prevEl: slider.querySelector('.swiper-nav-group-btn.--prev'),
        },
      };
    }

    if (slider.classList.contains('swiper-main')) {
      uniqueOptions = {
        slidesPerView: 'auto',
        observer: true,
        observeParents: true,
        autoplay: { delay: 8000 },
        lazy: true,
        breakpoints: {
          1000: {
            autoplay: { delay: 4000 },
          },
        },
        pagination: {
          el: '.swiper-main-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: slider.querySelector('.swiper-nav-group-btn.--next'),
          prevEl: slider.querySelector('.swiper-nav-group-btn.--prev'),
        },
      };
    }

    if (slider.classList.contains('swiper-products-list')) {
      uniqueOptions = {
        slidesPerView: 2,
        spaceBetween: 12,
        slidesPerGroup: 1,
        breakpoints: {
          400: { slidesPerView: 'auto' },
          700: { slidesPerGroup: 3, slidesPerView: 'auto' },
        },
        watchSlidesProgress: true,
        lazy: true,
        navigation: {
          nextEl: slider.querySelector('.swiper-nav-btn-min.--next'),
          prevEl: slider.querySelector('.swiper-nav-btn-min.--prev'),
        },
      };
    }

    if (slider.classList.contains('swiper-group-drop')) {
      let swiperInstance = null;

      const initOrDestroy = () => {
        if (window.innerWidth > 1000) {
          if (!swiperInstance && hasSlides(slider)) {
            swiperInstance = createSwiper(slider, {
              slidesPerView: 'auto',
              spaceBetween: 8,
              observer: true,
              observeParents: true,
              breakpoints: {
                1400: { spaceBetween: 12 },
              },
            });
          }
        } else if (swiperInstance) {
          swiperInstance.destroy(true, true);
          swiperInstance = null;
        }
      };

      initOrDestroy();
      window.addEventListener('resize', initOrDestroy);
      return;
    }

    if (slider.classList.contains('swiper-products')) {
      uniqueOptions = {
        slidesPerView: 'auto',
        spaceBetween: 16,
        watchSlidesProgress: true,
        lazy: true,
        breakpoints: {
          700: { spaceBetween: 24 },
          1400: { spaceBetween: 28 },
        },
        navigation: getPaginationNav(slider, '.pagination-btn'),
      };
    }

    if (slider.classList.contains('swiper-licenses')) {
      uniqueOptions = {
        slidesPerView: 2,
        spaceBetween: 16,
        watchSlidesProgress: true,
        lazy: true,
        breakpoints: {
          600: { spaceBetween: 20, slidesPerView: 3 },
          1050: { spaceBetween: 24, slidesPerView: 4 },
          1400: { spaceBetween: 28, slidesPerView: 'auto' },
        },
        navigation: {
          nextEl: slider.querySelector('.swiper-nav-group-btn.--next'),
          prevEl: slider.querySelector('.swiper-nav-group-btn.--prev'),
        },
      };
    }

    if (slider.classList.contains('swiper-video-gallery')) {
      uniqueOptions = {
        slidesPerView: 1,
        spaceBetween: 16,
        watchSlidesProgress: true,
        lazy: true,
        breakpoints: {
          600: { spaceBetween: 16, slidesPerView: 2 },
          1050: { spaceBetween: 20, slidesPerView: 3 },
          1400: { spaceBetween: 32, slidesPerView: 'auto' },
        },
        navigation: getPaginationNav(slider, '.pagination-btn'),
      };
    }

    if (slider.classList.contains('swiper-about-production')) {
      const navRoot = slider.closest('.about-production__box-swiper') || slider.parentElement;

      uniqueOptions = {
        slidesPerView: 1,
        spaceBetween: 16,
        watchSlidesProgress: true,
        lazy: true,
        breakpoints: {
          600: { spaceBetween: 16, slidesPerView: 2 },
          1050: { spaceBetween: 20, slidesPerView: 3 },
          1400: { slidesPerView: 'auto', spaceBetween: 32 },
        },
        navigation: navRoot
          ? {
              nextEl: navRoot.querySelector('.swiper-nav-group-btn.--next'),
              prevEl: navRoot.querySelector('.swiper-nav-group-btn.--prev'),
            }
          : undefined,
      };
    }

    if (slider.classList.contains('swiper-tabs-btn')) {
      uniqueOptions = {
        slidesPerView: 'auto',
        spaceBetween: 12,
        on: {
          init() {
            const swiper = this;

            swiper.slides.forEach((slide, index) => {
              slide.addEventListener('click', () => {
                swiper.slides.forEach((s) => s.classList.remove('active'));
                slide.classList.add('active');
                swiper.slideTo(index);
              });
            });
          },
        },
      };
    }

    scheduleSliderInit(slider, uniqueOptions);
  });
}

export function initSwiper() {
  initSwiperSliders();
  window.addEventListener('load', initSwiperSliders, { once: true });
}
