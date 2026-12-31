import { useLayoutEffect, useRef, useState, type FormEvent } from "react";
import styles from "./App.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { Plus } from "lucide-react";
import {
  dateKey,
  initial,
  team,
  weekdays,
  type Appointment,
  type AppointmentFormValues,
  type Theme,
} from "../../calendarData";
import Topbar from "../Topbar/Topbar";
import Overview from "../Overview/Overview";
import Calendar from "../Calendar/Calendar";
import SettingsDialog from "../SettingsDialog/SettingsDialog";
import AppointmentDetails from "../AppointmentDetails/AppointmentDetails";
import AppointmentForm from "../AppointmentForm/AppointmentForm";

export default function App() {
  const settingsDialog = useRef<HTMLDialogElement>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem("daywell-theme");
      return saved === "light" || saved === "dark" || saved === "auto"
        ? saved
        : "auto";
    } catch {
      return "auto";
    }
  });
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("daywell-theme", theme);
  }, [theme]);
  const [appointments, setAppointments] = useState<Appointment[]>(initial),
    [selected, setSelected] = useState<Appointment | null>(null),
    [filter, setFilter] = useState("All team members"),
    [week, setWeek] = useState(0),
    [modal, setModal] = useState(false),
    [search, setSearch] = useState("");
  const [form, setForm] = useState<AppointmentFormValues>({
    name: "",
    service: "Initial consultation",
    person: "0",
    day: "0",
    start: "9",
  });
  const start = new Date(2026, 5, 8 + week * 7);
  const dates = weekdays.map((_, i) => new Date(2026, 5, 8 + week * 7 + i));
  const end = dates[4];
  const endMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear() ? "" : `${end.toLocaleDateString("en-US", { month: "short" })} `;
  const startYear = start.getFullYear() === end.getFullYear() ? "" : `, ${start.getFullYear()}`;
  const range = `${start.toLocaleDateString("en-US", { month: "long" })} ${start.getDate()}${startYear} – ${endMonth}${end.getDate()}, ${end.getFullYear()}`;
  const weekAppointments = appointments.filter((a) => dates.some((date) => dateKey(date) === a.date));
  const visible = weekAppointments.filter(
    (a) =>
      (filter === "All team members" || team[a.person].name === filter) &&
      `${a.name} ${a.service} ${team[a.person].name}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const a = {
      ...form,
      id: Date.now(),
      person: Number(form.person),
      date: dateKey(dates[Number(form.day)]),
      start: Number(form.start),
      duration: 1,
      status: "Confirmed",
    };
    setAppointments([...appointments, a]);
    setModal(false);
    setForm({ ...form, name: "" });
    setSelected(a);
  }
  return (
    <div className={styles.app}>
      <main>
        <Topbar
          settingsDialog={settingsDialog}
          search={search}
          setSearch={setSearch}
        />
        <div className={styles.content}>
          <div className={styles.heading}>
            <div>
              <div className={sharedStyles.eyebrow}>YOUR SCHEDULE</div>
              <h1>Calendar</h1>
              <p>A little more organized, a lot more time for care.</p>
            </div>
            <button className={`${sharedStyles.primary} ${styles["heading-button"]}`} onClick={() => setModal(true)}>
              <Plus size={17} /> New appointment
            </button>
          </div>
          <Overview weekAppointments={weekAppointments} />
          <Calendar
            range={range}
            week={week}
            setWeek={setWeek}
            filter={filter}
            setFilter={setFilter}
            dates={dates}
            visible={visible}
            setSelected={setSelected}
          />
          <div className={styles.footnote}>
            Made for more meaningful days <span>?</span>
          </div>
        </div>
      </main>
      <SettingsDialog
        settingsDialog={settingsDialog}
        theme={theme}
        setTheme={setTheme}
      />
      <AppointmentDetails selected={selected} setSelected={setSelected} />
      <AppointmentForm
        modal={modal}
        setModal={setModal}
        form={form}
        setForm={setForm}
        dates={dates}
        add={add}
      />
    </div>
  );
}

