import React from 'react';
import { Trash, User, MoonStars, CloudSun, SunHorizon } from 'phosphor-react';
import { ButtonIcon, DatePickerCalendar } from '../components';
import { Appointment } from '../models/appointment';

interface AppointmentsListProps {
  appointments: Appointment[];
  selectedDate: string;
  onDateSelect: (date: string) => void;
  onRemove: (id: string) => void;
}

export const AppointmentsList: React.FC<AppointmentsListProps> = ({
  appointments,
  selectedDate,
  onDateSelect,
  onRemove,
}) => {
  const groupByPeriod = (apts: Appointment[]) => {
    const morning: Appointment[] = [];
    const afternoon: Appointment[] = [];
    const evening: Appointment[] = [];

    apts.forEach((apt) => {
      const hour = parseInt(apt.time.split(':')[0]);
      if (hour < 12) {
        morning.push(apt);
      } else if (hour < 18) {
        afternoon.push(apt);
      } else {
        evening.push(apt);
      }
    });

    return { morning, afternoon, evening };
  };

  const periods = groupByPeriod(appointments);

  const getPeriodIcon = (title: string) => {
    if (title === 'Manhã') return <SunHorizon size={18} className="inline mr-2 text-yellow" />;
    if (title === 'Tarde') return <CloudSun size={18} className="inline mr-2 text-yellow" />;
    if (title === 'Noite') return <MoonStars size={18} className="inline mr-2 text-yellow" />;
    return null;
  };

  const renderPeriod = (title: string, range: string, apts: Appointment[]) => {
    return (
      <section key={title} className="rounded-xl border border-gray-700 overflow-hidden bg-gray-800/45">
        <header className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h3 className="text-base font-semibold text-gray-200 flex items-center">
            {getPeriodIcon(title)}
            {title}
          </h3>
          <span className="text-gray-300">{range}</span>
        </header>

        <div className="px-6 py-5 space-y-4">
          {apts.length === 0 ? (
            <p className="text-gray-300 text-base">Nenhum agendamento para este período</p>
          ) : (
            apts.map((apt) => (
              <div key={apt.id} className="flex items-center justify-between">
                <div className="flex items-center gap-8">
                  <span className="font-bold text-gray-100 text-lg">{apt.time}</span>
                  <p className="text-gray-200 text-lg flex items-center gap-2">
                    <User size={14} className="text-gray-400" />
                    {apt.clientName}
                  </p>
                </div>

                <ButtonIcon
                  icon={<Trash size={18} weight="regular" />}
                  onClick={() => onRemove(apt.id)}
                  title="Remover agendamento"
                />
              </div>
            ))
          )}
        </div>
      </section>
    );
  };

  return (
    <div className="w-full min-h-[876px] px-[80px] py-20 flex flex-col gap-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[24px] leading-[32px] font-bold text-white">Sua agenda</h2>
          <p className="mt-1 max-w-[518px] text-[14px] leading-[20px] text-gray-300">Consulte os seus cortes de cabelo agendados por dia</p>
        </div>

        <DatePickerCalendar selectedDate={selectedDate} onDateSelect={onDateSelect} size="compact" />
      </div>

      <div className="w-full max-w-[682px] flex flex-col gap-3">
        {renderPeriod('Manhã', '9h-12h', periods.morning)}
        {renderPeriod('Tarde', '13h-18h', periods.afternoon)}
        {renderPeriod('Noite', '19h-21h', periods.evening)}
      </div>
    </div>
  );
};
