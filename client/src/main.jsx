import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App.jsx";

// Import the providers that manage shared application data
import { TicketProvider } from "./context/TicketContext";
import { ArticleProvider } from "./context/ArticleContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      {/* Manage shared ticket data */}
      <TicketProvider>
        {/* Manage shared knowledge base article data */}
        <ArticleProvider>
          <App />
        </ArticleProvider>
      </TicketProvider>
    </BrowserRouter>
  </StrictMode>,
);
