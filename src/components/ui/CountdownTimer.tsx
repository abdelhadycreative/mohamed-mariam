import React from 'react';
import { useCountdown } from '../../utils/countdown';

interface CountdownTimerProps {
  targetDate: Date;
  label: string;
  isDark?: boolean;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetDate,
  label,
  isDark = false,
}) => {
  const { days, hours, minutes, seconds, isPast } = useCountdown(targetDate);

  const items = [
    { value: days, unit: 'يوم' },
    { value: hours, unit: 'ساعة' },
    { value: minutes, unit: 'دقيقة' },
    { value: seconds, unit: 'ثانية' },
  ];

  return (
    <div style={{ marginTop: '14px' }}>
      <div
        style={{
          fontSize: '12px',
          fontWeight: 700,
          marginBottom: '8px',
          color: isDark ? '#f4b6c2' : '#8c4a58',
        }}
      >
        {label}
      </div>

      {isPast ? (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: '14px',
            background: 'rgba(217, 164, 91, 0.2)',
            fontSize: '14px',
            fontWeight: 700,
          }}
        >
          اليوم المنتظر قد حان! ❤️
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(52px, 1fr))',
            gap: '8px',
          }}
        >
          {items.map((item) => (
            <div
              key={item.unit}
              style={{
                padding: '8px 6px',
                borderRadius: '14px',
                background: isDark
                  ? 'rgba(255, 255, 255, 0.08)'
                  : 'rgba(217, 164, 91, 0.14)',
                border: isDark
                  ? '1px solid rgba(244, 182, 194, 0.25)'
                  : '1px solid rgba(217, 164, 91, 0.3)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 'clamp(17px, 2.5vw, 22px)',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  color: isDark ? '#ffe3b8' : '#8c4a58',
                }}
              >
                {String(item.value).padStart(2, '0')}
              </div>
              <div
                style={{
                  fontSize: '11px',
                  opacity: 0.8,
                  marginTop: '2px',
                }}
              >
                {item.unit}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
