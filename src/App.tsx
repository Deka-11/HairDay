import { useState } from 'react';
import { useAppointments } from './hooks/useAppointments';
import { AppointmentForm } from './components/AppointmentForm';
import { AppointmentsList } from './components/AppointmentsList';
import Logo from './assets/images/Logo.svg';
import './index.css';

export default function App() {
  const [formDate, setFormDate] = useState('2024-01-10');

  const {
    appointments,
    selectedDate,
    setSelectedDate,
    addAppointment,
    removeAppointment,
    getTodayAppointments,
  } = useAppointments();

  const todayAppointments = getTodayAppointments();

  return (
    <div className="min-h-screen bg-gray-800 text-white">
      <main className="relative mx-auto mt-3 flex min-h-[900px] max-w-[1440px] flex-col gap-6 bg-gray-800 p-20 md:flex-row">
        <div className="relative w-full max-w-[498px]">
          <div className="absolute -left-2 top-0 z-20 flex h-[56px] w-[139px] items-center justify-center rounded-br-xl bg-gray-600">
            <img src={Logo} alt="HairDay" className="block h-[52px] w-[138px] shrink-0 object-contain" />
          </div>

          <aside className="mt-8 w-full rounded-xl bg-gray-700 p-20">
            <AppointmentForm
              selectedDate={formDate}
              appointments={appointments}
              onDateChange={setFormDate}
              onSubmit={addAppointment}
            />
          </aside>
        </div>

        <div className="w-full lg:w-[906px]">
          <AppointmentsList
            appointments={todayAppointments}
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
            onRemove={removeAppointment}
          />
        </div>
      </main>
    </div>
  );
}
