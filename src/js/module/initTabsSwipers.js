export function initTabsSwipers() {
  const root = document.querySelector('.js-tabs-swipers');
  if (!root) return;

  const panes = root.querySelectorAll('.js-tabs-swipers-pane');
  const buttons = root.querySelectorAll('.js-tabs-swipers-btn');

  if (!panes.length || !buttons.length) return;

  const sliders = {};

  function createSlider(tabId) {
    const pane = root.querySelector(`.js-tabs-swipers-pane[data-tab="${tabId}"]`);
    if (!pane) return;

    if (sliders[tabId]) {
      sliders[tabId].update();
      return;
    }

    const imagesData = pane.dataset.images;
    if (!imagesData) return;

    let images = [];

    try {
      images = JSON.parse(imagesData);
    } catch (e) {
      console.error('Ошибка data-images', e);
      return;
    }

    pane.classList.add('load');

    pane.innerHTML = `
        <div class="swiper-tabs">
            <div class="swiper-wrapper">
                ${images.map(img => `
                    <div class="swiper-slide">
                      <article class="card-tabs"><img src="${img}" alt=""></article>
                    </div>
                `).join('')}
            </div>

            <div class="swiper-nav-group__btns">
              <button class="swiper-nav-group-btn btn-reset --prev">
                <span class="svg">
                  <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
                    <use xlink:href="img/sprite.svg#swiperBtnPrev"></use>
                  </svg>
                </span>
              </button>

              <button class="swiper-nav-group-btn btn-reset --next">
                <span class="svg">
                  <svg width="50" height="14" viewBox="0 0 50 14" fill="none">
                    <use xlink:href="img/sprite.svg#swiperBtnNext"></use>
                  </svg>
                </span>
              </button>
            </div>
        </div>
    `;

    const imgs = pane.querySelectorAll('img');

    // 🔥 функция ожидания загрузки всех изображений
    function waitImagesLoaded(images) {
      return Promise.all(
        Array.from(images).map(img => {
          return new Promise(resolve => {
            if (img.complete) {
              resolve();
            } else {
              img.onload = resolve;
              img.onerror = resolve; // даже если ошибка — не зависаем
            }
          });
        })
      );
    }

    // ждём загрузки → потом создаём swiper
    waitImagesLoaded(imgs).then(() => {
      sliders[tabId] = new Swiper(pane.querySelector('.swiper-tabs'), {
        slidesPerView: "auto",
        breakpoints: {
          0: {
            spaceBetween: 36
          },
          1000: {
            spaceBetween: 56
          },
          1400: {
            spaceBetween: 72,
            slidesPerGroup: 3,
          }
        },
        navigation: {
          nextEl: ".swiper-tabs .swiper-nav-group-btn.--next",
          prevEl: ".swiper-tabs .swiper-nav-group-btn.--prev",
        },
      });

      // убираем loader только когда всё реально загрузилось
      pane.classList.remove('load');
    });
  }

  function setActiveTab(tabId) {
    panes.forEach(pane => {
      pane.classList.toggle('active', pane.dataset.tab === tabId);
    });

    buttons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
  }

  // делегирование
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.js-tabs-swipers-btn');
    if (!btn || !root.contains(btn)) return;

    const tabId = btn.dataset.tab;
    if (!tabId) return;

    setActiveTab(tabId);
    createSlider(tabId);
  });

  // ВАЖНО: запуск после загрузки DOM
  function initFirstTab() {
    const firstBtn = buttons[0];
    if (!firstBtn) return;

    const firstTabId = firstBtn.dataset.tab;
    if (!firstTabId) return;

    setActiveTab(firstTabId);
    createSlider(firstTabId);
  }

  // если DOM уже готов
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFirstTab);
  } else {
    initFirstTab();
  }
}