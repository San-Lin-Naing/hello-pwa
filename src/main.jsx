
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { registerSW } from "virtual:pwa-register";

registerSW({
  immediate: true,

  onOfflineReady() {
    console.log("App is ready to work offline!");
  },

  onRegisterError(error) {
    console.error("Service Worker registration failed:", error);
  },
});

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
