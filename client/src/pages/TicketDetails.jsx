import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
// Store the conversation messages for the selected ticket
import conversations from "../data/conversations";
import { useTickets } from "../context/TicketContext";
import agents from "../data/agents";
function TicketDetails() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const { tickets, setTickets } = useTickets();

  // Store the conversation messages for the selected ticket
  const [messages, setMessages] = useState(conversations[ticketId] || []);
  // Store the reply being typed by the agent
  const [reply, setReply] = useState("");

  // Function to send a new agent reply
  function handleSendReply() {
    // Prevent sending an empty message
    if (!reply.trim()) return;

    // Create a new message object
    const newMessage = {
      id: Date.now(),
      sender: "John Doe",
      role: "Agent",
      message: reply.trim(),
      time: new Date().toLocaleString(),
    };

    // Add the new message to the conversation
    setMessages((previousMessages) => [...previousMessages, newMessage]);

    // Clear the reply box
    setReply("");
  }
  // Update the selected ticket's status and priority
  function handleTicketUpdate(field, value) {
    setTickets((previousTickets) =>
      previousTickets.map((item) =>
        item.id === ticketId ? { ...item, [field]: value } : item,
      ),
    );
  }

  // Find the selected ticket using its ID
  const ticket = tickets.find((item) => item.id === ticketId);

  // Store the currently selected ticket status
  const [status, setStatus] = useState(ticket?.status || "Open");

  // Store the currently selected ticket priority
  const [priority, setPriority] = useState(ticket?.priority || "Medium");

  // Handle invalid ticket IDs
  if (!ticket) {
    return (
      <div className="dashboard-content">
        <h2>Ticket not found</h2>
        <button onClick={() => navigate("/tickets")}>Back to Tickets</button>
      </div>
    );
  }

  return (
    <div className="dashboard-content">
      {/* Page heading */}
      <div className="page-heading">
        <div>
          <button
            className="secondary-button"
            onClick={() => navigate("/tickets")}
          >
            ← Back to Tickets
          </button>

          <h1 style={{ marginTop: "18px" }}>Ticket #{ticket.id}</h1>

          <p>{ticket.subject}</p>
        </div>
      </div>

      {/* Ticket information */}
      <div className="tickets-section">
        <div className="section-heading">
          <div>
            <h2>Ticket Information</h2>
            <p>Details of the customer support request.</p>
          </div>
        </div>

        <div className="ticket-details-grid">
          <div>
            <label>Ticket ID</label>
            <p>#{ticket.id}</p>
          </div>

          <div>
            <label>Customer</label>
            <p>{ticket.customer}</p>
          </div>

          <div>
            <label>Subject</label>
            <p>{ticket.subject}</p>
          </div>

          <div>
            <label>Status</label>
            <select
              className="filter-select"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                handleTicketUpdate("status", e.target.value);
              }}
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div>
            <label>Priority</label>
            <select
              className="filter-select"
              value={priority}
              onChange={(e) => {
                setPriority(e.target.value);
                handleTicketUpdate("priority", e.target.value);
              }}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
            </select>
          </div>

          <div>
            <label>Assigned Agent</label>
            <select
              className="filter-select"
              value={ticket.assignedAgent || ""}
              onChange={(e) =>
                handleTicketUpdate("assignedAgent", e.target.value)
              }
            >
              <option value="">Unassigned</option>

              {agents.map((agent) => (
                <option key={agent.id} value={agent.name}>
                  {agent.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Created On</label>
            <p>{ticket.date}</p>
          </div>
        </div>
      </div>

      {/* Conversation History */}
      <div className="tickets-section conversation-section">
        <div className="section-heading">
          <div>
            <h2>Conversation History</h2>
            <p>Messages exchanged between the customer and support team.</p>
          </div>
        </div>

        <div className="conversation-messages">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`message ${message.role.toLowerCase()}`}
            >
              <div className="message-header">
                <strong>{message.sender}</strong>
                <span>{message.time}</span>
              </div>

              <p>{message.message}</p>
            </div>
          ))}
        </div>
        {/* Reply composer */}
        <div className="reply-composer">
          <textarea
            placeholder="Write your reply..."
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            rows="4"
          />

          <button
            className="primary-button"
            onClick={handleSendReply}
            disabled={!reply.trim()}
          >
            Send Reply
          </button>
        </div>
      </div>
    </div>
  );
}

export default TicketDetails;
