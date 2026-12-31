import { useLayoutEffect, useRef, useState } from "react";
import styles from "./App.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { Plus } from "lucide-react";
import {
  dateKey,
  demoWeekStart,
  initial,
  appointmentDuration,
  isFutureWorkingDay,
  nextWorkingDay,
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
    try {
      localStorage.setItem("daywell-theme", theme);
    } catch (error) {
      console.warn("Could not save appearance preference.", error);
    }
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
    date: dateKey(nextWorkingDay()),
    start: "9",
  });
  const start = new Date(demoWeekStart);
  start.setDate(start.getDate() + week * 7);
  const dates = weekdays.map((_, i) => {
    const date = new Date(start);
    date.setDate(date.getDate() + i);
    return date;
  });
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
  function add(start: number) {
    const a = {
      ...form,
      id: Date.now(),
      name: form.name.trim(),
      person: Number(form.person),
      start,
      duration: appointmentDuration,
      status: "Confirmed",
    };
    setAppointments([...appointments, a]);
    setModal(false);
    setFilter("All team members");
    setSearch("");
    setForm({ ...form, name: "", start: String(start) });
    const appointmentDate = new Date(`${form.date}T12:00:00`);
    const monday = new Date(appointmentDate);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    const calendarDay = (date: Date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    setWeek(Math.round((calendarDay(monday) - calendarDay(demoWeekStart)) / (7 * 24 * 60 * 60 * 1000)));
    setSelected(a);
  }
  return (
    <div className={styles.app}>
      <main>
        <Topbar settingsDialog={settingsDialog} />
        <div className={styles.content}>
          <div className={styles.heading}>
            <div>
              <h1>Weekly schedule</h1>
              <Overview weekAppointments={weekAppointments} />
              <p className={styles["demo-note"]}>Demo only. Do not enter real patient information.</p>
            </div>
            <button className={`${sharedStyles.primary} ${styles["heading-button"]}`} aria-label="New appointment" onClick={() => {
              if (!isFutureWorkingDay(form.date)) {
                setForm({ ...form, date: dateKey(nextWorkingDay()) });
              }
              setModal(true);
            }}>
              <Plus size={17} /> New <span>appointment</span>
            </button>
          </div>
          <Calendar
            range={range}
            week={week}
            setWeek={setWeek}
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
            dates={dates}
            visible={visible}
            setSelected={setSelected}
          />
        </div>
      </main>
      <SettingsDialog
        settingsDialog={settingsDialog}
        theme={theme}
        setTheme={setTheme}
      />
      <AppointmentDetails selected={selected} setSelected={setSelected} />
      {modal && <AppointmentForm
        setModal={setModal}
        form={form}
        setForm={setForm}
        appointments={appointments}
        add={add}
      />}
    </div>
  );
}

