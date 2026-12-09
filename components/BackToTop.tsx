'use client';

import { cancelWheelMomentum } from '@/lib/smoothWheel';

interface BackToTopProps {
  scrollContainerId?: string;
  returnPath?: string;
}

export default function BackToTop({ scrollContainerId, returnPath }: BackToTopProps) {
  function handleClick() {
    if (returnPath && window.location.pathname !== returnPath) {
      window.history.pushState(null, '', returnPath);
    }

    cancelWheelMomentum();
    const scrollContainer = scrollContainerId
      ? document.getElementById(scrollContainerId)
      : window;
    scrollContainer?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-controls={scrollContainerId}
      className="self-center py-6 text-sm landscape:pb-10 tracking-wide transition-colors hover:text-gray-400"
    >
      BACK TO TOP
    </button>
  );
}
