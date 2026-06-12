/**
 * Запускает callback после готовности DOM (не пропускает, если DOMContentLoaded уже прошёл).
 */
export function onReady(callback) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback, { once: true });
  } else {
    callback();
  }
}
