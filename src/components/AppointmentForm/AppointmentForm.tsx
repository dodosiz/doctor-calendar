import {
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import type {
  Dispatch,
  SetStateAction,
} from "react";
import styles from "../../styles/Dialog.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { el } from "../../locales";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import {
  availableAppointmentTimes,
  dateKey,
  formatTime,
  isFutureWorkingDay,
  nextWorkingDay,
  serviceDurationMinutes,
  services,
  team,
  weekdays,
  type Appointment,
  type AppointmentFormValues,
} from "../../calendarData";

type AppointmentFormProps = {
  setModal: Dispatch<SetStateAction<boolean>>;
  form: AppointmentFormValues;
  setForm: Dispatch<SetStateAction<AppointmentFormValues>>;
  appointments: Appointment[];
  add: (start: number) => void;
};

export default function AppointmentForm({
  setModal,
  form,
  setForm,
  appointments,
  add,
}: AppointmentFormProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    dialog.current?.showModal();
  }, []);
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
  const person = Number(form.person);
  const durationMinutes = serviceDurationMinutes(form.service);
  const availableTimes = form.date
    ? availableAppointmentTimes(appointments, form.date, person, durationMinutes)
    : [];
  const selectedTime = availableTimes.includes(Number(form.start))
    ? form.start
    : availableTimes[0]?.toString() ?? "";

  function changeMonth(offset: number) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + offset, 1));
    setForm({ ...form, date: "" });
    setDateError("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isFutureWorkingDay(form.date)) {
      setDateError(el.form.chooseFutureWeekday);
      return;
    }
    if (!selectedTime) {
      setDateError(el.form.chooseAvailableDay);
      return;
    }
    add(Number(selectedTime));
  }

  return (
      <dialog ref={dialog} className={styles["form-dialog"]} aria-labelledby="new-appointment-title"
        onCancel={() => setModal(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setModal(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setModal(false);
        }}>
        <form
          className={styles.dialog}
          onClick={(e) => e.stopPropagation()}
          onSubmit={submit}
        >
          <button
            type="button"
            className={styles.close}
            onClick={() => setModal(false)}
            aria-label={el.appointment.close}
          >
            <X />
          </button>
          <div className={sharedStyles.eyebrow}>{el.form.eyebrow}</div>
          <h2 id="new-appointment-title">{el.form.title}</h2>
          <p className={styles["modal-sub"]}>
            {el.form.subtitle}
          </p>
          <label>
            {el.form.clientName}
            <input
              required
              pattern=".*\S.*"
              title={el.form.clientNameTitle}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={el.form.clientNamePlaceholder}
            />
          </label>
          <label>
            {el.form.service}
            <select
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
            >
              {services.map((service) => (
                <option key={service.name} value={service.name}>
                  {service.name} ({el.appointment.minutes(service.durationMinutes)})
                </option>
              ))}
            </select>
          </label>
          <label>
            {el.form.professional}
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
              <span id="appointment-day">{el.form.day}</span>
              <div className={styles["month-controls"]}>
                <button type="button" aria-label={el.form.previousMonth} disabled={!canGoBack}
                  onClick={() => changeMonth(-1)}>
                  <ChevronLeft size={18} />
                </button>
                <strong aria-live="polite">
                  {month.toLocaleDateString(el.code, { month: "long", year: "numeric" })}
                </strong>
                <button type="button" aria-label={el.form.nextMonth}
                  onClick={() => changeMonth(1)}>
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
                const isFuture = isFutureWorkingDay(value);
                const isFullyBooked = isFuture && availableAppointmentTimes(appointments, value, person, durationMinutes).length === 0;
                const dateLabel = date.toLocaleDateString(el.code, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
                return (
                  <button type="button" key={index} disabled={!isFuture || isFullyBooked}
                    aria-label={isFullyBooked ? `${dateLabel}, ${el.form.noAvailableTimes.toLocaleLowerCase(el.code)}` : dateLabel}
                    title={isFullyBooked ? el.form.fullyBooked : undefined}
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
              {el.form.time}
              <select
                value={selectedTime}
                disabled={!selectedTime}
                onChange={(e) => setForm({ ...form, start: e.target.value })}
              >
                {!selectedTime && <option value="">{form.date ? el.form.noAvailableTimes : el.form.dayPrompt}</option>}
                {availableTimes.map((start) => (
                  <option value={start} key={start}>
                    {formatTime(start)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {!selectedTime && <p role="status">{form.date ? el.form.noTimesForDay : el.form.chooseAvailableDay}</p>}
          <button className={`${sharedStyles.primary} ${styles.full}`} type="submit" disabled={!selectedTime}>
            <Plus size={17} /> {el.form.create}
          </button>
          <p className={styles["mock-note"]}>
            {el.form.temporaryChanges}
          </p>
        </form>
      </dialog>
  );
}
