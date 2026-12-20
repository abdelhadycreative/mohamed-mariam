import React from 'react';
import { Calendar, ChevronDown, MapPin, Heart } from 'lucide-react';
import {
  KATB_EL_KETAB_DATE,
  STORY_SCENES,
  WEDDING_DATE,
} from '../../data/scenes';
import { AudioPlayerState } from '../../hooks/useAudioPlayer';
import { CountdownTimer } from './CountdownTimer';
import { MusicControls } from './MusicControls';

interface StoryOverlayProps {
  progress: number;
  audio: AudioPlayerState;
  onJumpToScene: (progressTarget: number) => void;
}

export const StoryOverlay: React.FC<StoryOverlayProps> = ({
  progress,
  audio,
  onJumpToScene,
}) => {
  const activeScene =
    STORY_SCENES.find(
      (s) => progress >= s.startProgress && progress < s.endProgress
    ) || STORY_SCENES[STORY_SCENES.length - 1];

  const isDarkScene = Boolean(activeScene.isDarkTheme);

  return (
    <div className="story-hud">
      {/* Top Bar: Music Controls + 11-Scene Chapter Navigation */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        <MusicControls audio={audio} isDarkScene={isDarkScene} />

        <nav
          aria-label="فصول الحكاية"
          className="hud-interactive"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            padding: '6px 10px',
            borderRadius: '999px',
            background: isDarkScene
              ? 'rgba(34, 21, 32, 0.68)'
              : 'rgba(255, 249, 243, 0.84)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(217, 164, 91, 0.35)',
          }}
        >
          {STORY_SCENES.map((scene) => {
            const isActive = scene.id === activeScene.id;
            const target =
              scene.startProgress +
              (scene.endProgress - scene.startProgress) * 0.25;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => onJumpToScene(target)}
                title={scene.titleAr}
                aria-label={scene.titleAr}
                style={{
                  width: isActive ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '999px',
                  border: 'none',
                  cursor: 'pointer',
                  background: isActive
                    ? 'linear-gradient(90deg, #d9a45b, #f4a9b8)'
                    : isDarkScene
                      ? 'rgba(255,255,255,0.38)'
                      : 'rgba(140, 74, 88, 0.28)',
                  transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                  padding: 0,
                }}
              />
            );
          })}
        </nav>
      </div>

      {/* Bottom Cinematic Story Card with smooth key-based reveal animation */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '12px',
          width: '100%',
        }}
      >
        <div
          key={activeScene.id}
          className={`${
            isDarkScene ? 'romantic-card-dark' : 'romantic-card'
          } hud-interactive cinematic-text-enter`}
          style={{
            width:
              activeScene.id === 'emotional-ending'
                ? 'min(600px, 100%)'
                : 'min(470px, 100%)',
            padding: 'clamp(16px, 2.8vw, 26px)',
            alignSelf:
              activeScene.id === 'emotional-ending' ? 'center' : 'flex-start',
          }}
        >
          {/* Scene badge & date */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              flexWrap: 'wrap',
              marginBottom: '8px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                padding: '4px 12px',
                borderRadius: '999px',
                background: isDarkScene
                  ? 'rgba(244, 182, 194, 0.18)'
                  : 'rgba(217, 164, 91, 0.16)',
                color: isDarkScene ? '#ffd8df' : '#8c4a58',
              }}
            >
              {activeScene.titleAr}
            </span>

            {activeScene.dateAr && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '12px',
                  fontWeight: 600,
                  opacity: 0.9,
                }}
              >
                <Calendar size={13} />
                {activeScene.dateAr}
              </span>
            )}
          </div>

          {/* Quote / Emotional Message */}
          <p
            className="font-poetic"
            style={{
              fontSize:
                activeScene.id === 'emotional-ending'
                  ? 'clamp(16px, 2.3vw, 20px)'
                  : 'clamp(19px, 3vw, 26px)',
              lineHeight: 1.65,
              fontWeight: 700,
              whiteSpace: 'pre-line',
              marginBottom:
                activeScene.locationAr || activeScene.subtitleAr ? '10px' : '0',
            }}
          >
            {activeScene.quoteAr}
          </p>

          {/* Location */}
          {activeScene.locationAr && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 600,
                opacity: 0.88,
              }}
            >
              <MapPin size={14} style={{ flexShrink: 0, color: '#d9a45b' }} />
              <span>{activeScene.locationAr}</span>
            </div>
          )}

          {/* Subtitle */}
          {activeScene.subtitleAr && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '14px',
                fontWeight: 700,
                marginTop: '8px',
                color: isDarkScene ? '#ffd8df' : '#8c4a58',
              }}
            >
              <Heart size={14} />
              <span>{activeScene.subtitleAr}</span>
            </div>
          )}

          {/* Live Countdowns */}
          {activeScene.showKatbCountdown && (
            <CountdownTimer
              targetDate={KATB_EL_KETAB_DATE}
              label="العد التنازلي لكتب الكتاب (24 ديسمبر 2026)"
              isDark
            />
          )}

          {activeScene.showWeddingCountdown && (
            <CountdownTimer
              targetDate={WEDDING_DATE}
              label="العد التنازلي للفرح الكبير — قاعة جراند فينيسيا (20 مارس 2027)"
              isDark
            />
          )}
        </div>

        {/* Scroll Prompt at start */}
        {progress < 0.03 && (
          <div
            className="animate-float"
            style={{
              alignSelf: 'center',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'rgba(255, 249, 243, 0.86)',
              border: '1px solid rgba(217, 164, 91, 0.35)',
              fontSize: '12px',
              fontWeight: 700,
              color: '#8c4a58',
            }}
          >
            <span>اسحب أو مرّر للأسفل لبدء الرحلة</span>
            <ChevronDown size={15} />
          </div>
        )}
      </div>
    </div>
  );
};
