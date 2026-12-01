import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";
import "@fontsource-variable/inter";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./sap-theme.css";
import "./brand-theme.css";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
