import { useState, useEffect } from 'react';

interface PromotionCountdownProps {
  endDate: string;
}

export default function PromotionCountdown({ endDate }: PromotionCountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(endDate).getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div className="flex items-center justify-center gap-3">
      <div className="flex flex-col items-center bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
        <span className="text-2xl font-bold text-white">{timeLeft.days}</span>
        <span className="text-xs text-white/80">Jours</span>
      </div>
      <span className="text-2xl font-bold text-white">:</span>
      <div className="flex flex-col items-center bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
        <span className="text-2xl font-bold text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
        <span className="text-xs text-white/80">Heures</span>
      </div>
      <span className="text-2xl font-bold text-white">:</span>
      <div className="flex flex-col items-center bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
        <span className="text-2xl font-bold text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
        <span className="text-xs text-white/80">Min</span>
      </div>
      <span className="text-2xl font-bold text-white">:</span>
      <div className="flex flex-col items-center bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
        <span className="text-2xl font-bold text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
        <span className="text-xs text-white/80">Sec</span>
      </div>
    </div>
  );
}
