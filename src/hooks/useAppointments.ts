import { useState, useCallback } from 'react';
import { Appointment } from '../models/appointment';

export const useAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('2024-01-10');

  const addAppointment = useCallback((appointment: Omit<Appointment, 'id'>) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: Date.now().toString(),
    };
    setAppointments((prev) => [...prev, newAppointment]);
  }, []);

  const removeAppointment = useCallback((id: string) => {
    setAppointments((prev) => prev.filter((apt) => apt.id !== id));
  }, []);

  const getAppointmentsByDate = useCallback(
    (date: string) => {
      return appointments
        .filter((apt) => apt.date === date)
        .sort((a, b) => a.time.localeCompare(b.time));
    },
    [appointments]
  );

  const getTodayAppointments = useCallback(() => {
    return getAppointmentsByDate(selectedDate);
  }, [selectedDate, getAppointmentsByDate]);

  return {
    appointments,
    selectedDate,
    setSelectedDate,
    addAppointment,
    removeAppointment,
    getAppointmentsByDate,
    getTodayAppointments,
  };
};
