export interface SceneFramesMeta {
  sceneIndex: number; // 1..11
  folder: string; // e.g. 'scene-01'
  frameCount: number; // 72
}

export const FRAMES_CONFIG: SceneFramesMeta[] = [
  { sceneIndex: 1, folder: 'scene-01', frameCount: 72 },
  { sceneIndex: 2, folder: 'scene-02', frameCount: 72 },
  { sceneIndex: 3, folder: 'scene-03', frameCount: 72 },
  { sceneIndex: 4, folder: 'scene-04', frameCount: 72 },
  { sceneIndex: 5, folder: 'scene-05', frameCount: 72 },
  { sceneIndex: 6, folder: 'scene-06', frameCount: 72 },
  { sceneIndex: 7, folder: 'scene-07', frameCount: 72 },
  { sceneIndex: 8, folder: 'scene-08', frameCount: 72 },
  { sceneIndex: 9, folder: 'scene-09', frameCount: 72 },
  { sceneIndex: 10, folder: 'scene-10', frameCount: 72 },
  { sceneIndex: 11, folder: 'scene-11', frameCount: 72 },
];

export const TOTAL_FRAMES = FRAMES_CONFIG.reduce(
  (sum, item) => sum + item.frameCount,
  0
);

export function getFrameUrl(sceneIdxZeroBased: number, frameIdxZeroBased: number): string {
  const baseUrl = import.meta.env.BASE_URL || './';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const sceneMeta = FRAMES_CONFIG[sceneIdxZeroBased] || FRAMES_CONFIG[0];
  const frameNum = Math.min(
    sceneMeta.frameCount,
    Math.max(1, frameIdxZeroBased + 1)
  );
  const paddedFrame = String(frameNum).padStart(4, '0');
  return `${normalizedBase}frames/${sceneMeta.folder}/${paddedFrame}.webp`;
}
