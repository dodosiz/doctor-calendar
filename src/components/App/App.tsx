import { useLayoutEffect, useRef, useState } from "react";
import styles from "./App.module.css";
import sharedStyles from "../../styles/shared.module.css";
import { Plus } from "lucide-react";
import { el } from "../../locales";
import {
  availableAppointmentTimes,
  dateKey,
  demoWeekStart,
  initial,
  isFutureWorkingDay,
  nextWorkingDay,
  serviceDurationMinutes,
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

function normalizeSearch(value: string) {
  return value.trim().toLocaleLowerCase(el.code).normalize("NFD")
    .replace(/\p{M}/gu, "").replace(/ς/g, "σ");
}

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
    [filter, setFilter] = useState<string>(el.calendar.allProfessionals),
    [week, setWeek] = useState(0),
    [modal, setModal] = useState(false),
    [search, setSearch] = useState("");
  const [form, setForm] = useState<AppointmentFormValues>({
    name: "",
    service: el.services.initial,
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
  const startLabel = start.toLocaleDateString(el.code, { day: "numeric", month: "long" });
  const endLabel = end.toLocaleDateString(el.code, { day: "numeric", month: "long" });
  const startYear = start.getFullYear() === end.getFullYear() ? "" : ` ${start.getFullYear()}`;
  const range = `${startLabel}${startYear} – ${endLabel} ${end.getFullYear()}`;
  const weekAppointments = appointments.filter((a) => dates.some((date) => dateKey(date) === a.date));
  const query = normalizeSearch(search);
  const visible = weekAppointments.filter(
    (a) =>
      (filter === el.calendar.allProfessionals || team[a.person].name === filter) &&
      normalizeSearch(`${a.name} ${a.service} ${team[a.person].name}`).includes(query),
  );
  function openAppointmentForm() {
    const person = filter === el.calendar.allProfessionals
      ? form.person
      : String(team.findIndex((member) => member.name === filter));
    const duration = serviceDurationMinutes(form.service);
    const days = dates.map(dateKey).filter(isFutureWorkingDay);
    const availableDay = days.find((day) =>
      availableAppointmentTimes(appointments, day, Number(person), duration).length > 0,
    );
    setForm({ ...form, person, date: availableDay ?? days[0] ?? dateKey(nextWorkingDay()) });
    setModal(true);
  }

  function add(start: number) {
    const a = {
      ...form,
      id: Date.now(),
      name: form.name.trim(),
      person: Number(form.person),
      start,
      duration: serviceDurationMinutes(form.service) / 60,
      status: el.appointment.confirmed,
    };
    setAppointments([...appointments, a]);
    setModal(false);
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
              <h1>{el.schedule.title}</h1>
              <Overview weekAppointments={weekAppointments} />
              <p className={styles["demo-note"]}>{el.schedule.demoNote}</p>
            </div>
            <button className={`${sharedStyles.primary} ${styles["heading-button"]}`} aria-label={`${el.schedule.newAppointment} ${el.schedule.appointment}`} onClick={openAppointmentForm}>
              <Plus size={17} /> {el.schedule.newAppointment} <span>{el.schedule.appointment}</span>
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

