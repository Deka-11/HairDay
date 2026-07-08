import React from 'react';

interface TimeSelectProps {
  times: string[];
  selected?: string;
  onSelect: (time: string) => void;
  bookedTimes?: string[];
}

export const TimeSelect: React.FC<TimeSelectProps> = ({
  times,
  selected,
  onSelect,
  bookedTimes = [],
}) => {
  return (
    <div className="grid grid-cols-4 gap-2">
      {times.map((time) => {
        const isBooked = bookedTimes.includes(time);
        const isSelected = selected === time;
        
        return (
          <button
            key={time}
            onClick={() => !isBooked && onSelect(time)}
            disabled={isBooked}
            className={`h-11 px-3 rounded-lg font-bold text-sm transition-all duration-200 ${
              isSelected
                ? 'bg-gray-700 text-yellow border-2 border-yellow'
                : isBooked
                  ? 'bg-gray-400 text-gray-100 border border-gray-300 cursor-not-allowed'
                  : 'bg-gray-700 text-gray-200 border border-gray-600 hover:bg-gray-600 hover:text-gray-100 cursor-pointer'
            }`}
            title={isBooked ? 'Horário já agendado' : ''}
          >
            {time}
          </button>
        );
      })}
    </div>
  );
};
