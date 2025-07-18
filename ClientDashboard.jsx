import React, { useState } from "react";
import DocumentRequirementsModal from "../components/DocumentRequirementsModal";
import ServiceInfoModal from "../components/ServiceInfoModal";

const serviceOptions = [
  {
    type: "Income Tax Filing",
    documents: ["PAN Card", "Form 16", "Bank Statements"]
  },
  {
    type: "GST Compliance",
    documents: ["GST Certificate", "Invoice Details", "Purchase Register"]
  },
  {
    type: "Audit & Assurance",
    documents: ["Balance Sheet", "Profit & Loss Statement", "Trial Balance"]
  }
];

const ClientDashboard = ({ onLogout, onShowChat, onShowProfile, onShowNotifications }) => {
  const [serviceType, setServiceType] = useState("");
  const [description, setDescription] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [showDocModal, setShowDocModal] = useState(false);
  const [requests, setRequests] = useState([
    {
      id: "REQ1234",
      serviceType: "Income Tax Filing",
      description: "Filing taxes for FY 2023-24",
      progress: 30,
      files: ["form16.pdf", "pancard.jpg"],
      status: "In Progress"
    },
    {
      id: "REQ5678",
      serviceType: "GST Compliance",
      description: "Monthly GST returns for Q1",
      progress: 70,
      files: ["invoice_data.xlsx"],
      status: "Pending"
    }
  ]);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const handleFileUpload = (e) => {
    setUploadedFiles(Array.from(e.target.files));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!serviceType || !description || uploadedFiles.length === 0) {
      alert("Please fill all fields and upload documents.");
      return;
    }

    const newRequest = {
      id: `REQ${Math.floor(1000 + Math.random() * 9000)}`,
      serviceType,
      description,
      progress: 0,
      files: uploadedFiles.map((file) => file.name),
      status: "Pending"
    };

    setRequests([newRequest, ...requests]);
    setServiceType("");
    setDescription("");
    setUploadedFiles([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-800">Client Dashboard</h1>
        <div className="flex gap-4">
          <button onClick={onShowChat} className="text-sm text-blue-600 hover:underline">Chat</button>
          <button onClick={onShowNotifications} className="text-sm text-blue-600 hover:underline">Notifications</button>
          <button onClick={onShowProfile} className="text-sm text-blue-600 hover:underline">Profile</button>
          <button onClick={onLogout} className="text-sm text-red-600 hover:underline">Logout</button>
        </div>
      </header>

      {/* Analysis Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Total Requests</p>
          <p className="text-2xl font-bold">{requests.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Completed</p>
          <p className="text-2xl font-bold">{requests.filter(r => r.progress === 100).length}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-gray-500">Pending</p>
          <p className="text-2xl font-bold">{requests.filter(r => r.progress < 100).length}</p>
        </div>
      </section>

      {/* Submit Request Form */}
      <section className="bg-white p-6 rounded-2xl shadow mb-8">
        <h2 className="text-xl font-semibold text-green-700 mb-4">Submit a New Service Request</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
            <div className="flex items-center gap-3">
              <select
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
              >
                <option value="">Select a service</option>
                {serviceOptions.map((option) => (
                  <option key={option.type} value={option.type}>{option.type}</option>
                ))}
              </select>
              {serviceType && (
                <button
                  type="button"
                  onClick={() => setShowDocModal(true)}
                  className="text-sm text-indigo-600 underline"
                >
                  View Required Docs
                </button>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Briefly describe your requirement..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Documents</label>
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-green-600 file:text-white hover:file:bg-green-700"
            />
          </div>

          <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700">
            Submit Request
          </button>
        </form>
      </section>

      {/* Request List */}
      <section className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold text-green-700 mb-4">Your Submitted Requests</h2>
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-2">ID</th>
              <th className="text-left p-2">Service</th>
              <th className="text-left p-2">Description</th>
              <th className="text-left p-2">Progress</th>
              <th className="text-left p-2">Documents</th>
              <th className="text-left p-2">Details</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="p-2">{r.id}</td>
                <td className="p-2">{r.serviceType}</td>
                <td className="p-2 truncate max-w-xs">{r.description}</td>
                <td className="p-2 w-48">
                  <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-green-500 h-4 transition-all"
                      style={{ width: `${r.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-600 ml-1">{r.progress}%</span>
                </td>
                <td className="p-2">
                  <button
                    onClick={() => setSelectedRequest(r)}
                    className="text-indigo-600 underline text-xs"
                  >
                    View Docs
                  </button>
                </td>
                <td className="p-2">
                  <button
                    onClick={() => setSelectedRequest(r)}
                    className="text-blue-600 underline text-xs"
                  >
                    View Info
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Modals */}
      {showDocModal && (
        <DocumentRequirementsModal
          onClose={() => setShowDocModal(false)}
          documents={serviceOptions.find((opt) => opt.type === serviceType)?.documents || []}
          serviceType={serviceType}
        />
      )}

      {selectedRequest && (
        <ServiceInfoModal
          service={selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}
    </div>
  );
};

export default ClientDashboard;
