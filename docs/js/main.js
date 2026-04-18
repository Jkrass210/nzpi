import { testWebP } from './module/testWebP.js';
import { initScrollBox } from './module/initScrollBox.js';
import { initAside } from './module/initAside.js';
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


testWebP(function (support) {
  if (support == true) {
    document.querySelector('body').classList.add('webp');
    console.log("выполнился webp")
  } else {
    document.querySelector('body').classList.add('no-webp');
  }
});

if (document.querySelectorAll('.js-scroll-box').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initScrollBox();
    });
  })();
}

if (document.querySelectorAll('.js-aside').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initAside();
    });
  })();
}

if (document.querySelectorAll('.drop-down-catalog').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initDropDownCatalog();
    });
  })();
}

if (document.querySelectorAll('.drop-down-tipe-1').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initDropDownType1();
    });
  })();
}

if (document.querySelectorAll('.js-form').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initFormValidation();
    });
  })();
}

if (document.querySelectorAll('.modal').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initModal();
    });
  })();
}

if (document.querySelectorAll('.swiper').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initSwiper();
    });
  })();
}

if (document.querySelectorAll('.drop-down-type-2').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initDropdownType2();
    });
  })();
}

if (document.querySelectorAll('.js-menu-filter').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initMobileMenu();
    });
  })();
}

if (document.querySelectorAll('.swiper-main-ditail').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      detailSwiper();
    });
  })();
}

if (document.querySelectorAll('.js-video-wrapp').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      video();
    });
  })();
}

if (document.querySelectorAll('.js-tabs-swipers').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initTabsSwipers();
    });
  })();
}

if (document.querySelectorAll('.js-box-table').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initTableScroll();
    });
  })();
}

if (document.querySelectorAll('.js-box-leav').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initLeavAnimation();
    });
  })();
}

if (document.querySelectorAll('.js-box-guarantee').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initGuaranteeAnimation();
    });
  })();
}

if (document.querySelectorAll('.cookie').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initCookiesModal();
    });
  })();
}

if (document.querySelectorAll('.js-open-video-iframe').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initVideoIframeLoader();
    });
  })();
}

if (document.querySelectorAll('.js-banner-video').length) {
  (function () {
    document.addEventListener('DOMContentLoaded', () => {
      initLazyVideo();
    });
  })();
}