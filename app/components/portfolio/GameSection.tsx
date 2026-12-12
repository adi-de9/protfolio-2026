'use client';

import { useRef } from 'react';
import { useSound } from '../../hooks/use-sound-fx';

export default function GameSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { playSound } = useSound();

  const handleFullscreen = () => {
    playSound('switch');
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section id="arcade" className="hidden md:block py-14 sm:py-20 hairline-t scroll-mt-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="font-mono text-xs text-vermilion uppercase tracking-widest mb-2 font-semibold">
            Interactive Arcade
          </p>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-tight text-alabaster descender-safe">
            Shinobi{' '}
            <span className="font-serif italic font-normal text-vermilion">Strike</span>
          </h2>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-xs shrink-0">
          <button
            type="button"
            onClick={handleFullscreen}
            className="btn-awwwards h-10 px-4 rounded-full bg-charcoal hairline-box text-alabaster hover:border-vermilion/60 transition active:scale-95"
          >
            Fullscreen ⛶
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        style={{ height: 'min(760px, 82vh)', minHeight: '620px' }}
        className="relative w-full rounded-2xl overflow-hidden hairline-box bg-[#0f0a19] shadow-2xl"
      >
        <iframe
          src="/games/shinobi-strike.html"
          title="Shinobi Strike — 2D Arcade Typing Fighter"
          style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
          allow="fullscreen"
        />
      </div>
    </section>
  );
}
