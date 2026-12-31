import { team, type Appointment } from "../../calendarData";
import { el } from "../../locales";
import styles from "./Overview.module.css";

export default function Overview({ weekAppointments }: { weekAppointments: Appointment[] }) {
  return (
    <div className={styles.overview}>
      {el.overview.appointments(weekAppointments.length)}
      <span aria-hidden="true"> · </span>
      {el.overview.professionals(team.length)}
    </div>
  );
}
