import React from 'react';
import { CaretLeft, CaretRight } from 'phosphor-react';
import { ButtonIcon } from '../components';

interface DateSelectorProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

export const DateSelector: React.FC<DateSelectorProps> = ({
  selectedDate,
  onDateChange,
}) => {
  const handlePreviousDay = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() - 1);
    onDateChange(date.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() + 1);
    onDateChange(date.toISOString().split('T')[0]);
  };

  const handleTodayClick = () => {
    onDateChange(new Date().toISOString().split('T')[0]);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('pt-BR', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="flex items-center justify-between bg-gray-800 rounded-lg p-4 border border-gray-700 mb-6">
      <ButtonIcon icon={<CaretLeft size={24} />} onClick={handlePreviousDay} />
      <div className="text-center">
        <p className="text-sm text-gray-400">Selecione a data</p>
        <p className="text-lg font-bold text-white capitalize">{formatDate(selectedDate)}</p>
      </div>
      <ButtonIcon icon={<CaretRight size={24} />} onClick={handleNextDay} />
      <button
        onClick={handleTodayClick}
        className="ml-4 px-3 py-2 bg-yellow text-gray-900 font-bold rounded-lg hover:bg-yellow-dark transition-colors"
      >
        Hoje
      </button>
    </div>
  );
};
