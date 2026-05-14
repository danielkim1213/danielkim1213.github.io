let rafId = null;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function getScrollY() {
  return window.scrollY ?? window.pageYOffset ?? document.documentElement.scrollTop ?? 0;
}

function getMaxScrollY() {
  const se = document.scrollingElement ?? document.documentElement;
  return Math.max(0, se.scrollHeight - window.innerHeight);
}

function setScrollY(y) {
  const top = Math.max(0, Math.round(y));
  try {
    window.scrollTo({ left: 0, top, behavior: 'instant' });
  } catch {
    window.scrollTo(0, top);
  }
  const se = document.scrollingElement ?? document.documentElement;
  if (se) {
    se.scrollTop = top;
  }
}

export function cancelAnimatedScroll() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

export function scrollToYInstant(y) {
  cancelAnimatedScroll();
  const maxY = getMaxScrollY();
  setScrollY(Math.min(maxY, Math.max(0, y)));
}

export function scrollToYAnimated(targetY, onComplete) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const maxY = getMaxScrollY();
  const y = Math.min(maxY, Math.max(0, targetY));

  if (prefersReduced) {
    cancelAnimatedScroll();
    setScrollY(y);
    onComplete?.();
    return;
  }

  cancelAnimatedScroll();

  const startY = getScrollY();
  const dy = y - startY;
  const distance = Math.abs(dy);
  if (distance < 2) {
    onComplete?.();
    return;
  }

  const minMs = 420;
  const maxMs = 1400;
  const duration = Math.min(maxMs, Math.max(minMs, distance * 0.55));

  const t0 = performance.now();

  const step = (now) => {
    const elapsed = now - t0;
    const t = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(t);
    setScrollY(startY + dy * eased);
    if (t < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = null;
      setScrollY(y);
      onComplete?.();
    }
  };

  rafId = requestAnimationFrame(step);
}
