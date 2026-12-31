import { useLayoutEffect, useRef, type Dispatch, type SetStateAction } from "react";
import styles from "../../styles/Dialog.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { BriefcaseBusiness, CalendarDays, Check, MapPin, Users, X } from "lucide-react";
import {
  formatTime,
  team,
  type Appointment,
} from "../../calendarData";

type AppointmentDetailsProps = {
  selected: Appointment | null;
  setSelected: Dispatch<SetStateAction<Appointment | null>>;
};

export default function AppointmentDetails({
  selected,
  setSelected,
}: AppointmentDetailsProps) {
  const panel = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    if (selected) panel.current?.showModal();
  }, [selected]);

  return (
    selected && (
      <dialog
        ref={panel}
        className={`${styles.dialog} ${styles.panel}`}
        aria-labelledby="appointment-name"
        onCancel={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
      >
        <div className={styles.panelContent}>
          <button
            className={styles.close}
            onClick={() => setSelected(null)}
            aria-label="Close"
          >
            <X />
          </button>
          <div className={sharedStyles.eyebrow}>APPOINTMENT DETAILS</div>
          <h2 id="appointment-name">{selected.name}</h2>
          <span className={styles.confirmed}>
            <Check size={14} /> {selected.status}
          </span>
          <div className={styles["detail-list"]}>
            <p>
              <BriefcaseBusiness />{" "}
              <span>
                <small>SERVICE</small>
                {selected.service}
              </span>
            </p>
            <p>
              <CalendarDays />{" "}
              <span>
                <small>DATE & TIME</small>
                {new Date(`${selected.date}T12:00:00`).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
                , {formatTime(selected.start)} –{" "}
                {formatTime(selected.start + selected.duration)}
              </span>
            </p>
            <p>
              <Users />{" "}
              <span>
                <small>PROFESSIONAL</small>
                {team[selected.person].name}
              </span>
            </p>
            <p>
              <MapPin />{" "}
              <span>
                <small>LOCATION</small>Wellspace Clinic
              </span>
            </p>
          </div>
          <button
            className={`${sharedStyles.secondary} ${styles.full}`}
            onClick={() => setSelected(null)}
          >
            Close details
          </button>
        </div>
      </dialog>
    )
  );
}
