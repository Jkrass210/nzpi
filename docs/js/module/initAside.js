/*export function initAside() {
  const aside = document.querySelector('.js-aside');
  const openButtons = document.querySelectorAll('.js-aside-open');

  if (!aside || !openButtons.length) return;

  const menu = aside.querySelector('.js-aside-menu');
  const closeButtons = aside.querySelectorAll('.js-aside-close');
  const points = aside.querySelectorAll('.js-aside-point');

  if (!menu) return;

  let pointsTimeout = null;
  let closeTimeout = null;

  const openAside = () => {
    if (closeTimeout) {
      clearTimeout(closeTimeout);
      closeTimeout = null;
    }

    aside.classList.add('active');
    menu.classList.add('active');

    pointsTimeout = setTimeout(() => {
      points.forEach(point => point.classList.add('active'));
    }, 500);
  };

  const closeAside = () => {
    if (pointsTimeout) {
      clearTimeout(pointsTimeout);
      pointsTimeout = null;
    }

    points.forEach(point => point.classList.remove('active'));

    closeTimeout = setTimeout(() => {
      aside.classList.remove('active');
      menu.classList.remove('active');
    }, 500);
  };

  // Открытие
  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openAside();
    });
  });

  // Закрытие по кнопкам
  closeButtons.forEach(btn => {
    btn.addEventListener('click', closeAside);
  });

  // Закрытие по ссылке
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      closeAside();
    }
  });

  // Закрытие по клику вне aside
  document.addEventListener('click', (e) => {
    const clickedOpenBtn = e.target.closest('.js-aside-open');

    if (
      aside.classList.contains('active') &&
      !aside.contains(e.target) &&
      !clickedOpenBtn
    ) {
      closeAside();
    }
  });

  // Закрытие по ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && aside.classList.contains('active')) {
      closeAside();
    }
  });
}*/


export function initAside() {
  const aside = document.querySelector('.js-aside');
  const openButtons = document.querySelectorAll('.js-aside-open');

  if (!aside || !openButtons.length) return;

  const menu = aside.querySelector('.js-aside-menu');
  const closeButtons = aside.querySelectorAll('.js-aside-close');
  const points = aside.querySelectorAll('.js-aside-point');

  const topMenu = document.querySelector('.js-top-menu');
  const topPoints = document.querySelectorAll('.js-top-point');

  if (!menu) return;

  let pointsTimeout = null;
  let closeTimeout = null;

  let topPointsTimeout = null;
  let topCloseTimeout = null;

  /* =========================
    TOP MENU (через top-hidden)
  ========================= */

  const hideTopMenu = () => {
    if (!topMenu) return;

    if (topPointsTimeout) {
      clearTimeout(topPointsTimeout);
      topPointsTimeout = null;
    }

    // 1. Сначала скрываем поинты
    topPoints.forEach(point => point.classList.add('top-hidden'));

    // 2. Потом контейнер
    topCloseTimeout = setTimeout(() => {
      topMenu.classList.add('top-hidden');
    }, 500);
  };

  const showTopMenu = () => {
    if (!topMenu) return;

    if (topCloseTimeout) {
      clearTimeout(topCloseTimeout);
      topCloseTimeout = null;
    }

    // 1. Сначала показываем контейнер
    topMenu.classList.remove('top-hidden');

    // 2. Потом поинты
    topPointsTimeout = setTimeout(() => {
      topPoints.forEach(point => point.classList.remove('top-hidden'));
    }, 500);
  };

  /* =========================
    ASIDE
  ========================= */

  const openAside = () => {
    if (closeTimeout) {
      clearTimeout(closeTimeout);
      closeTimeout = null;
    }

    // скрываем верхнее меню
    hideTopMenu();

    aside.classList.add('active');
    menu.classList.add('active');

    pointsTimeout = setTimeout(() => {
      points.forEach(point => point.classList.add('active'));

    }, 500);
  };

  const closeAside = () => {
    if (pointsTimeout) {
      clearTimeout(pointsTimeout);
      pointsTimeout = null;
    }

    // 1. Скрываем поинты aside
    points.forEach(point => point.classList.remove('active'));

    // 2. Потом закрываем контейнер aside
    closeTimeout = setTimeout(() => {
      aside.classList.remove('active');
      menu.classList.remove('active');

      // 👉 возвращаем верхнее меню
      showTopMenu();

    }, 500);
  };

  /* =========================
    EVENTS
  ========================= */

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      //e.stopPropagation();
      openAside();
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', closeAside);
  });

  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      closeAside();
    }
  });

  document.addEventListener('click', (e) => {
    const clickedOpenBtn = e.target.closest('.js-aside-open');

    if (
      aside.classList.contains('active') &&
      !aside.contains(e.target) &&
      !clickedOpenBtn
    ) {
      closeAside();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && aside.classList.contains('active')) {
      closeAside();
    }
  });
}