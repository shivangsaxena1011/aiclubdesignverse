import { useEffect } from 'react';

/**
 * Observes `.reveal-item` elements when the user has not requested reduced motion.
 * Elements stay visible by default; only off-screen items below the fold animate in gently.
 */
export function useRevealObserver(dependencyKey?: string) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.setAttribute('data-reveal', 'visible'));
      return;
    }

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.95) {
        el.setAttribute('data-reveal', 'visible');
      } else if (el.getAttribute('data-reveal') !== 'visible') {
        el.setAttribute('data-reveal', 'pending');
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [dependencyKey]);
}
