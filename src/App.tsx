import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ScrollVideoCanvas } from './components/ScrollVideoCanvas';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { OpeningScreen } from './components/ui/OpeningScreen';
import { StoryOverlay } from './components/ui/StoryOverlay';
import { useAudioPlayer } from './hooks/useAudioPlayer';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [loadProgress, setLoadProgress] = useState(5);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const audio = useAudioPlayer();

  const handleLoadProgress = useCallback((percent: number) => {
    setLoadProgress((prev) => Math.max(prev, percent));
  }, []);

  const handleFramesReady = useCallback(() => {
    setLoadProgress(100);
    window.setTimeout(() => {
      setIsLoaded(true);
    }, 300);
  }, []);

  // Initialize Lenis + GSAP ScrollTrigger
  useEffect(() => {
    if (!trackRef.current) return;

    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: trackRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => {
      trigger.kill();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleStartStory = useCallback(() => {
    setHasStarted(true);
    void audio.unlockAndPlay();
  }, [audio]);

  const handleJumpToScene = useCallback((targetProgress: number) => {
    if (!trackRef.current || !lenisRef.current) return;
    const maxScroll = trackRef.current.scrollHeight - window.innerHeight;
    const targetY = Math.max(0, Math.min(maxScroll, targetProgress * maxScroll));
    lenisRef.current.scrollTo(targetY, { duration: 1.6 });
  }, []);

  return (
    <main>
      <LoadingScreen progress={loadProgress} isVisible={!isLoaded} />

      <OpeningScreen
        isVisible={isLoaded && !hasStarted}
        onStart={handleStartStory}
      />

      <ScrollVideoCanvas
        progress={scrollProgress}
        onLoadProgress={handleLoadProgress}
        onReady={handleFramesReady}
      />

      {hasStarted && (
        <StoryOverlay
          progress={scrollProgress}
          audio={audio}
          onJumpToScene={handleJumpToScene}
        />
      )}

      {/* Virtual Scroll Track driving GSAP ScrollTrigger */}
      <div ref={trackRef} className="scroll-track" aria-hidden="true" />
    </main>
  );
};

export default App;
