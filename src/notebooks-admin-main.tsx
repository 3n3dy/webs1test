import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import NotebooksAdmin from "./pages/NotebooksAdmin";

createRoot(document.getElementById("root")!).render(<StrictMode><NotebooksAdmin /></StrictMode>);
