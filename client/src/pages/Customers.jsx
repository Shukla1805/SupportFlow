// Customers page component
function Customers() {
  return (
    // Main container for the page
    <div className="dashboard-content">
      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>Customers</h1>
          <p>Manage and view your customer information.</p>
        </div>
      </div>

      {/* Customers section */}
      <div className="tickets-section">
        <h2>All Customers</h2>

        {/* Temporary placeholder until customer data is connected */}
        <p>Your customers will appear here.</p>
      </div>
    </div>
  );
}

// Exporting the component
export default Customers;
