const SCROLL_THRESHOLD = 100;
const HEADER_SELECTOR = '.header__line-top';
const FIXED_CLASS = 'fixed';
const SKELETON_CLASS = 'header__line-top-skeleton';
const MOBILE_MQ = window.matchMedia('(max-width: 1000px)');

const isMobile = () => MOBILE_MQ.matches;

export function initFixedHead() {
  const headerLineTop = document.querySelector(HEADER_SELECTOR);

  if (!headerLineTop) return;

  let isFixed = false;
  let skeleton = null;
  let ticking = false;

  const getHeaderHeight = () => headerLineTop.offsetHeight;

  const createSkeleton = () => {
    const skeletonDiv = document.createElement('div');
    skeletonDiv.className = SKELETON_CLASS;
    skeletonDiv.style.height = getHeaderHeight() + 'px';
    skeletonDiv.style.width = '100%';
    skeletonDiv.style.backgroundColor = 'transparent';
    skeletonDiv.style.pointerEvents = 'none';
    return skeletonDiv;
  };

  const addSkeleton = () => {
    if (skeleton) return;
    skeleton = createSkeleton();
    headerLineTop.parentNode.insertBefore(skeleton, headerLineTop);
  };

  const removeSkeleton = () => {
    if (skeleton?.parentNode) {
      skeleton.parentNode.removeChild(skeleton);
    }
    skeleton = null;
  };

  const updateSkeletonHeight = () => {
    if (skeleton && isFixed) {
      skeleton.style.height = getHeaderHeight() + 'px';
    }
  };

  const applyFixed = () => {
    if (isFixed) return;
    isFixed = true;
    headerLineTop.classList.add(FIXED_CLASS);
    addSkeleton();
  };

  const removeFixed = () => {
    if (!isFixed) return;
    isFixed = false;
    headerLineTop.classList.remove(FIXED_CLASS);
    removeSkeleton();
  };

  const checkScroll = () => {
    if (!isMobile()) {
      removeFixed();
      return;
    }

    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollY > SCROLL_THRESHOLD) {
      applyFixed();
    } else {
      removeFixed();
    }
  };

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        checkScroll();
        ticking = false;
      });
      ticking = true;
    }
  };

  const onResize = () => {
    if (!isMobile()) {
      removeFixed();
      return;
    }

    if (isFixed) {
      updateSkeletonHeight();
    }

    checkScroll();
  };

  const onBreakpointChange = () => {
    if (!isMobile()) {
      removeFixed();
      return;
    }

    checkScroll();
  };

  checkScroll();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  MOBILE_MQ.addEventListener('change', onBreakpointChange);
}
