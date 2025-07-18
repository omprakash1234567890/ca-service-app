import React, { useState } from "react";
import Modal from "./Modal"; // assuming Modal is in the same folder
import { caServices } from "../constants/caServices"; // ✅ FIXED import path

const TeamAllocationModal = ({ onClose, serviceRequest, employees, departments, onAssign }) => {
  const [selectedDepartment, setSelectedDepartment] = useState(serviceRequest.department || "");
  const [selectedEmployee, setSelectedEmployee] = useState(serviceRequest.assignedTo || "");

  const handleAssignClick = () => {
    if (!selectedDepartment || !selectedEmployee) {
      alert("Please select both a department and an employee.");
      return;
    }

    onAssign(serviceRequest.id, selectedDepartment, selectedEmployee);
    onClose();
  };

  return (
    <Modal title={`Allocate Team - ${serviceRequest.id}`} onClose={onClose}>
      <div className="space-y-4 text-gray-700 text-sm">
        <div>
          <p><strong>Service Type:</strong> {caServices.find(s => s.id === serviceRequest.serviceType)?.name || "N/A"}</p>
          <p><strong>Description:</strong> {serviceRequest.description}</p>
        </div>

        <div>
          <label htmlFor="department" className="block mb-1 font-medium">Department</label>
          <select
            id="department"
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500"
          >
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>{dept.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="employee" className="block mb-1 font-medium">Assign To</label>
          <select
            id="employee"
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500"
          >
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp} value={emp}>{emp}</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleAssignClick}
          className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
        >
          Confirm Assignment
        </button>
      </div>
    </Modal>
  );
};

export default TeamAllocationModal;
