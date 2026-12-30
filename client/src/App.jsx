// Importing routing components from React Router
import { Routes, Route, Navigate } from "react-router-dom";

import "./App.css";

// Importing the company layout
import CompanyLayout from "./layouts/CompanyLayout";

// Importing individual pages
import Dashboard from "./components/Dashboard";
import Tickets from "./pages/Tickets";
import Customers from "./pages/Customers";
import KnowledgeBase from "./pages/KnowledgeBase";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import TicketDetails from "./pages/TicketDetails";
import CustomerDetails from "./pages/CustomerDetails";
import ArticleDetails from "./pages/ArticleDetails";
// Main application component
function App() {
  return (
    // Defining application routes
    <Routes>
      {/* All company pages share the CompanyLayout */}
      <Route element={<CompanyLayout />}>
        {/* Dashboard page */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Tickets page */}
        <Route path="/tickets" element={<Tickets />} />

        {/* Customers page */}
        <Route path="/customers" element={<Customers />} />
        <Route path="/customers/:customerId" element={<CustomerDetails />} />

        {/* Knowledge Base page */}
        <Route path="/knowledge-base" element={<KnowledgeBase />} />
        {/* Route for viewing an individual knowledge base article */}
        <Route path="/knowledge-base/:articleId" element={<ArticleDetails />} />

        {/* Analytics page */}
        <Route path="/analytics" element={<Analytics />} />

        {/* Settings page */}
        <Route path="/settings" element={<Settings />} />
      </Route>

      {/* Redirect root URL to Dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/tickets/:ticketId" element={<TicketDetails />} />
    </Routes>
  );
}

export default App;
