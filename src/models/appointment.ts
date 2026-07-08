export interface Appointment {
  id: string;
  clientName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  service?: string;
}

export interface DaySchedule {
  morning: Appointment[];
  afternoon: Appointment[];
  evening: Appointment[];
}
