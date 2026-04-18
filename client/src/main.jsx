import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#1e1b2e",
          color: "#fff",
          border: "1px solid rgba(217, 70, 239, 0.3)",
          borderRadius: "12px",
        },
        success: {
          iconTheme: { primary: "#d946ef", secondary: "#fff" },
        },
        error: {
          iconTheme: { primary: "#ef4444", secondary: "#fff" },
        },
      }}
    />
  </React.StrictMode>
);
