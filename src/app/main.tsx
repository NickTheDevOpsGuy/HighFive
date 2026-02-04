import React from "react";
import { createRoot } from "react-dom/client";
import HighFiveApp from "./HighFiveApp";
import "./styles/global.css";

const root = createRoot(document.getElementById("root")!);
root.render(
  <React.StrictMode>
    <HighFiveApp />
  </React.StrictMode>,
);
