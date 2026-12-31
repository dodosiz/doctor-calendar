import type { Appointment } from "../../calendarData";
import styles from "./Overview.module.css";
import { CalendarDays, Users } from "lucide-react";

type OverviewProps = {
  weekAppointments: Appointment[];
};

export default function Overview({ weekAppointments }: OverviewProps) {
  return (
    <div className={styles.overview}>
      <div>
        <span className={styles["overview-icon"]}>
          <CalendarDays size={18} />
        </span>
        <div>
          <small>THIS WEEK</small>
          <strong>{weekAppointments.length} appointments</strong>
        </div>
      </div>
      <div className={styles["overview-divider"]} />
      <div>
        <span className={`${styles["overview-icon"]} ${styles.green}`}>
          <Users size={18} />
        </span>
        <div>
          <small>YOUR TEAM</small>
          <strong>3 professionals</strong>
        </div>
      </div>
      <div className={styles["overview-note"]}>
        <span className={styles["status-dot"]} /> Your schedule is looking good
      </div>
    </div>
  );
}
