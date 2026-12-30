// Analytics page component

// Import chart components from Recharts
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { useTickets } from "../context/TicketContext";
// Import the list of support agents
import agents from "../data/agents";
function Analytics() {
  // Get the latest ticket data from shared application state
  const { tickets } = useTickets();
  // Calculate the total number of tickets
  const totalTickets = tickets.length;

  // Count tickets that are currently open
  const openTickets = tickets.filter(
    (ticket) => ticket.status === "Open",
  ).length;

  // Count tickets that have been resolved
  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "Resolved",
  ).length;

  // Count tickets currently being worked on
  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === "In Progress",
  ).length;

  // Count tickets that are closed
  const closedTickets = tickets.filter(
    (ticket) => ticket.status === "Closed",
  ).length;

  // Count tickets based on their priority
  const highPriorityTickets = tickets.filter(
    (ticket) => ticket.priority === "High",
  ).length;

  const mediumPriorityTickets = tickets.filter(
    (ticket) => ticket.priority === "Medium",
  ).length;

  const lowPriorityTickets = tickets.filter(
    (ticket) => ticket.priority === "Low",
  ).length;

  // Calculate ticket performance for each support agent
  const agentPerformance = agents.map((agent) => {
    // Get all tickets assigned to the current agent
    const assignedTickets = tickets.filter(
      (ticket) => ticket.assignedAgent === agent.name,
    );

    // Count the agent's open tickets
    const open = assignedTickets.filter(
      (ticket) => ticket.status === "Open",
    ).length;

    // Count the agent's tickets currently in progress
    const inProgress = assignedTickets.filter(
      (ticket) => ticket.status === "In Progress",
    ).length;

    // Count the agent's resolved tickets
    const resolved = assignedTickets.filter(
      (ticket) => ticket.status === "Resolved",
    ).length;

    // Return the calculated performance data
    return {
      name: agent.name,
      total: assignedTickets.length,
      open,
      inProgress,
      resolved,
    };
  });

  // Prepare ticket status data for the pie chart
  const statusChartData = [
    { name: "Open", value: openTickets },
    { name: "In Progress", value: inProgressTickets },
    { name: "Resolved", value: resolvedTickets },
    { name: "Closed", value: closedTickets },
  ];

  // Prepare ticket priority data for the bar chart
  const priorityChartData = [
    { name: "High", tickets: highPriorityTickets },
    { name: "Medium", tickets: mediumPriorityTickets },
    { name: "Low", tickets: lowPriorityTickets },
  ];

  // Display a message when there are no tickets
  if (tickets.length === 0) {
    return (
      <div className="dashboard-content">
        <div className="page-heading">
          <div>
            <h1>Analytics</h1>
            <p>Monitor your support team's performance and metrics.</p>
          </div>
        </div>

        <div className="tickets-section">
          <h2>No Ticket Data Available</h2>
          <p>
            Analytics will appear here once your team starts receiving tickets.
          </p>
        </div>
      </div>
    );
  }
  return (
    // Main container for the page
    <div className="dashboard-content">
      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>Analytics</h1>
          <p>Monitor your support team's performance and metrics.</p>
        </div>
      </div>

      {/* Analytics section */}
      {/* Display overview analytics */}
      <div className="stats-grid">
        {/* Total tickets card */}
        <div className="stat-card">
          <div className="stat-info">
            <p>Total Tickets</p>
            <h2>{totalTickets}</h2>
          </div>
        </div>

        {/* Open tickets card */}
        <div className="stat-card">
          <div className="stat-info">
            <p>Open Tickets</p>
            <h2>{openTickets}</h2>
          </div>
        </div>

        {/* In progress tickets card */}
        <div className="stat-card">
          <div className="stat-info">
            <p>In Progress</p>
            <h2>{inProgressTickets}</h2>
          </div>
        </div>

        {/* Resolved tickets card */}
        <div className="stat-card">
          <div className="stat-info">
            <p>Resolved Tickets</p>
            <h2>{resolvedTickets}</h2>
          </div>
        </div>
      </div>

      {/* Display ticket priority distribution */}
      <div className="tickets-section" style={{ marginTop: "24px" }}>
        <div className="section-heading">
          <div>
            <h2>Priority Distribution</h2>
            <p>Breakdown of tickets based on their priority level.</p>
          </div>
        </div>

        <div className="stats-grid">
          {/* High priority tickets */}
          <div className="stat-card">
            <div className="stat-info">
              <p>High Priority</p>
              <h2>{highPriorityTickets}</h2>
            </div>
          </div>

          {/* Medium priority tickets */}
          <div className="stat-card">
            <div className="stat-info">
              <p>Medium Priority</p>
              <h2>{mediumPriorityTickets}</h2>
            </div>
          </div>

          {/* Low priority tickets */}
          <div className="stat-card">
            <div className="stat-info">
              <p>Low Priority</p>
              <h2>{lowPriorityTickets}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Display ticket status distribution */}
      <div className="tickets-section" style={{ marginTop: "24px" }}>
        <div className="section-heading">
          <div>
            <h2>Ticket Status Distribution</h2>
            <p>Breakdown of tickets based on their current status.</p>
          </div>
        </div>

        <div className="stats-grid">
          {/* Open tickets */}
          <div className="stat-card">
            <div className="stat-info">
              <p>Open</p>
              <h2>{openTickets}</h2>
            </div>
          </div>

          {/* In progress tickets */}
          <div className="stat-card">
            <div className="stat-info">
              <p>In Progress</p>
              <h2>{inProgressTickets}</h2>
            </div>
          </div>

          {/* Resolved tickets */}
          <div className="stat-card">
            <div className="stat-info">
              <p>Resolved</p>
              <h2>{resolvedTickets}</h2>
            </div>
          </div>

          {/* Closed tickets */}
          <div className="stat-card">
            <div className="stat-info">
              <p>Closed</p>
              <h2>{closedTickets}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Ticket Status Doughnut Chart */}
      <div className="tickets-section" style={{ marginTop: "24px" }}>
        <div className="section-heading">
          <div>
            <h2>Ticket Status Overview</h2>
            <p>Visual breakdown of tickets by status.</p>
          </div>
        </div>

        <div style={{ width: "100%", height: "320px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusChartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={110}
                paddingAngle={3}
              >
                {statusChartData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={["#2563eb", "#f59e0b", "#10b981", "#94a3b8"][index]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ticket Priority Bar Chart */}
      <div className="tickets-section" style={{ marginTop: "24px" }}>
        <div className="section-heading">
          <div>
            <h2>Ticket Priority Overview</h2>
            <p>Number of tickets across different priority levels.</p>
          </div>
        </div>

        <div style={{ width: "100%", height: "320px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={priorityChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="tickets" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Display agent performance analytics */}
      <div className="tickets-section" style={{ marginTop: "24px" }}>
        <div className="section-heading">
          <div>
            <h2>Agent Performance</h2>
            <p>Overview of tickets assigned to each support agent.</p>
          </div>
        </div>

        {/* Table displaying each agent's ticket performance */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Agent Name</th>
                <th>Total Tickets</th>
                <th>Open Tickets</th>
                <th>In Progress</th>
                <th>Resolved Tickets</th>
              </tr>
            </thead>

            <tbody>
              {/* Display one row for each support agent */}
              {agentPerformance.map((agent) => (
                <tr key={agent.name}>
                  <td>{agent.name}</td>
                  <td>{agent.total}</td>
                  <td>{agent.open}</td>
                  <td>{agent.inProgress}</td>
                  <td>{agent.resolved}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Exporting the component
export default Analytics;
