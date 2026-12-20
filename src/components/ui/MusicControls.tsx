import React, { useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { AudioPlayerState } from '../../hooks/useAudioPlayer';

interface MusicControlsProps {
  audio: AudioPlayerState;
  isDarkScene: boolean;
}

export const MusicControls: React.FC<MusicControlsProps> = ({ audio, isDarkScene }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="hud-interactive"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 12px',
        borderRadius: '999px',
        background: isDarkScene ? 'rgba(34, 21, 32, 0.72)' : 'rgba(255, 249, 243, 0.85)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: '1px solid rgba(217, 164, 91, 0.4)',
        boxShadow: '0 10px 28px rgba(0, 0, 0, 0.12)',
        color: isDarkScene ? '#fff6ee' : '#3a2628',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <button
        type="button"
        onClick={() => void audio.togglePlay()}
        aria-label={audio.isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
        title={audio.isPlaying ? 'إيقاف مؤقت' : 'تشغيل خدني ليك — حمادة هلال'}
        style={{
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          border: 'none',
          background: 'linear-gradient(135deg, #d9a45b, #e38c9c)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          flexShrink: 0,
        }}
      >
        {audio.isPlaying ? <Pause size={15} /> : <Play size={15} />}
      </button>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          lineHeight: 1.2,
          minWidth: 0,
        }}
      >
        <span style={{ fontSize: '12px', fontWeight: 700, whiteSpace: 'nowrap' }}>
          خدني ليك
        </span>
        <span style={{ fontSize: '10px', opacity: 0.75, whiteSpace: 'nowrap' }}>
          {audio.hasError ? 'ملف الصوت غير متوفر' : 'حمادة هلال'}
        </span>
      </div>

      {audio.hasError ? (
        <span title={audio.errorMessage || 'تعذر تحميل الصوت'} style={{ color: '#e06b74', display: 'flex' }}>
          <AlertCircle size={16} />
        </span>
      ) : (
        <>
          <button
            type="button"
            onClick={audio.toggleMute}
            aria-label={audio.isMuted ? 'إلغاء كتم الصوت' : 'كتم الصوت'}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'inherit',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              padding: '4px',
            }}
          >
            {audio.isMuted || audio.volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <div
            style={{
              display: expanded ? 'flex' : 'none',
              alignItems: 'center',
              paddingLeft: '4px',
            }}
          >
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={audio.isMuted ? 0 : audio.volume}
              onChange={(e) => audio.setVolume(parseFloat(e.target.value))}
              aria-label="مستوى الصوت"
              className="volume-slider"
            />
          </div>

          <Music
            size={14}
            style={{
              opacity: audio.isPlaying ? 0.9 : 0.4,
              color: '#d9a45b',
            }}
          />
        </>
      )}
    </div>
  );
};
