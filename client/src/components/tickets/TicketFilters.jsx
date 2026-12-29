// Component responsible for searching and filtering tickets
function TicketFilters({
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
}) {
  return (
    <div className="ticket-filters">
      {/* Search tickets by ID, customer or subject */}
      <input
        type="search"
        placeholder="Search tickets..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filter tickets by status */}
      <select
        className="filter-select"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="all">All Statuses</option>
        <option value="open">Open</option>
        <option value="in-progress">In Progress</option>
        <option value="resolved">Resolved</option>
      </select>

      {/* Filter tickets by priority */}
      <select
        className="filter-select"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="all">All Priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
    </div>
  );
}

export default TicketFilters;
