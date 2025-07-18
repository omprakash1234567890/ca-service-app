import React, { useState } from "react";
import TeamAllocationModal from "../components/TeamAllocationModal";
import ServiceInfoModal from "../components/ServiceInfoModal";

const AdminDashboard = ({ onLogout, onShowChat, onShowProfile, onShowNotifications }) => {
  const [clients, setClients] = useState([
    { name: "Demo Client User", email: "client@example.com", joined: "7/15/2025" },
    { name: "Acme Corp", email: "acme@example.com", joined: "7/15/2025" },
    { name: "Beta Solutions", email: "beta@example.com", joined: "7/15/2025" }
  ]);
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");

  const [serviceRequests, setServiceRequests] = useState([
    {
      id: "REQ1001",
      client: "Demo Client User",
      serviceType: "Income Tax Filing",
      description: "Need assistance with corporate income tax filing for FY2024.",
      status: "Pending",
      department: "N/A",
      assignedTo: "N/A",
      progress: "Awaiting Approval",
      files: ["income_details.pdf", "pan_card.jpg"]
    },
    {
      id: "REQ1002",
      client: "Demo Client User",
      serviceType: "Bookkeeping & Accounting",
      description: "Reconcile Q1 2024 accounts for Beta Solutions.",
      status: "Approved",
      department: "Financial Advisory Department",
      assignedTo: "employee",
      progress: "Assigned to Employee",
      files: ["q1_statement.pdf"]
    }
  ]);

  const [showAllocationModal, setShowAllocationModal] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState(null);
  const [selectedServiceInfo, setSelectedServiceInfo] = useState(null);

  const handleAddClient = () => {
    if (clientName && clientEmail) {
      setClients([...clients, {
        name: clientName,
        email: clientEmail,
        joined: new Date().toLocaleDateString()
      }]);
      setClientName("");
      setClientEmail("");
    }
  };

  const handleApprove = (index) => {
    const updated = [...serviceRequests];
    updated[index].status = "Approved";
    updated[index].progress = "Approved by Admin";
    setServiceRequests(updated);
  };

  const handleAllocateClick = (id) => {
    setSelectedRequestId(id);
    setShowAllocationModal(true);
  };

  const handleAssign = (id, department, employee) => {
    const updated = serviceRequests.map((req) =>
      req.id === id ? {
        ...req,
        department,
        assignedTo: employee,
        progress: "Assigned to Employee"
      } : req
    );
    setServiceRequests(updated);
    setShowAllocationModal(false);
  };

  const handleShowInfo = (info) => {
    setSelectedServiceInfo(info);
  };

  const handleStartTask = (id) => {
    const updated = serviceRequests.map((req) =>
      req.id === id ? { ...req, progress: "In Progress" } : req
    );
    setServiceRequests(updated);
  };

  const handleCompleteTask = (id) => {
    const updated = serviceRequests.map((req) =>
      req.id === id ? { ...req, progress: "Completed" } : req
    );
    setServiceRequests(updated);
  };

  const assignedTasks = serviceRequests.filter(r => r.progress === "Assigned to Employee" || r.progress === "In Progress" || r.progress === "Completed");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* ✅ Added Admin Page Title */}
      <h1 className="text-2xl font-bold text-center text-indigo-700 mb-4">Admin Page</h1>

      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-indigo-800">CA Service Management</h1>
        <div className="flex gap-4 text-sm">
          <button onClick={onShowChat} className="text-blue-600 hover:underline">Chat</button>
          <button onClick={onShowNotifications} className="text-blue-600 hover:underline">Notifications</button>
          <button onClick={onShowProfile} className="text-blue-600 hover:underline">Profile</button>
          <button onClick={onLogout} className="text-red-600 hover:underline">Logout</button>
        </div>
      </header> 

      {/* Client Management Section */}
      <section className="mb-8 bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold text-indigo-700 mb-2">Client Management</h2>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <input value={clientName} onChange={e => setClientName(e.target.value)} placeholder="New Client Name" className="border p-2 rounded-md w-full" />
          <input value={clientEmail} onChange={e => setClientEmail(e.target.value)} placeholder="New Client Email" className="border p-2 rounded-md w-full" />
          <button onClick={handleAddClient} className="bg-indigo-600 text-white px-4 py-2 rounded">Add Client</button>
        </div>
        <table className="w-full text-sm border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Joined</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">{client.name}</td>
                <td className="p-2">{client.email}</td>
                <td className="p-2">{client.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Service Request Section */}
      <section className="mb-8 bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold text-indigo-700 mb-2">Service Oversight (Client Requests)</h2>
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-2">ID</th>
              <th className="text-left p-2">Client</th>
              <th className="text-left p-2">Service</th>
              <th className="text-left p-2">Description</th>
              <th className="text-left p-2">Status</th>
              <th className="text-left p-2">Department</th>
              <th className="text-left p-2">Assigned To</th>
              <th className="text-left p-2">Progress</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {serviceRequests.map((r, i) => (
              <tr key={r.id} className="border-t">
                <td className="p-2">{r.id}</td>
                <td className="p-2">{r.client}</td>
                <td className="p-2">{r.serviceType}</td>
                <td className="p-2">
                  <button className="text-indigo-600 underline" onClick={() => handleShowInfo(r)}>
                    View Details
                  </button>
                </td>
                <td className="p-2">
                  {r.status === "Approved" ? (
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">Approved</span>
                  ) : (
                    <button onClick={() => handleApprove(i)} className="bg-blue-500 text-white px-2 py-1 rounded text-xs">Approve</button>
                  )}
                </td>
                <td className="p-2">{r.department}</td>
                <td className="p-2">{r.assignedTo}</td>
                <td className="p-2">{r.progress}</td>
                <td className="p-2">
                  {r.status === "Approved" && r.progress === "Approved by Admin" && (
                    <button onClick={() => handleAllocateClick(r.id)} className="bg-indigo-600 text-white px-3 py-1 rounded text-xs">Allocate Team</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Assigned Tasks Section */}
      <section className="mb-8 bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold text-indigo-700 mb-2">All Assigned Tasks</h2>
        <table className="w-full text-sm">
          <thead className="bg-blue-100">
            <tr>
              <th className="text-left p-2">ID</th>
              <th className="text-left p-2">Client</th>
              <th className="text-left p-2">Service</th>
              <th className="text-left p-2">Assigned To</th>
              <th className="text-left p-2">Progress</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {assignedTasks.map((r, i) => (
              <tr key={r.id} className={i % 2 === 0 ? "bg-white border-t" : "bg-blue-50 border-t"}>
                <td className="p-2">{r.id}</td>
                <td className="p-2">{r.client}</td>
                <td className="p-2">{r.serviceType}</td>
                <td className="p-2">{r.assignedTo}</td>
                <td className="p-2">{r.progress}</td>
                <td className="p-2 space-x-2">
                  {r.progress !== "In Progress" && r.progress !== "Completed" && (
                    <button onClick={() => handleStartTask(r.id)} className="bg-yellow-500 text-white text-xs px-3 py-1 rounded">Start</button>
                  )}
                  {r.progress === "In Progress" && (
                    <button onClick={() => handleCompleteTask(r.id)} className="bg-green-600 text-white text-xs px-3 py-1 rounded">Complete</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Modals */}
      {showAllocationModal && (
        <TeamAllocationModal
          onClose={() => setShowAllocationModal(false)}
          serviceRequest={{ id: selectedRequestId }}
          employees={["employee"]}
          departments={[
            { id: "finance", name: "Finance Department" },
            { id: "advisory", name: "Advisory Department" }
          ]}
          onAssign={handleAssign}
        />
      )}

      {selectedServiceInfo && (
        <ServiceInfoModal
          onClose={() => setSelectedServiceInfo(null)}
          service={selectedServiceInfo}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
