'use client';

import { useCallback } from 'react';
import dynamic from 'next/dynamic';
import { useSound } from '../../../hooks/use-sound-fx';

// Dynamically import Three.js StudioCanvas with ssr: false for optimal bundle and zero hydration mismatch
const DynamicStudioCanvas = dynamic(() => import('./StudioCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[320px] sm:h-[370px] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-vermilion border-t-transparent animate-spin" />
        <span className="font-mono text-xs text-stone">Loading 3D Studio...</span>
      </div>
    </div>
  ),
});

export default function StudioDeskCard() {
  const { playSound } = useSound();

  const handleWave = useCallback(() => {
    playSound('wave');
  }, [playSound]);

  return (
    <div className="overflow-hidden">
      <DynamicStudioCanvas mode="follow" onWaveTrigger={handleWave} />
    </div>
  );
}
