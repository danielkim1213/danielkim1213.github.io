import { cancelAnimatedScroll, scrollToYAnimated, scrollToYInstant } from './animatedScroll.js';

export const HEADER_OFFSET = 72;

export function targetScrollYForHash(hash) {
  if (!hash || hash === '#') return null;
  const id = hash.replace(/^#/, '');
  const el = document.getElementById(id);
  if (!el) return null;
  const y = el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - HEADER_OFFSET;
  return y;
}

export function navigateToHash(hash, { instant = false } = {}) {
  const top = targetScrollYForHash(hash);
  if (top == null) return;

  const syncUrl = () => {
    try {
      history.replaceState(null, '', hash);
    } catch {
      /* file:// */
    }
  };

  if (instant) {
    cancelAnimatedScroll();
    scrollToYInstant(top);
    syncUrl();
    return;
  }

  scrollToYAnimated(top, syncUrl);
}
