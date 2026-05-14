let rafId = null;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

export function cancelAnimatedScroll() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

export function scrollToYAnimated(targetY) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const y = Math.min(maxY, Math.max(0, targetY));

  if (prefersReduced) {
    cancelAnimatedScroll();
    window.scrollTo(0, y);
    return;
  }

  cancelAnimatedScroll();

  const startY = window.scrollY;
  const dy = y - startY;
  const distance = Math.abs(dy);
  if (distance < 2) {
    return;
  }

  const minMs = 380;
  const maxMs = 1300;
  const duration = Math.min(maxMs, Math.max(minMs, distance * 0.62));

  const t0 = performance.now();

  const step = (now) => {
    const elapsed = now - t0;
    const t = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(t);
    window.scrollTo(0, startY + dy * eased);
    if (t < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = null;
    }
  };

  rafId = requestAnimationFrame(step);
}
