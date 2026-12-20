import React from 'react';

interface LoadingScreenProps {
  progress: number;
  isVisible: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ progress, isVisible }) => {
  if (!isVisible) return null;

  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at center, #fff9f2 0%, #f7e4d4 65%, #f2d3c6 100%)',
        transition: 'opacity 0.7s ease, visibility 0.7s ease',
        padding: '24px',
        textAlign: 'center',
      }}
    >
      <div
        className="animate-float"
        style={{
          fontSize: '42px',
          marginBottom: '16px',
          filter: 'drop-shadow(0 8px 16px rgba(140, 74, 88, 0.2))',
        }}
      >
        ❤️
      </div>
      <h1
        className="font-poetic gold-text"
        style={{
          fontSize: 'clamp(28px, 5vw, 46px)',
          fontWeight: 700,
          marginBottom: '8px',
        }}
      >
        محمد &amp; مريم
      </h1>
      <p
        style={{
          fontSize: '15px',
          color: '#705456',
          marginBottom: '28px',
        }}
      >
        جاري تجهيز عالم حكايتنا...
      </p>

      <div
        style={{
          width: 'min(300px, 80vw)',
          height: '8px',
          borderRadius: '999px',
          background: 'rgba(217, 164, 91, 0.22)',
          overflow: 'hidden',
          boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.08)',
        }}
      >
        <div
          style={{
            width: `${clamped}%`,
            height: '100%',
            borderRadius: '999px',
            background: 'linear-gradient(90deg, #d9a45b, #f4a9b8)',
            transition: 'width 0.25s ease-out',
          }}
        />
      </div>

      <span
        style={{
          marginTop: '10px',
          fontSize: '13px',
          fontWeight: 700,
          color: '#8c4a58',
        }}
      >
        {clamped}%
      </span>
    </div>
  );
};
