import type { Appointment } from "../../calendarData";

type PositionedAppointment = {
  appointment: Appointment;
  column: number;
  columns: number;
};

export function layoutAppointments(appointments: Appointment[]): PositionedAppointment[] {
  const sorted = [...appointments].sort(
    (a, b) => a.start - b.start || b.duration - a.duration || a.id - b.id,
  );
  const result: PositionedAppointment[] = [];
  let group: PositionedAppointment[] = [];
  let columnEnds: number[] = [];
  let groupEnd = -Infinity;

  function finishGroup() {
    for (const item of group) {
      item.columns = columnEnds.length;
    }
    result.push(...group);
    group = [];
    columnEnds = [];
  }

  for (const appointment of sorted) {
    if (appointment.start >= groupEnd) {
      finishGroup();
      groupEnd = -Infinity;
    }
    let column = columnEnds.findIndex((end) => end <= appointment.start);
    if (column === -1) column = columnEnds.length;
    columnEnds[column] = appointment.start + appointment.duration;
    groupEnd = Math.max(groupEnd, columnEnds[column]);
    group.push({ appointment, column, columns: 1 });
  }
  finishGroup();
  return result;
}
