import {
  useState,
  type FormEvent,
} from "react";
import type {
  Dispatch,
  FormEventHandler,
  SetStateAction,
} from "react";
import styles from "../../styles/Dialog.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import {
  dateKey,
  formatTime,
  isFutureWorkingDay,
  nextWorkingDay,
  team,
  weekdays,
  type AppointmentFormValues,
} from "../../calendarData";

type AppointmentFormProps = {
  setModal: Dispatch<SetStateAction<boolean>>;
  form: AppointmentFormValues;
  setForm: Dispatch<SetStateAction<AppointmentFormValues>>;
  add: FormEventHandler<HTMLFormElement>;
};

export default function AppointmentForm({
  setModal,
  form,
  setForm,
  add,
}: AppointmentFormProps) {
  const [month, setMonth] = useState(() => {
    const selected = new Date(`${form.date}T12:00:00`);
    return new Date(selected.getFullYear(), selected.getMonth(), 1);
  });
  const [dateError, setDateError] = useState("");
  const firstDay = (month.getDay() + 6) % 7;
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const firstAllowed = nextWorkingDay();
  const canGoBack = month.getFullYear() > firstAllowed.getFullYear() ||
    (month.getFullYear() === firstAllowed.getFullYear() && month.getMonth() > firstAllowed.getMonth());
  const weeks = Math.ceil((firstDay + daysInMonth) / 7);

  function submit(event: FormEvent<HTMLFormElement>) {
    if (!isFutureWorkingDay(form.date)) {
      event.preventDefault();
      setDateError("Choose a future weekday.");
      return;
    }
    add(event);
  }

  return (
      <div className={styles.overlay} onClick={() => setModal(false)}>
        <form
          className={styles.dialog}
          onClick={(e) => e.stopPropagation()}
          onSubmit={submit}
        >
          <button
            type="button"
            className={styles.close}
            onClick={() => setModal(false)}
            aria-label="Close"
          >
            <X />
          </button>
          <div className={sharedStyles.eyebrow}>MAKE SOME SPACE</div>
          <h2>New appointment</h2>
          <p className={styles["modal-sub"]}>
            Add an appointment to your team's calendar.
          </p>
          <label>
            Client name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter client name"
            />
          </label>
          <label>
            Service
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
            >
              <option>Initial consultation</option>
              <option>Follow-up visit</option>
              <option>Wellness consultation</option>
            </select>
          </label>
          <label>
            Professional
            <select
              value={form.person}
              onChange={(e) => setForm({ ...form, person: e.target.value })}
            >
              {team.map((t, i) => (
                <option value={i} key={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          <div className={styles["date-picker"]} role="group" aria-labelledby="appointment-day">
            <div className={styles["date-picker-header"]}>
              <span id="appointment-day">Day</span>
              <div className={styles["month-controls"]}>
                <button type="button" aria-label="Previous month" disabled={!canGoBack}
                  onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}>
                  <ChevronLeft size={18} />
                </button>
                <strong aria-live="polite">
                  {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </strong>
                <button type="button" aria-label="Next month"
                  onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
            <div className={styles["date-grid"]}>
              {weekdays.map((day) => <span className={styles["weekday"]} key={day}>{day}</span>)}
              {Array.from({ length: weeks * 5 }, (_, index) => {
                const day = Math.floor(index / 5) * 7 + index % 5 - firstDay + 1;
                if (day < 1 || day > daysInMonth) return <span key={index} />;
                const date = new Date(month.getFullYear(), month.getMonth(), day);
                const value = dateKey(date);
                return (
                  <button type="button" key={index} disabled={!isFutureWorkingDay(value)}
                    aria-label={date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                    aria-pressed={form.date === value}
                    onClick={() => {
                      setForm({ ...form, date: value });
                      setDateError("");
                    }}>
                    {day}
                  </button>
                );
              })}
            </div>
            {dateError && <p className={styles["date-error"]} role="alert">{dateError}</p>}
          </div>
          <div className={styles["form-row"]}>
            <label>
              Time
              <select
                value={form.start}
                onChange={(e) => setForm({ ...form, start: e.target.value })}
              >
                {Array.from({ length: 16 }, (_, i) => (
                  <option value={8 + i / 2} key={i}>
                    {formatTime(8 + i / 2)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button className={`${sharedStyles.primary} ${styles.full}`} type="submit">
            <Plus size={17} /> Create appointment
          </button>
          <p className={styles["mock-note"]}>
            Changes are temporary and reset when you refresh.
          </p>
        </form>
      </div>
  );
}
