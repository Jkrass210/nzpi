import { testWebP } from './module/testWebP.js';
import { onReady } from './module/onReady.js';
import { initScrollBox } from './module/initScrollBox.js';
import { initAside } from './module/initAside.js';
import { initFixedHead } from './module/initFixedHead.js';
import { initDropDownCatalog } from './module/initDropDownCatalog.js';
import { initDropDownType1 } from './module/initDropDownType1.js';
import { initFormValidation } from './module/initFormValidation.js';
import { initModal } from './module/initModal.js';
import { initSwiper } from './module/swiper.js';
import { initDropdownType2 } from './module/initDropdownType2.js';
import { initMobileMenu } from './module/initMobileMenu.js';
import { detailSwiper } from './module/detailSwiper.js';
import { video } from './module/video.js';
import { initTabsSwipers } from './module/initTabsSwipers.js';
import { initTableScroll } from './module/initTableScroll.js';
import { initLeavAnimation } from './module/initLeavAnimation.js';
import { initGuaranteeAnimation } from './module/initGuaranteeAnimation.js';
import { initCookiesModal } from './module/initCookiesModal.js';
import { initVideoIframeLoader } from './module/initVideoIframeLoader.js';
import { initLazyVideo } from './module/initLazyVideo.js';
import { scheduleSwiperUpdate } from './module/swiperUtils.js';


testWebP(function (support) {
  if (support == true) {
    document.querySelector('body').classList.add('webp');
    console.log('выполнился webp');
  } else {
    document.querySelector('body').classList.add('no-webp');
  }
});

onReady(() => {
  if (document.querySelectorAll('.js-scroll-box').length) {
    initScrollBox();
  }

  if (document.querySelectorAll('.js-aside').length) {
    initAside();
  }

  if (document.querySelector('.header__line-top')) {
    initFixedHead();
  }

  if (document.querySelectorAll('.drop-down-catalog').length) {
    initDropDownCatalog();
  }

  if (document.querySelectorAll('.drop-down-tipe-1').length) {
    initDropDownType1();
  }

  if (document.querySelectorAll('.js-form').length) {
    initFormValidation();
  }

  if (document.querySelectorAll('.modal').length) {
    initModal();
  }

  if (document.querySelectorAll('.drop-down-type-2').length) {
    initDropdownType2();
  }

  if (document.querySelectorAll('.js-menu-filter').length) {
    initMobileMenu();
  }

  // Слайдеры — после aside, чтобы корректно посчитать ширину контейнера
  if (document.querySelectorAll('.swiper').length) {
    initSwiper();
  }

  if (document.querySelectorAll('.swiper-main-ditail').length) {
    detailSwiper();
  }

  if (
    document.querySelectorAll('.swiper').length ||
    document.querySelectorAll('.swiper-main-ditail').length
  ) {
    scheduleSwiperUpdate();
  }

  if (document.querySelectorAll('.js-video-wrapp').length) {
    video();
  }

  if (document.querySelectorAll('.js-tabs-swipers').length) {
    initTabsSwipers();
  }

  if (document.querySelectorAll('.js-box-table').length) {
    initTableScroll();
  }

  if (document.querySelectorAll('.js-box-leav').length) {
    initLeavAnimation();
  }

  if (document.querySelectorAll('.js-box-guarantee').length) {
    initGuaranteeAnimation();
  }

  if (document.querySelectorAll('.cookie').length) {
    initCookiesModal();
  }

  if (document.querySelectorAll('.js-open-video-iframe').length) {
    initVideoIframeLoader();
  }

  if (document.querySelectorAll('.js-banner-video').length) {
    initLazyVideo();
  }
});
