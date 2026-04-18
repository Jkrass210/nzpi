export function initDropDownCatalog() {
  const dropDowns = document.querySelectorAll('.drop-down-catalog');

  if (!dropDowns.length) return;

  dropDowns.forEach(dropDown => {
    const button = dropDown.querySelector('.drop-down-catalog__btn');
    const box = dropDown.querySelector('.drop-down-catalog__box');
    const links = dropDown.querySelectorAll('.drop-down-catalog__link');

    if (!button || !box) return;

    const open = () => {
      button.classList.add('active');
      box.classList.add('active');
    };

    const close = () => {
      button.classList.remove('active');
      box.classList.remove('active');
    };

    const toggle = (e) => {
      e.stopPropagation();

      const isActive = button.classList.contains('active');
      isActive ? close() : open();
    };

    // Клик по кнопке
    button.addEventListener('click', toggle);

    // Клик по ссылке
    links.forEach(link => {
      link.addEventListener('click', close);
    });

    // Клик вне дропдауна
    document.addEventListener('click', (e) => {
      if (!dropDown.contains(e.target)) {
        close();
      }
    });

    // Закрытие по ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && button.classList.contains('active')) {
        close();
      }
    });
  });
}