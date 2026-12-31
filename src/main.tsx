import { createRoot } from "react-dom/client";
import App from "./components/App/App";
import { el } from "./locales";
import "./style.css";

document.title = el.appTitle;

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(<App />);
