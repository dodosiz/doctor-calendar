import type {
  Dispatch,
  FormEventHandler,
  SetStateAction,
} from "react";
import styles from "../../styles/Dialog.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { Plus, X } from "lucide-react";
import {
  formatTime,
  team,
  type AppointmentFormValues,
} from "../../calendarData";

type AppointmentFormProps = {
  modal: boolean;
  setModal: Dispatch<SetStateAction<boolean>>;
  form: AppointmentFormValues;
  setForm: Dispatch<SetStateAction<AppointmentFormValues>>;
  dates: Date[];
  add: FormEventHandler<HTMLFormElement>;
};

export default function AppointmentForm({
  modal,
  setModal,
  form,
  setForm,
  dates,
  add,
}: AppointmentFormProps) {
  return (
    modal && (
      <div className={styles.overlay} onClick={() => setModal(false)}>
        <form
          className={styles.dialog}
          onClick={(e) => e.stopPropagation()}
          onSubmit={add}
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
          <div className={styles["form-row"]}>
            <label>
              Day
              <select
                value={form.day}
                onChange={(e) => setForm({ ...form, day: e.target.value })}
              >
                {dates.map((d, i) => (
                  <option value={i} key={i}>
                    {d.toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                    })}
                  </option>
                ))}
              </select>
            </label>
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
    )
  );
}
