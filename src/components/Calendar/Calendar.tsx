import type { Dispatch, SetStateAction } from "react";
import styles from "./Calendar.module.css";
import { el } from "../../locales";
import { ChevronDown, ChevronLeft, ChevronRight, Search, SlidersHorizontal } from "lucide-react";
import {
  dateKey,
  formatTime,
  team,
  weekdays,
  type Appointment,
} from "../../calendarData";
import { layoutAppointments } from "./layout";

type CalendarProps = {
  range: string;
  week: number;
  setWeek: Dispatch<SetStateAction<number>>;
  filter: string;
  setFilter: Dispatch<SetStateAction<string>>;
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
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
  search,
  setSearch,
  dates,
  visible,
  setSelected,
}: CalendarProps) {
  const days = dates.map((date) =>
    layoutAppointments(visible.filter((appointment) => appointment.date === dateKey(date))),
  );
  const dayWidths = days.map((appointments) =>
    Math.max(180, ...appointments.map(({ columns }) => columns * 160)),
  );
  const dayColumns = dayWidths.map((width) => `minmax(${width}px, 1fr)`).join(" ");

  return (
    <section className={styles["calendar-card"]}>
      <div className={styles["calendar-toolbar"]}>
        <div className={styles["date-controls"]}>
          <h2>{range}</h2>
          <div className={styles.arrows}>
            <button
              onClick={() => setWeek(week - 1)}
              aria-label={el.calendar.previousWeek}
            >
              <ChevronLeft />
            </button>
            <button
              onClick={() => setWeek(week + 1)}
              aria-label={el.calendar.nextWeek}
            >
              <ChevronRight />
            </button>
          </div>
          <button className={styles.today} onClick={() => setWeek(0)}>
            {el.calendar.demoWeek}
          </button>
        </div>
        <div className={styles["calendar-actions"]}>
          <label className={styles.search}>
            <Search size={16} aria-hidden="true" />
            <input
              aria-label={el.calendar.searchLabel}
              placeholder={el.calendar.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <label className={styles["select-wrap"]}>
            <SlidersHorizontal size={16} aria-hidden="true" />
            <select
              aria-label={el.calendar.filterLabel}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>{el.calendar.allProfessionals}</option>
              {team.map((t) => (
                <option key={t.name}>{t.name}</option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </label>
        </div>
      </div>
      <div className={styles["calendar-scroll"]}>
        <div className={styles.calendar} style={{ minWidth: `${66 + dayWidths.reduce((sum, width) => sum + width, 0)}px` }}>
          <div className={styles["calendar-head"]} style={{ gridTemplateColumns: `66px ${dayColumns}` }}>
            <div className={styles.time}></div>
            {dates.map((d, i) => (
              <div
                className={`${styles["day-head"]} ${dateKey(d) === dateKey(new Date()) ? styles.current : ""}`}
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
                <div key={i}>{formatTime(i + 8).replace(":00", "").replace(/^0/, "")}</div>
              ))}
            </div>
            <div className={styles["days-grid"]} style={{ gridTemplateColumns: dayColumns }}>
              {weekdays.map((day, i) => (
                <div className={styles["day-column"]} key={day}>
                  {days[i].map(({ appointment: a, column, columns }) => (
                      <button
                        key={a.id}
                        onClick={() => setSelected(a)}
                        className={`${styles.appointment} ${styles["person-" + a.person] || ""}`}
                        title={`${a.name} · ${a.service} · ${team[a.person].name} · ${formatTime(a.start)} – ${formatTime(a.start + a.duration)}`}
                        style={{
                          top: `calc(${a.start - 8} * var(--hour) + 2px)`,
                          height: `calc(${a.duration} * var(--hour) - 4px)`,
                          left: `calc(5px + (100% - 10px) * ${column} / ${columns})`,
                          width: `calc((100% - 10px) / ${columns} - ${columns > 1 ? 4 : 0}px)`,
                        }}
                      >
                        <strong>{a.name}</strong>
                        <span className={styles["appointment-time"]}>
                          {formatTime(a.start)} –{" "}
                          {formatTime(a.start + a.duration)}
                        </span>
                        <span>{a.service}</span>
                        <span className={styles["appointment-person"]}>
                          <i aria-hidden="true">{team[a.person].initials}</i>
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
          <i /> {el.calendar.shownAppointments(visible.length)}
        </span>
      </div>
    </section>
  );
}
