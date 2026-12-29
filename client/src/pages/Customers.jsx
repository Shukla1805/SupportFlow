import { useState } from "react";
import customers from "../data/customers";
import { Link } from "react-router-dom";
function Customers() {
  const [search, setSearch] = useState("");

  const filteredCustomers = customers.filter((customer) => {
    return (
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="dashboard-content">
      <div className="page-heading">
        <div>
          <h1>Customers</h1>
          <p>Manage and view your customer information.</p>
        </div>
      </div>

      <div className="ticket-filters">
        <input
          type="search"
          className="search-input"
          placeholder="Search customers by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="ticket-count">
        Showing {filteredCustomers.length} of {customers.length} customers
      </div>

      <div className="tickets-section">
        <div className="section-heading">
          <div>
            <h2>All Customers</h2>
            <p>View and manage your customer information.</p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Joined Date</th>
                <th>Total Tickets</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <Link to={`/customers/${customer.id}`}>
                        {customer.name}
                      </Link>
                    </td>
                    <td>{customer.email}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.joinedDate}</td>
                    <td>{customer.totalTickets}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No customers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Customers;
