import React, { useEffect, useState } from 'react';
import { CalendarBlank, CaretDown, CaretLeft, CaretRight } from 'phosphor-react';
import { Appointment } from '../models/appointment';

interface DatePickerCalendarProps {
  selectedDate: string;
  appointments?: Appointment[];
  onDateSelect: (date: string) => void;
  size?: 'full' | 'compact';
}

export const DatePickerCalendar: React.FC<DatePickerCalendarProps> = ({
  selectedDate,
  appointments = [],
  onDateSelect,
  size = 'full',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(
    new Date(`${selectedDate || new Date().toISOString().split('T')[0]}T00:00:00`)
  );

  useEffect(() => {
    if (selectedDate) {
      setCurrentMonth(new Date(`${selectedDate}T00:00:00`));
    }
  }, [selectedDate]);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) {
      return '';
    }

    return new Date(dateStr + 'T00:00:00').toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('pt-BR', {
      month: 'long',
      year: 'numeric',
    });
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
    setIsOpen(false);
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="p-2"></div>);
    }

    // Days of month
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
          className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold transition-all ${
            isSelected
              ? 'bg-sky-300 text-gray-900'
              : hasApts
                ? 'border border-yellow bg-gray-500 text-yellow'
                : 'text-white hover:bg-gray-500'
          }`}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  const triggerClassName =
    size === 'compact'
      ? 'h-12 w-[152px] rounded-xl border border-gray-600 bg-gray-800 pl-3 pr-3 text-sm text-gray-100'
      : 'h-12 w-full rounded-xl border border-gray-600 bg-gray-700 pl-3 pr-3 text-sm text-gray-100';

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`${triggerClassName} flex items-center justify-between outline-none transition-colors focus:border-yellow`}
      >
        <span className="flex items-center gap-2">
          <CalendarBlank size={18} className="text-yellow" />
          <span>{formatDate(selectedDate) || 'dd/mm/aaaa'}</span>
        </span>
        <CaretDown size={20} className="text-gray-100 flex-shrink-0 ml-2" />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[272px] rounded-lg border border-gray-400 bg-gray-500 p-4 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="rounded-lg p-2 transition-colors hover:bg-gray-500"
            >
              <CaretLeft size={20} className="text-white" />
            </button>
            <h3 className="font-bold capitalize text-white">{formatMonthYear(currentMonth)}</h3>
            <button
              type="button"
              onClick={handleNextMonth}
              className="rounded-lg p-2 transition-colors hover:bg-gray-500"
            >
              <CaretRight size={20} className="text-white" />
            </button>
          </div>

          <div className="mb-2 grid grid-cols-7 gap-1 text-xs text-white">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'].map((day) => (
              <div key={day} className="p-2 text-center font-bold">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">{renderCalendarDays()}</div>

          <div className="mt-3 flex items-center justify-between text-sm text-sky-200">
            <button type="button" onClick={() => setIsOpen(false)}>
              Fechar
            </button>
            <button
              type="button"
              onClick={() => {
                onDateSelect('');
                setIsOpen(false);
              }}
            >
              Limpar
            </button>
            <button
              type="button"
              onClick={() => {
                const today = new Date().toISOString().split('T')[0];
                onDateSelect(today);
                setIsOpen(false);
              }}
            >
              Hoje
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
