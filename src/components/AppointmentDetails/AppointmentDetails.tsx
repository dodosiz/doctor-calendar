import { useLayoutEffect, useRef, type Dispatch, type SetStateAction } from "react";
import styles from "../../styles/Dialog.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { BriefcaseBusiness, CalendarDays, Check, MapPin, Users, X } from "lucide-react";
import {
  formatTime,
  team,
  type Appointment,
} from "../../calendarData";
import { el } from "../../locales";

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
            aria-label={el.appointment.close}
          >
            <X />
          </button>
          <div className={sharedStyles.eyebrow}>{el.appointment.details}</div>
          <h2 id="appointment-name">{selected.name}</h2>
          <span className={styles.confirmed}>
            <Check size={14} /> {selected.status}
          </span>
          <div className={styles["detail-list"]}>
            <p>
              <BriefcaseBusiness />{" "}
              <span>
                <small>{el.appointment.service}</small>
                {selected.service} ({el.appointment.minutes(selected.duration * 60)})
              </span>
            </p>
            <p>
              <CalendarDays />{" "}
              <span>
                <small>{el.appointment.dateAndTime}</small>
                {new Date(`${selected.date}T12:00:00`).toLocaleDateString(el.code, {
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
                <small>{el.appointment.professional}</small>
                {team[selected.person].name}
              </span>
            </p>
            <p>
              <MapPin />{" "}
              <span>
                <small>{el.appointment.location}</small>{el.appointment.clinic}
              </span>
            </p>
          </div>
          <button
            className={`${sharedStyles.secondary} ${styles.full}`}
            onClick={() => setSelected(null)}
          >
            {el.appointment.closeDetails}
          </button>
        </div>
      </dialog>
    )
  );
}
