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

export const appointmentDuration = 1;

export function availableAppointmentTimes(
  appointments: Appointment[],
  date: string,
  person: number,
): number[] {
  const bookings = appointments.filter((appointment) =>
    appointment.date === date && appointment.person === person,
  );
  return Array.from({ length: 16 }, (_, i) => 8 + i / 2).filter((start) =>
    bookings.every((appointment) =>
      start + appointmentDuration <= appointment.start ||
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
  date: dateKey(new Date(demoWeekStart.getFullYear(), demoWeekStart.getMonth(), demoWeekStart.getDate() + day)),
}));
export const formatTime = (n: number): string =>
  `${String(Math.floor(n)).padStart(2, "0")}:${n % 1 ? "30" : "00"}`;
