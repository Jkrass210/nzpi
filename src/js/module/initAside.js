const STORAGE_KEY = 'asideMenuClosed';
const DESKTOP_MQ = window.matchMedia('(min-width: 1401px)');

const isDesktop = () => DESKTOP_MQ.matches;

const isAsideClosedByUser = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
};

const persistAsideClosed = () => {
  if (!isDesktop()) return;

  try {
    localStorage.setItem(STORAGE_KEY, 'true');
  } catch {
    /* localStorage недоступен */
  }
};

const persistAsideOpen = () => {
  if (!isDesktop()) return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* localStorage недоступен */
  }
};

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

  const clearAsideTimers = () => {
    if (pointsTimeout) {
      clearTimeout(pointsTimeout);
      pointsTimeout = null;
    }

    if (closeTimeout) {
      clearTimeout(closeTimeout);
      closeTimeout = null;
    }
  };

  const clearTopTimers = () => {
    if (topPointsTimeout) {
      clearTimeout(topPointsTimeout);
      topPointsTimeout = null;
    }

    if (topCloseTimeout) {
      clearTimeout(topCloseTimeout);
      topCloseTimeout = null;
    }
  };

  /* =========================
    TOP MENU (через top-hidden)
  ========================= */

  const hideTopMenu = (instant = false) => {
    if (!topMenu) return;

    clearTopTimers();

    topPoints.forEach(point => point.classList.add('top-hidden'));

    if (instant) {
      topMenu.classList.add('top-hidden');
      return;
    }

    topCloseTimeout = setTimeout(() => {
      topMenu.classList.add('top-hidden');
    }, 500);
  };

  const showTopMenu = (instant = false) => {
    if (!topMenu) return;

    clearTopTimers();

    topMenu.classList.remove('top-hidden');

    if (instant) {
      topPoints.forEach(point => point.classList.remove('top-hidden'));
      return;
    }

    topPointsTimeout = setTimeout(() => {
      topPoints.forEach(point => point.classList.remove('top-hidden'));
    }, 500);
  };

  /* =========================
    ASIDE
  ========================= */

  const openAside = ({ instant = false, persist = true } = {}) => {
    clearAsideTimers();

    hideTopMenu(instant);

    aside.classList.add('active');
    menu.classList.add('active');

    if (instant) {
      points.forEach(point => point.classList.add('active'));
    } else {
      pointsTimeout = setTimeout(() => {
        points.forEach(point => point.classList.add('active'));
      }, 500);
    }

    if (persist) {
      persistAsideOpen();
    }
  };

  const closeAside = ({ instant = false, persist = true } = {}) => {
    clearAsideTimers();

    points.forEach(point => point.classList.remove('active'));

    const finishClose = () => {
      aside.classList.remove('active');
      menu.classList.remove('active');
      showTopMenu(instant);
    };

    if (instant) {
      finishClose();
    } else {
      closeTimeout = setTimeout(finishClose, 500);
    }

    if (persist) {
      persistAsideClosed();
    }
  };

  const applyDesktopInitialState = () => {
    if (isAsideClosedByUser()) {
      closeAside({ instant: true, persist: false });
      return;
    }

    openAside({ instant: true, persist: false });
  };

  const applyMobileInitialState = () => {
    closeAside({ instant: true, persist: false });
  };

  const applyInitialState = () => {
    if (isDesktop()) {
      applyDesktopInitialState();
    } else {
      applyMobileInitialState();
    }
  };

  /* =========================
    EVENTS
  ========================= */

  applyInitialState();

  DESKTOP_MQ.addEventListener('change', applyInitialState);

  openButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      openAside();
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      closeAside();
    });
  });

  menu.addEventListener('click', (e) => {
    if (!isDesktop() && e.target.closest('a')) {
      closeAside();
    }
  });

  document.addEventListener('click', (e) => {
    if (isDesktop()) return;

    const clickedOpenBtn = e.target.closest('.js-aside-open');

    if (
      aside.classList.contains('active') &&
      !aside.contains(e.target) &&
      !clickedOpenBtn
    ) {
      closeAside({ persist: false });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (isDesktop()) return;

    if (e.key === 'Escape' && aside.classList.contains('active')) {
      closeAside({ persist: false });
    }
  });
}
