import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Company branding */}
      <div className="brand">
        <div className="brand-icon">S</div>
        <h2>SupportFlow</h2>
      </div>

      {/* Current company workspace */}
      <div className="workspace">
        <span className="workspace-label">WORKSPACE</span>

        <div className="workspace-name">
          <div className="company-avatar">A</div>

          <div>
            <h4>Acme Corporation</h4>
            <p>Free Plan</p>
          </div>
        </div>
      </div>

      {/* Navigation links */}
      <nav className="navigation">
        <span className="nav-label">MENU</span>

        {/* Dashboard navigation */}
        <NavLink to="/dashboard" className="nav-item">
          <span>▦</span> Dashboard
        </NavLink>

        {/* Tickets navigation */}
        <NavLink to="/tickets" className="nav-item">
          <span>▤</span> Tickets
        </NavLink>

        {/* Placeholder navigation */}
        <NavLink to="/customers" className="nav-item">
          <span>♙</span>Customers
        </NavLink>

        {/* Navigates to the Knowledge Base page */}
        <NavLink to="/knowledge-base" className="nav-item">
          <span>▣</span> Knowledge Base
        </NavLink>

        {/* Navigates to the Analytics page */}
        <NavLink to="/analytics" className="nav-item">
          <span>▥</span> Analytics
        </NavLink>

        <span className="nav-label settings-label">PREFERENCES</span>

        {/* Navigates to the Settings page */}
        <NavLink to="/settings" className="nav-item">
          <span>⚙</span> Settings
        </NavLink>
      </nav>

      {/* Help section at the bottom */}
      <div className="sidebar-bottom">
        <div className="help-card">
          <h4>Need help?</h4>
          <p>Visit our help center for assistance.</p>
          <a href="#">Get support →</a>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
