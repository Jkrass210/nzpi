export function initSwiper() {
  // Общие параметры для всех слайдеров
  const commonOptions = {};

  // Инициализация всех слайдеров с базовыми параметрами
  const sliders = document.querySelectorAll('.swiper');

  sliders.forEach((slider) => {
    // Проверка типа элемента
    if (slider instanceof HTMLElement) {
      // Уникальные параметры для каждого слайдера через класс
      let uniqueOptions = { ...commonOptions };

      if (slider.classList.contains('swiper-customers')) {

        uniqueOptions = {
          ...uniqueOptions,

          slidesPerView: "auto",

          //loop: true,
          //loopAdditionalSlides: 3,

          watchSlidesProgress: true,

          speed: 1200,

          breakpoints: {
            0: {
              spaceBetween: 36
            },
            1000: {
              spaceBetween: 56
            },
            1400: {
              spaceBetween: 76
            }
          },

          autoplay: {
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          },

          navigation: {
            nextEl: slider.querySelector('.swiper-nav-group-btn.--next'),
            prevEl: slider.querySelector('.swiper-nav-group-btn.--prev'),
          },
        };
      }

      if (slider.classList.contains('swiper-main')) {
        uniqueOptions = {
          ...uniqueOptions,
          slidesPerView: "auto",
          observer: true,
          observeParents: true,
          autoplay: {
            delay: 8000,
          },
          lazy: true,

          breakpoints: {
            1000: {
              autoplay: {
                delay: 4000,
              },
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
          ...uniqueOptions,
          slidesPerView: "auto",
          spaceBetween: 12,
          slidesPerGroup: 1,
          breakpoints: {
            700: {
              slidesPerGroup: 3,
            },
          },
          //observer: true,
          //observeParents: true,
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
            // 👉 если ещё не создан — создаём
            if (!swiperInstance) {
              swiperInstance = new Swiper(slider, {
                ...uniqueOptions,
                slidesPerView: "auto",
                spaceBetween: 8,
                breakpoints: {
                  1400: {
                    spaceBetween: 12,
                  },
                },
              });
            }
          } else {
            // если есть — уничтожаем
            if (swiperInstance) {
              swiperInstance.destroy(true, true);
              swiperInstance = null;
            }
          }
        };

        // первый запуск
        initOrDestroy();

        // слушаем resize
        window.addEventListener('resize', initOrDestroy);

        return; // ❗ важно — чтобы не создавался второй swiper ниже
      }

      if (slider.classList.contains('swiper-products')) {
        uniqueOptions = {
          ...uniqueOptions,
          slidesPerView: "auto",
          spaceBetween: 16,
          //observer: true,
          //observeParents: true,
          watchSlidesProgress: true,
          lazy: true,

          breakpoints: {
            700: {
              spaceBetween: 24,
            },
            1400: {
              spaceBetween: 28,
            },
          },

          navigation: {
            nextEl: slider.querySelector('.pagination-btn.--next'),
            prevEl: slider.querySelector('.pagination-btn.--prev'),
          },
        };
      }

      if (slider.classList.contains('swiper-licenses')) {
        uniqueOptions = {
          ...uniqueOptions,
          slidesPerView: 2,
          spaceBetween: 16,
          //observer: true,
          //observeParents: true,
          watchSlidesProgress: true,
          lazy: true,

          breakpoints: {
            600: {
              spaceBetween: 20,
              slidesPerView: 3,
            },
            1050: {
              spaceBetween: 24,
              slidesPerView: 4,
            },
            1400: {
              spaceBetween: 28,
              slidesPerView: "auto",
            },
          },

          navigation: {
            nextEl: slider.querySelector('.swiper-nav-group-btn.--next'),
            prevEl: slider.querySelector('.swiper-nav-group-btn.--prev'),
          },
        };
      }

      if (slider.classList.contains('swiper-video-gallery')) {
        uniqueOptions = {
          ...uniqueOptions,
          slidesPerView: 1,
          spaceBetween: 16,
          //observer: true,
          //observeParents: true,
          watchSlidesProgress: true,
          lazy: true,

          breakpoints: {
            600: {
              spaceBetween: 16,
              slidesPerView: 2,
            },
            1050: {
              spaceBetween: 20,
              slidesPerView: 3,
            },
            1400: {
              spaceBetween: 32,
              slidesPerView: "auto",
            },
          },

          navigation: {
            nextEl: slider.querySelector('.pagination-btn.--next'),
            prevEl: slider.querySelector('.pagination-btn.--prev'),
          },
        };
      }

      /*if (slider.classList.contains('swiper-tabs-btn')) {
        uniqueOptions = {
          ...uniqueOptions,
          slidesPerView: "auto",
          spaceBetween: 12,
        };
        
      }*/

      if (slider.classList.contains('swiper-about-production')) {
        uniqueOptions = {
          ...uniqueOptions,
          slidesPerView: 1,
          spaceBetween: 16,
          //observer: true,
          //observeParents: true,
          watchSlidesProgress: true,
          lazy: true,

          breakpoints: {
            600: {
              spaceBetween: 16,
              slidesPerView: 2,
            },
            1050: {
              spaceBetween: 20,
              slidesPerView: 3,
            },
            1400: {
              slidesPerView: 'auto',
              spaceBetween: 32,
            },
          },

          navigation: {
            nextEl: '.about-production__box-swiper .--next',
            prevEl: '.about-production__box-swiper .--prev',
          },
        };
      }
      
      if (slider.classList.contains('swiper-tabs-btn')) {
        uniqueOptions = {
          ...uniqueOptions,
          slidesPerView: "auto",
          spaceBetween: 12,
        };

        uniqueOptions.on = {
          init: function () {
            const swiper = this;

            swiper.slides.forEach((slide, index) => {
              slide.addEventListener('click', () => {
                // убираем активный класс у всех
                swiper.slides.forEach(s => s.classList.remove('active'));

                // добавляем активный текущему
                slide.classList.add('active');

                // прокручиваем к нему
                swiper.slideTo(index);
              });
            });
          }
        };
      }


      // Инициализируем слайдер с уникальными параметрами
      const swiper = new Swiper(slider, uniqueOptions);
    }
  });
}