import React, { useState } from 'react';
import { CaretLeft, CaretRight } from 'phosphor-react';
import { Appointment } from '../models/appointment';

interface CalendarMiniProps {
  selectedDate: string;
  appointments: Appointment[];
  onDateSelect: (date: string) => void;
}

export const CalendarMini: React.FC<CalendarMiniProps> = ({
  selectedDate,
  appointments,
  onDateSelect,
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate + 'T00:00:00'));

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const hasAppointments = (year: number, month: number, day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appointments.some((apt) => apt.date === dateStr);
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleSelectDate = (day: number) => {
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const newDate = `${year}-${month}-${dayStr}`;
    onDateSelect(newDate);
  };

  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('pt-BR', {
      month: 'short',
      year: 'numeric',
    });
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Empty cells
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-1"></div>);
    }

    // Days
    for (let day = 1; day <= daysInMonth; day++) {
      const year = currentMonth.getFullYear();
      const month = currentMonth.getMonth();
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isSelected = dateStr === selectedDate;
      const hasApts = hasAppointments(year, month, day);

      days.push(
        <button
          key={day}
          onClick={() => handleSelectDate(day)}
          className={`p-1 rounded text-xs font-bold transition-all w-8 h-8 flex items-center justify-center ${
            isSelected
              ? 'bg-yellow text-gray-900'
              : hasApts
                ? 'bg-yellow text-gray-900 relative'
                : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          {day}
          {hasApts && !isSelected && <span className="absolute bottom-0 right-0 w-1 h-1 bg-gray-900 rounded-full"></span>}
        </button>
      );
    }

    return days;
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handlePrevMonth}
          className="p-1 hover:bg-gray-700 rounded transition-colors"
        >
          <CaretLeft size={16} className="text-yellow" />
        </button>
        <h3 className="text-white font-bold text-sm capitalize">{formatMonthYear(currentMonth)}</h3>
        <button
          onClick={handleNextMonth}
          className="p-1 hover:bg-gray-700 rounded transition-colors"
        >
          <CaretRight size={16} className="text-yellow" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-xs text-gray-400 mb-2">
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'].map((day) => (
          <div key={day} className="text-center font-bold p-1">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">{renderCalendarDays()}</div>
    </div>
  );
};
