import React from 'react';
import { Sparkles, Volume2 } from 'lucide-react';

interface OpeningScreenProps {
  isVisible: boolean;
  onStart: () => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({ isVisible, onStart }) => {
  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        background:
          'radial-gradient(circle at 50% 35%, rgba(255, 248, 240, 0.88) 0%, rgba(247, 226, 212, 0.94) 55%, rgba(242, 206, 198, 0.96) 100%)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <div
        className="romantic-card"
        style={{
          maxWidth: '520px',
          width: '100%',
          padding: 'clamp(28px, 5vw, 48px) clamp(20px, 4vw, 36px)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '999px',
            background: 'rgba(217, 164, 91, 0.14)',
            border: '1px solid rgba(217, 164, 91, 0.35)',
            fontSize: '13px',
            fontWeight: 600,
            color: '#8c4a58',
            marginBottom: '20px',
          }}
        >
          <Sparkles size={15} />
          <span>دعوة زفاف تفاعلية</span>
        </div>

        <h1
          className="font-poetic gold-text"
          style={{
            fontSize: 'clamp(34px, 7vw, 56px)',
            lineHeight: 1.25,
            fontWeight: 700,
            marginBottom: '10px',
          }}
        >
          محمد &amp; مريم
        </h1>

        <p
          className="font-poetic"
          style={{
            fontSize: 'clamp(18px, 3vw, 23px)',
            color: '#705456',
            marginBottom: '24px',
            lineHeight: 1.6,
          }}
        >
          فيلم قصير عن حكاية بدأت بنظرة في 18 أكتوبر 2020...
          <br />
          ومكملة العمر كله سوا
        </p>

        <button
          type="button"
          onClick={onStart}
          className="animate-pulse-glow"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            width: '100%',
            maxWidth: '280px',
            padding: '15px 28px',
            borderRadius: '999px',
            border: 'none',
            cursor: 'pointer',
            background: 'linear-gradient(135deg, #c98c44 0%, #e4b572 50%, #c87b8a 100%)',
            color: '#ffffff',
            fontSize: '18px',
            fontWeight: 700,
            fontFamily: 'inherit',
            boxShadow: '0 14px 30px rgba(140, 74, 88, 0.28)',
            transition: 'transform 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.03)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <span>ابدئي حكايتنا ❤️</span>
        </button>

        <div
          style={{
            marginTop: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            fontSize: '12px',
            color: '#705456',
            opacity: 0.88,
          }}
        >
          <Volume2 size={14} />
          <span>شغّل الصوت واستمتع بالرحلة بالتمرير (Scroll)</span>
        </div>
      </div>
    </div>
  );
};
