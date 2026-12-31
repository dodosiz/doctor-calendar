import type { Dispatch, SetStateAction } from "react";
import styles from "./Calendar.module.css";
import { ChevronDown, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import {
  dateKey,
  formatTime,
  team,
  weekdays,
  type Appointment,
} from "../../calendarData";

type CalendarProps = {
  range: string;
  week: number;
  setWeek: Dispatch<SetStateAction<number>>;
  filter: string;
  setFilter: Dispatch<SetStateAction<string>>;
  dates: Date[];
  visible: Appointment[];
  setSelected: Dispatch<SetStateAction<Appointment | null>>;
};

export default function Calendar({
  range,
  week,
  setWeek,
  filter,
  setFilter,
  dates,
  visible,
  setSelected,
}: CalendarProps) {
  return (
    <section className={styles["calendar-card"]}>
      <div className={styles["calendar-toolbar"]}>
        <div className={styles["date-controls"]}>
          <h2>{range}</h2>
          <div className={styles.arrows}>
            <button
              onClick={() => setWeek(week - 1)}
              aria-label="Previous week"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={() => setWeek(week + 1)}
              aria-label="Next week"
            >
              <ChevronRight />
            </button>
          </div>
          <button className={styles.today} onClick={() => setWeek(0)}>
            Demo week
          </button>
        </div>
        <div className={styles["calendar-actions"]}>
          <label className={styles["select-wrap"]}>
            <SlidersHorizontal size={15} />
            <select
              aria-label="Filter by professional"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All team members</option>
              {team.map((t) => (
                <option key={t.name}>{t.name}</option>
              ))}
            </select>
            <ChevronDown size={14} />
          </label>
        </div>
      </div>
      <div className={styles["calendar-scroll"]}>
        <div className={styles.calendar}>
          <div className={styles["calendar-head"]}>
            <div className={styles.timezone}>GMT-4</div>
            {dates.map((d, i) => (
              <div
                className={`${styles["day-head"]} ${i === 2 ? styles.current : ""}`}
                key={i}
              >
                <span>{weekdays[i]}</span>
                <strong>{d.getDate()}</strong>
              </div>
            ))}
          </div>
          <div className={styles["grid-body"]}>
            <div className={styles.times}>
              {Array.from({ length: 9 }, (_, i) => (
                <div key={i}>{formatTime(i + 8).replace(":00", "")}</div>
              ))}
            </div>
            <div className={styles["days-grid"]}>
              {weekdays.map((day, i) => (
                <div className={styles["day-column"]} key={day}>
                  {visible
                    .filter((a) => a.date === dateKey(dates[i]))
                    .map((a) => (
                      <button
                        key={a.id}
                        onClick={() => setSelected(a)}
                        className={`${styles.appointment} ${styles["person-" + a.person] || ""}`}
                        style={{
                          top: `${(a.start - 8) * 112}px`,
                          height: `${a.duration * 112 - 5}px`,
                        }}
                      >
                        <span className={styles["appointment-time"]}>
                          {formatTime(a.start)} –{" "}
                          {formatTime(a.start + a.duration)}
                        </span>
                        <strong>{a.name}</strong>
                        <span>{a.service}</span>
                        <span className={styles["appointment-person"]}>
                          <i />
                          {team[a.person].name}
                        </span>
                      </button>
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={styles["calendar-footer"]}>
        <span>
          <i /> Showing {visible.length} appointments
        </span>
        <span>Times shown in your local timezone</span>
      </div>
    </section>
  );
}
