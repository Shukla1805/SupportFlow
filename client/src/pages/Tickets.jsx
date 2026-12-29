import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTickets } from "../context/TicketContext";
import TicketTable from "../components/tickets/TicketTable";
import TicketFilters from "../components/tickets/TicketFilters";
import CreateTicketForm from "../components/tickets/CreateTicketForm";

function Tickets() {
  const navigate = useNavigate();
  const { tickets, setTickets } = useTickets();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");

  function handleCreateTicket(newTicket) {
    setTickets((previousTickets) => [newTicket, ...previousTickets]);
    setShowCreateForm(false);
    navigate(`/tickets/${newTicket.id}`);
  }

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.id.toLowerCase().includes(search.toLowerCase()) ||
      ticket.customer.toLowerCase().includes(search.toLowerCase()) ||
      ticket.subject.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "all" ||
      ticket.status.toLowerCase().replace(/\s+/g, "-") === status;

    const matchesPriority =
      priority === "all" || ticket.priority.toLowerCase() === priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="dashboard-content">
      <div className="page-heading">
        <div>
          <h1>Tickets</h1>
          <p>Manage and track all customer support requests.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowCreateForm(true)}
        >
          + Create Ticket
        </button>
      </div>

      {showCreateForm ? (
        <CreateTicketForm
          onCreate={handleCreateTicket}
          onCancel={() => setShowCreateForm(false)}
        />
      ) : (
        <>
          <TicketFilters
            search={search}
            setSearch={setSearch}
            status={status}
            setStatus={setStatus}
            priority={priority}
            setPriority={setPriority}
          />

          <div className="ticket-count">
            Showing {filteredTickets.length} of {tickets.length} tickets
          </div>

          <TicketTable tickets={filteredTickets} />
        </>
      )}
    </div>
  );
}

export default Tickets;
