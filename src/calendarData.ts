export type Theme = "light" | "dark" | "auto";

export type TeamMember = {
  name: string;
  initials: string;
  color: string;
};

type SeedAppointment = {
  id: number;
  day: number;
  start: number;
  duration: number;
  name: string;
  service: string;
  person: number;
  status: string;
};

export type Appointment = Omit<SeedAppointment, "day"> & {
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

export const team: TeamMember[] = [
  { name: "Dr. Sarah Chen", initials: "SC", color: "#d9e8e4" },
  { name: "Dr. James Wilson", initials: "JW", color: "#e7e4f1" },
  { name: "Maya Patel", initials: "MP", color: "#f3e7dd" },
];
const seedAppointments: SeedAppointment[] = [
  {
    id: 1,
    day: 0,
    start: 9,
    duration: 1,
    name: "Olivia Rhye",
    service: "Initial consultation",
    person: 0,
    status: "Confirmed",
  },
  {
    id: 2,
    day: 0,
    start: 11,
    duration: 1.5,
    name: "Noah Williams",
    service: "Follow-up visit",
    person: 1,
    status: "Confirmed",
  },
  {
    id: 3,
    day: 0,
    start: 14,
    duration: 1,
    name: "Emma Thompson",
    service: "Wellness consultation",
    person: 2,
    status: "Confirmed",
  },
  {
    id: 4,
    day: 1,
    start: 8.5,
    duration: 1.5,
    name: "Sophia Martinez",
    service: "Initial consultation",
    person: 1,
    status: "Confirmed",
  },
  {
    id: 5,
    day: 1,
    start: 11,
    duration: 1,
    name: "Liam Anderson",
    service: "Follow-up visit",
    person: 0,
    status: "Confirmed",
  },
  {
    id: 6,
    day: 1,
    start: 13,
    duration: 1.5,
    name: "Ava Robinson",
    service: "Wellness consultation",
    person: 2,
    status: "Confirmed",
  },
  {
    id: 7,
    day: 2,
    start: 9,
    duration: 1,
    name: "Isabella Clark",
    service: "Follow-up visit",
    person: 2,
    status: "Confirmed",
  },
  {
    id: 8,
    day: 2,
    start: 10.5,
    duration: 1.5,
    name: "Mia Johnson",
    service: "Initial consultation",
    person: 0,
    status: "Confirmed",
  },
  {
    id: 9,
    day: 2,
    start: 14,
    duration: 1,
    name: "Ethan Brown",
    service: "Follow-up visit",
    person: 1,
    status: "Confirmed",
  },
  {
    id: 10,
    day: 3,
    start: 8.5,
    duration: 1,
    name: "Charlotte Davis",
    service: "Wellness consultation",
    person: 2,
    status: "Confirmed",
  },
  {
    id: 11,
    day: 3,
    start: 10,
    duration: 1.5,
    name: "Amelia Wilson",
    service: "Initial consultation",
    person: 1,
    status: "Confirmed",
  },
  {
    id: 12,
    day: 3,
    start: 13,
    duration: 1,
    name: "Lucas Taylor",
    service: "Follow-up visit",
    person: 0,
    status: "Confirmed",
  },
  {
    id: 13,
    day: 4,
    start: 9,
    duration: 1.5,
    name: "Harper Moore",
    service: "Initial consultation",
    person: 0,
    status: "Confirmed",
  },
  {
    id: 14,
    day: 4,
    start: 11.5,
    duration: 1,
    name: "Benjamin Lee",
    service: "Follow-up visit",
    person: 2,
    status: "Confirmed",
  },
  {
    id: 15,
    day: 4,
    start: 14,
    duration: 1.5,
    name: "Ella Garcia",
    service: "Wellness consultation",
    person: 1,
    status: "Confirmed",
  },
];
export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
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
export const initial: Appointment[] = seedAppointments.map(({ day, ...appointment }) => ({
  ...appointment,
  date: dateKey(new Date(demoWeekStart.getFullYear(), demoWeekStart.getMonth(), demoWeekStart.getDate() + day)),
}));
export const formatTime = (n: number): string =>
  `${Math.floor(n) % 12 || 12}:${n % 1 ? "30" : "00"} ${n < 12 ? "AM" : "PM"}`;
