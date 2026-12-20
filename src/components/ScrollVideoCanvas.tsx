import React, { useCallback, useEffect, useRef } from 'react';
import { FRAMES_CONFIG, TOTAL_FRAMES, getFrameUrl } from '../data/framesConfig';

interface ScrollVideoCanvasProps {
  progress: number;
  onLoadProgress?: (percent: number) => void;
  onReady?: () => void;
}

/**
 * Maps normalized scroll progress [0..1] to (sceneIdx, frameIdx) and globalFrameIdx
 */
function progressToFrameLocation(progress: number) {
  const clamped = Math.max(0, Math.min(0.99999, progress));
  const globalFloat = clamped * (TOTAL_FRAMES - 1);
  const globalIndex = Math.round(globalFloat);

  let remaining = globalIndex;
  for (let s = 0; s < FRAMES_CONFIG.length; s++) {
    const count = FRAMES_CONFIG[s].frameCount;
    if (remaining < count) {
      return { sceneIdx: s, frameIdx: remaining, globalIndex };
    }
    remaining -= count;
  }
  const lastScene = FRAMES_CONFIG.length - 1;
  return {
    sceneIdx: lastScene,
    frameIdx: FRAMES_CONFIG[lastScene].frameCount - 1,
    globalIndex: TOTAL_FRAMES - 1,
  };
}

export const ScrollVideoCanvas: React.FC<ScrollVideoCanvasProps> = ({
  progress,
  onLoadProgress,
  onReady,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const loadingSetRef = useRef<Set<number>>(new Set());
  const lastDrawnIndexRef = useRef<number>(-1);
  const readyFiredRef = useRef(false);

  const loadSingleFrame = useCallback(
    (globalIdx: number, sceneIdx: number, frameIdx: number): Promise<void> => {
      if (imagesRef.current.has(globalIdx) || loadingSetRef.current.has(globalIdx)) {
        return Promise.resolve();
      }
      loadingSetRef.current.add(globalIdx);

      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          imagesRef.current.set(globalIdx, img);
          loadingSetRef.current.delete(globalIdx);
          resolve();
        };
        img.onerror = () => {
          loadingSetRef.current.delete(globalIdx);
          resolve();
        };
        img.src = getFrameUrl(sceneIdx, frameIdx);
      });
    },
    []
  );

  // Draw a frame onto the responsive cover canvas
  const drawFrame = useCallback((targetGlobalIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let img = imagesRef.current.get(targetGlobalIdx);

    // Fallback to nearest loaded frame to prevent blank flashes during fast jumps
    if (!img) {
      let bestDist = Infinity;
      for (const [idx, candidate] of imagesRef.current.entries()) {
        const dist = Math.abs(idx - targetGlobalIdx);
        if (dist < bestDist) {
          bestDist = dist;
          img = candidate;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Responsive cover scaling centered on characters (no stretching)
    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const offsetX = (cw - drawW) * 0.5;
    const offsetY = (ch - drawH) * 0.48;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    lastDrawnIndexRef.current = targetGlobalIdx;
  }, []);

  // Resize canvas cleanly on desktop & mobile
  useEffect(() => {
    const updateSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      if (lastDrawnIndexRef.current >= 0) {
        drawFrame(lastDrawnIndexRef.current);
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [drawFrame]);

  // Progressive Preloading: Scene 01 immediately -> Scenes 02..11 in background batches
  useEffect(() => {
    let cancelled = false;

    const runPreload = async () => {
      const scene1Count = FRAMES_CONFIG[0].frameCount;
      let loadedScene1 = 0;

      // Load Scene 01 in small parallel batches
      const batchSize = 8;
      for (let start = 0; start < scene1Count; start += batchSize) {
        if (cancelled) return;
        const batch: Promise<void>[] = [];
        for (let f = start; f < Math.min(scene1Count, start + batchSize); f++) {
          batch.push(
            loadSingleFrame(f, 0, f).then(() => {
              loadedScene1++;
              onLoadProgress?.(Math.round((loadedScene1 / scene1Count) * 100));
            })
          );
        }
        await Promise.all(batch);
        if (start === 0) {
          drawFrame(0);
        }
      }

      if (!cancelled && !readyFiredRef.current) {
        readyFiredRef.current = true;
        onLoadProgress?.(100);
        onReady?.();
      }

      // Background preload Scenes 02..11
      let globalOffset = scene1Count;
      for (let s = 1; s < FRAMES_CONFIG.length; s++) {
        if (cancelled) return;
        const count = FRAMES_CONFIG[s].frameCount;
        for (let start = 0; start < count; start += 6) {
          if (cancelled) return;
          const batch: Promise<void>[] = [];
          for (let f = start; f < Math.min(count, start + 6); f++) {
            batch.push(loadSingleFrame(globalOffset + f, s, f));
          }
          await Promise.all(batch);
        }
        globalOffset += count;
      }
    };

    void runPreload();
    return () => {
      cancelled = true;
    };
  }, [drawFrame, loadSingleFrame, onLoadProgress, onReady]);

  // Synchronize canvas frame with scroll progress & prioritize surrounding frames on jump
  useEffect(() => {
    const { sceneIdx, frameIdx, globalIndex } = progressToFrameLocation(progress);

    if (!imagesRef.current.has(globalIndex)) {
      void loadSingleFrame(globalIndex, sceneIdx, frameIdx).then(() => {
        drawFrame(globalIndex);
      });
    } else {
      drawFrame(globalIndex);
    }
  }, [progress, drawFrame, loadSingleFrame]);

  return (
    <div className="canvas-stage">
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          backgroundColor: '#1b1216',
        }}
      />
      {/* Soft cinematic gradient scrim for crisp Arabic RTL legibility */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'linear-gradient(to top, rgba(22, 12, 16, 0.56) 0%, rgba(22, 12, 16, 0.16) 34%, transparent 62%)',
        }}
      />
    </div>
  );
};
