import React from "react";
import ReactDOM from "react-dom/client";
import "antd/dist/reset.css"; // Ant Design CSS
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap
import "./index.css"; // Tailwind hoặc CSS chung
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
