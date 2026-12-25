// Importing the reusable Sidebar and Topbar components
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { Outlet } from "react-router-dom";
// CompanyLayout provides the common layout for company-side pages
function CompanyLayout() {
  return (
    <div className="app-layout">
      {/* Sidebar remains visible across all company pages */}
      <Sidebar />

      {/* Main area containing the topbar and page content */}
      <main className="main-content">
        {/* Topbar remains visible across all company pages */}
        <Topbar />

        {/* Child page content will be rendered here */}
        <Outlet />
      </main>
    </div>
  );
}

// Exporting the layout for use in App.jsx
export default CompanyLayout;
