import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import NotebooksPage from "./pages/NotebooksPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <NotebooksPage />
  </StrictMode>,
);
