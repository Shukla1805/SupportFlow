import { useState } from "react";
import agents from "../../data/agents";

function CreateTicketForm({ onCreate, onCancel }) {
  const [customer, setCustomer] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [assignedAgent, setAssignedAgent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newTicket = {
      id: `TK-${Date.now()}`,
      customer: customer.trim(),
      subject: subject.trim(),
      description: description.trim(),
      status: "Open",
      priority,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      assignedAgent,
    };

    onCreate(newTicket);
  }

  return (
    <div className="tickets-section create-ticket-section">
      <div className="section-heading">
        <div>
          <h2>Create New Ticket</h2>
          <p>Enter the details of the customer's support request.</p>
        </div>
      </div>

      <form className="create-ticket-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Customer Name</label>
          <input
            type="text"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            placeholder="Enter customer name"
            required
          />
        </div>

        <div className="form-group">
          <label>Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter ticket subject"
            required
          />
        </div>

        <div className="form-group full-width">
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the customer's issue"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label>Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>

        <div className="form-group">
          <label>Assign Agent</label>
          <select
            value={assignedAgent}
            onChange={(e) => setAssignedAgent(e.target.value)}
          >
            <option value="">Unassigned</option>
            {agents.map((agent) => (
              <option key={agent.id} value={agent.name}>
                {agent.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={onCancel}>
            Cancel
          </button>

          <button type="submit" className="primary-button">
            Create Ticket
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateTicketForm;
