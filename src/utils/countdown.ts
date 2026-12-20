import { useEffect, useState } from 'react';
import { CountdownValues } from '../types/story';

export function calculateCountdown(targetDate: Date): CountdownValues {
  const now = Date.now();
  const diff = targetDate.getTime() - now;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isPast: false,
  };
}

export function useCountdown(targetDate: Date): CountdownValues {
  const [values, setValues] = useState<CountdownValues>(() => calculateCountdown(targetDate));

  useEffect(() => {
    const update = () => setValues(calculateCountdown(targetDate));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  return values;
}
