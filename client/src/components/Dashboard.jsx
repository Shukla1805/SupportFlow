function Dashboard() {
  return (
    <div className="dashboard-content">
      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Here's what's happening with your support team today.</p>
        </div>

        <button className="primary-button">+ Create Ticket</button>
      </div>

      {/* Statistics cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Tickets</p>
          <h2>1,284</h2>
          <span>+12.5% from last month</span>
        </div>

        <div className="stat-card">
          <p>Open Tickets</p>
          <h2>248</h2>
          <span>Currently awaiting resolution</span>
        </div>

        <div className="stat-card">
          <p>Resolved Tickets</p>
          <h2>986</h2>
          <span>+8.2% from last month</span>
        </div>

        <div className="stat-card">
          <p>Average Response Time</p>
          <h2>2.4 hrs</h2>
          <span>15% faster than last month</span>
        </div>
      </div>

      {/* Recent tickets */}
      <div className="tickets-section">
        <div className="section-heading">
          <div>
            <h2>Recent Tickets</h2>
            <p>Latest customer support requests</p>
          </div>

          <button className="view-all-button">View all</button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Customer</th>
                <th>Subject</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>#TK-1024</td>
                <td>Sarah Johnson</td>
                <td>Unable to access account</td>
                <td>
                  <span className="status-badge open">Open</span>
                </td>
                <td>
                  <span className="priority high">High</span>
                </td>
                <td>Dec 21, 2026</td>
              </tr>

              <tr>
                <td>#TK-1023</td>
                <td>Michael Chen</td>
                <td>Payment not processed</td>
                <td>
                  <span className="status-badge progress">In Progress</span>
                </td>
                <td>
                  <span className="priority medium">Medium</span>
                </td>
                <td>Dec 21, 2026</td>
              </tr>

              <tr>
                <td>#TK-1022</td>
                <td>Emily Davis</td>
                <td>Request for invoice</td>
                <td>
                  <span className="status-badge resolved">Resolved</span>
                </td>
                <td>
                  <span className="priority low">Low</span>
                </td>
                <td>Dec 20, 2026</td>
              </tr>

              <tr>
                <td>#TK-1021</td>
                <td>James Wilson</td>
                <td>Product delivery delay</td>
                <td>
                  <span className="status-badge open">Open</span>
                </td>
                <td>
                  <span className="priority high">High</span>
                </td>
                <td>Dec 20, 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
