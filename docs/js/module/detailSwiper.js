export function detailSwiper() {
  // Инициализация связанных слайдеров (detail)
  const detailBlocks = document.querySelectorAll('.swiper-main-ditail');

  detailBlocks.forEach((mainSlider) => {
    const parent = mainSlider.closest('.box-detail-swiper') || document;

    const previewSlider = parent.querySelector('.swiper-preview-ditail');

    if (!previewSlider) return;

    // сначала превью
    const previewSwiper = new Swiper(previewSlider, {
      slidesPerView: "auto",
      spaceBetween: 8,
      watchSlidesProgress: true,

      breakpoints: {
        1000: {
          spaceBetween: 12,
        },
      },

      navigation: {
        nextEl: '.box-detail-swiper .swiper-ditail-nav__btn.--next',
        prevEl: '.box-detail-swiper .swiper-ditail-nav__btn.--prev',
      },
    });

    // потом основной
    new Swiper(mainSlider, {
      effect: 'fade',
      thumbs: {
        swiper: previewSwiper,
      },
    });
  });
}