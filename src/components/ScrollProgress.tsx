import React, { useEffect, useState } from 'react';

export const ScrollProgress: React.FC = () => {
  const [supportsNativeTimeline, setSupportsNativeTimeline] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const nativeSupported =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline: scroll()');

    setSupportsNativeTimeline(nativeSupported);
    if (nativeSupported) return;

    let rafId = 0;
    const update = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setProgress(ratio);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        className={`h-full w-full origin-left bg-coral ${
          supportsNativeTimeline ? 'scroll-progress-native' : ''
        }`}
        style={
          supportsNativeTimeline
            ? undefined
            : { transform: `scaleX(${progress})` }
        }
      />
    </div>
  );
};
