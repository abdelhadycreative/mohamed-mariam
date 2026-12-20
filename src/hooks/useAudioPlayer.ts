import { useCallback, useEffect, useRef, useState } from 'react';

export interface AudioPlayerState {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  hasError: boolean;
  errorMessage: string | null;
  isReady: boolean;
  unlockAndPlay: () => Promise<void>;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  setVolume: (vol: number) => void;
}

/**
 * Continuous music controller for "khodni-leek.mp3" (خدني ليك — حمادة هلال).
 * Lives at the App root so it never restarts during scroll transitions.
 */
export function useAudioPlayer(): AudioPlayerState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.75);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const baseUrl = import.meta.env.BASE_URL || './';
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    const primarySrc = `${normalizedBase}audio/khodni-leek.mp3`;

    const audio = new Audio();
    audio.src = primarySrc;
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = volume;
    audio.setAttribute('playsinline', 'true');

    const handleCanPlay = () => {
      setIsReady(true);
      setHasError(false);
      setErrorMessage(null);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    const handleError = () => {
      // Try fallback path at root before reporting error
      if (!audio.dataset.triedFallback) {
        audio.dataset.triedFallback = 'true';
        audio.src = `${normalizedBase}khodni-leek.mp3`;
        audio.load();
        return;
      }
      setHasError(true);
      setIsPlaying(false);
      setErrorMessage('تعذر تحميل ملف الصوت (khodni-leek.mp3)');
    };

    audio.addEventListener('canplaythrough', handleCanPlay);
    audio.addEventListener('loadeddata', handleCanPlay);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    audioRef.current = audio;

    return () => {
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.removeEventListener('loadeddata', handleCanPlay);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  const unlockAndPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.muted = isMuted;
      audio.volume = isMuted ? 0 : volume;
      await audio.play();
      setIsPlaying(true);
      setHasError(false);
      setErrorMessage(null);
    } catch {
      // Gracefully handle browser autoplay restriction or missing file
      setIsPlaying(false);
    }
  }, [isMuted, volume]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await unlockAndPlay();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [unlockAndPlay]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    setIsMuted((prev) => {
      const next = !prev;
      if (audio) {
        audio.muted = next;
      }
      return next;
    });
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      if (clamped > 0 && audioRef.current.muted) {
        audioRef.current.muted = false;
        setIsMuted(false);
      }
    }
  }, []);

  return {
    isPlaying,
    isMuted,
    volume,
    hasError,
    errorMessage,
    isReady,
    unlockAndPlay,
    togglePlay,
    toggleMute,
    setVolume,
  };
}
