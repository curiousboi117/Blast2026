import React, { useState, useEffect } from 'react';
import { SYMPOSIUM_DETAILS } from '../data/mockData';

export const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date(SYMPOSIUM_DETAILS.targetDateISO).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = Math.max(0, targetDate - now);

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 my-6">
      {[
        { label: 'DAYS', value: timeLeft.days },
        { label: 'HOURS', value: timeLeft.hours },
        { label: 'MINS', value: timeLeft.minutes },
        { label: 'SECS', value: timeLeft.seconds }
      ].map((item, index) => (
        <div
          key={index}
          className="relative group flex flex-col items-center justify-center w-20 h-22 sm:w-24 sm:h-26 rounded-2xl glass-panel border border-cyan-500/20 shadow-lg shadow-cyan-950/30 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="text-2xl sm:text-3xl font-extrabold font-display bg-gradient-to-r from-cyan-400 via-sky-200 to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
            {String(item.value).padStart(2, '0')}
          </span>
          <span className="text-[10px] tracking-widest font-semibold text-slate-400 uppercase mt-1">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};
