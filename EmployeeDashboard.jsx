import React, { useState } from "react";
import ProgressBar from "../components/ProgressBar";

const EmployeeDashboard = ({ onLogout, onShowChat, onShowProfile, onShowNotifications }) => {
  const [tasks, setTasks] = useState([
    {
      id: "T001",
      reqId: "REQ1001",
      serviceType: "Bookkeeping & Accounting",
      description: "Reconcile Q1 2024 accounts for Beta Solutions.",
      status: "In Progress",
      progress: 25,
    },
    {
      id: "T002",
      reqId: "REQ1002",
      serviceType: "Payroll Processing",
      description: "Process monthly payroll for March 2025.",
      status: "Completed",
      progress: 100,
    },
  ]);

  const handleComplete = (id) => {
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, status: "Completed", progress: 100 } : task
    );
    setTasks(updated);
  };

  const assignedTasks = tasks.filter((t) => t.progress < 100);
  const completedTasks = tasks.filter((t) => t.progress === 100);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-700">Employee Page</h1>
        <div className="flex gap-4 text-sm">
          <button onClick={onShowChat} className="text-blue-600 hover:underline">Chat</button>
          <button onClick={onShowNotifications} className="text-blue-600 hover:underline">Notifications</button>
          <button onClick={onShowProfile} className="text-blue-600 hover:underline">Profile</button>
          <button onClick={onLogout} className="text-red-600 hover:underline">Logout</button>
        </div>
      </header>

      {/* Analytics */}
      <section className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-sm text-gray-500">Total Assigned</p>
          <h2 className="text-xl font-bold text-indigo-700">{tasks.length}</h2>
        </div>
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-sm text-gray-500">Tasks In Progress</p>
          <h2 className="text-xl font-bold text-yellow-600">{assignedTasks.length}</h2>
        </div>
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-sm text-gray-500">Tasks Completed</p>
          <h2 className="text-xl font-bold text-green-600">{completedTasks.length}</h2>
        </div>
      </section>

      {/* Assigned Tasks */}
      <section className="bg-white p-6 rounded-2xl shadow mb-8">
        <h2 className="text-xl font-semibold text-indigo-700 mb-4">My Assigned Tasks</h2>
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Task ID</th>
              <th className="p-2 text-left">Service Req ID</th>
              <th className="p-2 text-left">Service</th>
              <th className="p-2 text-left">Description</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Progress</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {assignedTasks.map((task) => (
              <tr key={task.id} className="border-t">
                <td className="p-2">{task.id}</td>
                <td className="p-2">{task.reqId}</td>
                <td className="p-2">{task.serviceType}</td>
                <td className="p-2">{task.description}</td>
                <td className="p-2 text-yellow-600 font-semibold">{task.status}</td>
                <td className="p-2 w-[160px]"><ProgressBar progress={`${task.progress}%`} /></td>
                <td className="p-2">
                  {task.progress < 100 && (
                    <button
                      onClick={() => handleComplete(task.id)}
                      className="bg-green-600 text-white text-xs px-3 py-1 rounded hover:bg-green-700"
                    >
                      Complete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Task History */}
      <section className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold text-indigo-700 mb-4">Updated Request History</h2>
        <table className="w-full text-sm">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-2 text-left">Task ID</th>
              <th className="p-2 text-left">Service</th>
              <th className="p-2 text-left">Description</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Progress</th>
            </tr>
          </thead>
          <tbody>
            {completedTasks.map((task, i) => (
              <tr key={i} className="border-t bg-blue-50">
                <td className="p-2">{task.id}</td>
                <td className="p-2">{task.serviceType}</td>
                <td className="p-2">{task.description}</td>
                <td className="p-2 text-green-700 font-semibold">{task.status}</td>
                <td className="p-2"><ProgressBar progress={`${task.progress}%`} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default EmployeeDashboard;
