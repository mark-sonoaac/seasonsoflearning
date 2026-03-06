import { useState, useEffect } from 'react';

const TZ = 'America/New_York';

export function formatNJTime(date) {
  return date.toLocaleTimeString('en-US', {
    timeZone: TZ,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

export function formatNJDate(date) {
  return date.toLocaleDateString('en-US', {
    timeZone: TZ,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function useClock() {
  const [time, setTime] = useState(formatNJTime(new Date()));
  const [date, setDate] = useState(formatNJDate(new Date()));

  useEffect(() => {
    const id = setInterval(() => {
      const now = new Date();
      setTime(formatNJTime(now));
      setDate(formatNJDate(now));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return { time, date };
}
