import { useEffect } from 'react';

/**
 * Observes `.reveal-item` and `.reveal-clip` elements when the user has not requested
 * reduced motion. Uses generous positive rootMargin so elements reveal smoothly ahead of
 * reaching the viewport center and never appear stuck blank during normal scrolling.
 */
export function useRevealObserver(dependencyKey?: string) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(
      document.querySelectorAll<HTMLElement>('.reveal-item, .reveal-clip')
    );

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.setAttribute('data-reveal', 'visible'));
      return;
    }

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '220px 0px 220px 0px' }
    );

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportHeight * 1.05) {
        el.setAttribute('data-reveal', 'visible');
      } else if (el.getAttribute('data-reveal') !== 'visible') {
        el.setAttribute('data-reveal', 'pending');
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [dependencyKey]);
}
