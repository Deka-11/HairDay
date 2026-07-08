import React, { useState, useMemo } from 'react';
import { UserSquare } from 'phosphor-react';
import { Button, DatePickerCalendar, Input, TimeSelect } from '../components';
import { Appointment } from '../models/appointment';

interface AppointmentFormProps {
  selectedDate: string;
  appointments: Appointment[];
  onDateChange: (date: string) => void;
  onSubmit: (appointment: Omit<Appointment, 'id'>) => void;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  selectedDate,
  appointments,
  onDateChange,
  onSubmit,
}) => {
  const [clientName, setClientName] = useState('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const bookedTimes = useMemo(() => {
    return appointments
      .filter((apt) => apt.date === selectedDate)
      .map((apt) => apt.time);
  }, [appointments, selectedDate]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!selectedDate) newErrors.date = 'Selecione uma data';
    if (!clientName.trim()) newErrors.clientName = 'Nome do cliente é obrigatório';
    if (!selectedTime) newErrors.time = 'Selecione um horário';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const canSubmit = Boolean(selectedDate && selectedTime && clientName.trim());

  const handleSubmit = () => {
    if (validate()) {
      onSubmit({
        clientName: clientName.trim(),
        date: selectedDate,
        time: selectedTime,
      });
      setClientName('');
      setSelectedTime('');
      setErrors({});
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      <div>
        <h2 className="text-[24px] leading-[32px] font-bold text-white">Agende um atendimento</h2>
        <p className="mt-1 text-[14px] leading-[20px] text-gray-300">Selecione data, horário e informe o nome do cliente para criar o agendamento</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-300 mb-3">Data</label>
          <DatePickerCalendar
            selectedDate={selectedDate}
            appointments={appointments}
            onDateSelect={(date) => {
              onDateChange(date);
              setSelectedTime('');
            }}
          />
          {errors.date && <p className="text-red-500 text-sm mt-2">{errors.date}</p>}
        </div>

        <div>
          <label className="block text-base font-bold text-gray-200 mb-3">Horários</label>
          <div className="space-y-3">
            <div>
              <p className="text-gray-300 mb-2">Manhã</p>
              <TimeSelect
                times={['09:00', '10:00', '11:00', '12:00']}
                selected={selectedTime}
                onSelect={setSelectedTime}
                bookedTimes={bookedTimes}
              />
            </div>
            <div>
              <p className="text-gray-300 mb-2">Tarde</p>
              <TimeSelect
                times={['13:00', '14:00', '15:00', '16:00', '17:00', '18:00']}
                selected={selectedTime}
                onSelect={setSelectedTime}
                bookedTimes={bookedTimes}
              />
            </div>
            <div>
              <p className="text-gray-300 mb-2">Noite</p>
              <TimeSelect
                times={['19:00', '20:00', '21:00']}
                selected={selectedTime}
                onSelect={setSelectedTime}
                bookedTimes={bookedTimes}
              />
            </div>
          </div>
          {errors.time && <p className="text-red-500 text-sm mt-2">{errors.time}</p>}
        </div>

        <Input
          label="Cliente"
          placeholder="Helena Souza"
          value={clientName}
          onChange={(e) => {
            setClientName(e.target.value);
            if (errors.clientName) setErrors({ ...errors, clientName: '' });
          }}
          error={errors.clientName}
          icon={<UserSquare size={20} />}
        />
      </div>

      <Button size="lg" onClick={handleSubmit} disabled={!canSubmit}>
        Agendar
      </Button>
    </div>
  );
};
