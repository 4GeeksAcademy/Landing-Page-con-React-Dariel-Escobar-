import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./components/Home";

// Bootstrap CSS y JS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

ReactDOM.createRoot(document.getElementById("app")).render(
  <React.StrictMode>
    <Home />
  </React.StrictMode>
);