import { useEffect, useState } from 'react';

function calculateElapsed(startDateString) {
  const start = new Date(startDateString);
  const now = new Date();
  const diffMs = Math.max(0, now - start);

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

export default function RelationshipTimer({ startDate }) {
  const [elapsed, setElapsed] = useState(() => calculateElapsed(startDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(calculateElapsed(startDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [startDate]);

  const units = [
    { label: 'Өдөр', value: elapsed.days },
    { label: 'Цаг', value: elapsed.hours },
    { label: 'Минут', value: elapsed.minutes },
    { label: 'Секунд', value: elapsed.seconds },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto mt-8">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="bg-white/80 backdrop-blur-sm border border-rose-100 rounded-2xl p-4 sm:p-5 shadow-sm text-center"
        >
          <div className="font-serif text-3xl sm:text-4xl font-bold text-rose-500 tabular-nums">
            {String(unit.value).padStart(2, '0')}
          </div>
          <div className="text-xs uppercase tracking-widest text-stone-400 mt-1 font-medium">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
}