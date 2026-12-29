import { useParams, useNavigate } from "react-router-dom";
import customers from "../data/customers";
import { useTickets } from "../context/TicketContext";
import { Link } from "react-router-dom";

function CustomerDetails() {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const { tickets } = useTickets();

  const customer = customers.find((item) => item.id === Number(customerId));

  if (!customer) {
    return (
      <div className="dashboard-content">
        <h2>Customer not found</h2>
        <button
          className="secondary-button"
          onClick={() => navigate("/customers")}
        >
          Back to Customers
        </button>
      </div>
    );
  }

  const customerTickets = tickets.filter(
    (ticket) => ticket.customer === customer.name,
  );

  return (
    <div className="dashboard-content">
      <div className="page-heading">
        <div>
          <button
            className="secondary-button"
            onClick={() => navigate("/customers")}
          >
            ← Back to Customers
          </button>

          <h1 style={{ marginTop: "18px" }}>{customer.name}</h1>
          <p>Customer profile and support history.</p>
        </div>
      </div>

      <div className="tickets-section">
        <div className="section-heading">
          <div>
            <h2>Customer Information</h2>
            <p>Personal and account information.</p>
          </div>
        </div>

        <div className="ticket-details-grid">
          <div>
            <label>Customer Name</label>
            <p>{customer.name}</p>
          </div>

          <div>
            <label>Email Address</label>
            <p>{customer.email}</p>
          </div>

          <div>
            <label>Phone Number</label>
            <p>{customer.phone}</p>
          </div>

          <div>
            <label>Joined Date</label>
            <p>{customer.joinedDate}</p>
          </div>

          <div>
            <label>Total Tickets</label>
            <p>{customerTickets.length}</p>
          </div>
        </div>
      </div>

      <div className="tickets-section" style={{ marginTop: "20px" }}>
        <div className="section-heading">
          <div>
            <h2>Ticket History</h2>
            <p>All support requests raised by this customer.</p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Subject</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {customerTickets.length > 0 ? (
                customerTickets.map((ticket) => (
                  <tr key={ticket.id}>
                    <td>
                      <Link to={`/tickets/${ticket.id}`}>#{ticket.id}</Link>
                    </td>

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

                    <td>{ticket.date}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No tickets found for this customer.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CustomerDetails;
