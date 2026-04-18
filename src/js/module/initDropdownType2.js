export function initDropdownType2() {
  const DROPDOWN_SELECTOR = '.drop-down-type-2';
  const BTN_SELECTOR = '.drop-down-type-2__btn';
  const SUBMIT_SELECTOR = '.drop-down-type-2__submit';

  // Проверка наличия
  if (!document.querySelector(DROPDOWN_SELECTOR)) return;

  const closeAll = () => {
    document.querySelectorAll(DROPDOWN_SELECTOR).forEach(el => {
      el.classList.remove('active');
    });
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest(BTN_SELECTOR);
    const submit = e.target.closest(SUBMIT_SELECTOR);
    const dropdown = e.target.closest(DROPDOWN_SELECTOR);
    const asideBtn = e.target.closest('.aside__btn-open');

    // 👉 кнопка aside всегда закрывает dropdown
    if (asideBtn) {
      console.log(asideBtn)
      closeAll();
      return;
    }

    // Кнопка открытия dropdown
    if (btn) {
      e.preventDefault();

      const parent = btn.closest(DROPDOWN_SELECTOR);
      const isActive = parent.classList.contains('active');

      closeAll();

      if (!isActive) {
        parent.classList.add('active');
      }

      return;
    }

    // Кнопка "Применить"
    if (submit) {
      e.preventDefault();

      const parent = submit.closest(DROPDOWN_SELECTOR);
      if (parent) parent.classList.remove('active');

      return;
    }

    // Клик вне dropdown
    if (!dropdown) {
      closeAll();
    }
  });

  // Закрытие по Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAll();
    }
  });
}