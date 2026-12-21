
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

        <a href="#" className="nav-item active">
          <span>▦</span> Dashboard
        </a>

        <a href="#" className="nav-item">
          <span>▤</span> Tickets
        </a>

        <a href="#" className="nav-item">
          <span>♙</span> Customers
        </a>

        <a href="#" className="nav-item">
          <span>▣</span> Knowledge Base
        </a>

        <a href="#" className="nav-item">
          <span>▥</span> Analytics
        </a>

        <span className="nav-label settings-label">
          PREFERENCES
        </span>

        <a href="#" className="nav-item">
          <span>⚙</span> Settings
        </a>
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
  )
}

export default Sidebar
