import { el } from "./locales";

export type Theme = "light" | "dark" | "auto";

export type TeamMember = {
  name: string;
  initials: string;
  color: string;
};

export type Appointment = {
  id: number;
  start: number;
  duration: number;
  name: string;
  service: string;
  person: number;
  status: string;
  date: string;
};

export type AppointmentFormValues = {
  name: string;
  service: string;
  person: string;
  date: string;
  start: string;
};

export const services = [
  { name: el.services.initial, durationMinutes: 90 },
  { name: el.services.followUp, durationMinutes: 30 },
  { name: el.services.wellness, durationMinutes: 60 },
];

export function serviceDurationMinutes(name: string): number {
  const service = services.find((item) => item.name === name);
  if (!service) throw new Error(`Unknown appointment service: ${name}`);
  return service.durationMinutes;
}

export function availableAppointmentTimes(
  appointments: Appointment[],
  date: string,
  person: number,
  durationMinutes: number,
): number[] {
  const bookings = appointments.filter((appointment) =>
    appointment.date === date && appointment.person === person,
  );
  return Array.from({ length: 16 }, (_, i) => 8 + i / 2).filter((start) =>
    start + durationMinutes / 60 <= 16.5 &&
    bookings.every((appointment) =>
      start + durationMinutes / 60 <= appointment.start ||
      start >= appointment.start + appointment.duration,
    ),
  );
}

export const team: TeamMember[] = el.team.map((member) => ({ ...member }));
export const weekdays = el.weekdays;
export const dateKey = (date: Date): string => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
export function nextWorkingDay(): Date {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + 1);
  while (date.getDay() === 0 || date.getDay() === 6) {
    date.setDate(date.getDate() + 1);
  }
  return date;
}

export function isFutureWorkingDay(value: string): boolean {
  const date = new Date(`${value}T12:00:00`);
  return !Number.isNaN(date.getTime()) &&
    dateKey(date) === value &&
    value >= dateKey(nextWorkingDay()) &&
    date.getDay() !== 0 &&
    date.getDay() !== 6;
}
const nextMonday = new Date();
nextMonday.setHours(0, 0, 0, 0);
nextMonday.setDate(nextMonday.getDate() + ((8 - nextMonday.getDay()) % 7));
export const demoWeekStart = nextMonday;
export const initial: Appointment[] = el.demoAppointments.map(({ day, ...appointment }) => ({
  ...appointment,
  duration: serviceDurationMinutes(appointment.service) / 60,
  date: dateKey(new Date(demoWeekStart.getFullYear(), demoWeekStart.getMonth(), demoWeekStart.getDate() + day)),
}));
export const formatTime = (n: number): string => {
  const minutes = Math.round(n * 60);
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
};
