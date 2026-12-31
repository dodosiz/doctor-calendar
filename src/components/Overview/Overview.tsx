import { team, type Appointment } from "../../calendarData";
import styles from "./Overview.module.css";

export default function Overview({ weekAppointments }: { weekAppointments: Appointment[] }) {
  return (
    <div className={styles.overview}>
      {weekAppointments.length} appointment{weekAppointments.length === 1 ? "" : "s"}
      <span aria-hidden="true"> · </span>
      {team.length} professionals
    </div>
  );
}
