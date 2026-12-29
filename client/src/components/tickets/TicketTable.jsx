import { Link } from "react-router-dom";
function TicketTable({ tickets }) {
  return (
    <div className="tickets-section">
      <div className="section-heading">
        <div>
          <h2>All Tickets</h2>
          <p>View and manage all customer support requests.</p>
        </div>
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
              <th>Assigned Agent</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {tickets.length > 0 ? (
              tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>
                    <Link to={`/tickets/${ticket.id}`}>#{ticket.id}</Link>
                  </td>
                  <td>{ticket.customer}</td>
                  <td>{ticket.subject}</td>

                  <td>
                    <span
                      className={`status-badge ${
                        ticket.status === "In Progress"
                          ? "progress"
                          : ticket.status.toLowerCase()
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`priority ${ticket.priority.toLowerCase()}`}
                    >
                      {ticket.priority}
                    </span>
                  </td>

                  <td>{ticket.assignedAgent || "Unassigned"}</td>
                  <td>{ticket.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No tickets found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TicketTable;
