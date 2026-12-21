function Topbar() {
  return (
    <header className="topbar">
      {/* Shows the current page location */}
      <div className="breadcrumb">
        <span>Workspace</span>
        <span>/</span>
        <strong>Dashboard</strong>
      </div>

      {/* Search, notifications and user profile */}
      <div className="topbar-actions">
        {/* Search input */}
        <input
          type="search"
          placeholder="Search anything..."
          className="search-input"
        />

        {/* Notification button */}
        <button className="notification-button" type="button">
          ♧<span className="notification-dot"></span>
        </button>

        {/* Logged-in user information */}
        <div className="profile">
          <div className="profile-avatar">JD</div>

          <div>
            <h4>John Doe</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
