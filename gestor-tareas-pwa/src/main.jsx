import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App.jsx";

import { AuthProvider } from "./context/AuthContext";

import GlobalStyles from "./styles/GlobalStyles";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>

        <GlobalStyles />

        <App />

      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);