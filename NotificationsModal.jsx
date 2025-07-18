import React from "react";
import Modal from "./Modal";

const NotificationsModal = ({ onClose }) => {
  const notifications = [
    { id: 1, message: 'Your Income Tax Filing request has been approved!', date: '2025-07-14 10:30 AM' },
    { id: 2, message: 'New task assigned: Review Q2 financial statements.', date: '2025-07-13 03:00 PM' },
    { id: 3, message: 'Welcome to CA Service Management App!', date: '2025-07-12 09:00 AM' },
  ];

  return (
    <Modal title="Notifications" onClose={onClose}>
      {notifications.length === 0 ? (
        <p className="text-gray-600 text-sm">No new notifications.</p>
      ) : (
        <ul className="space-y-3">
          {notifications.map(notif => (
            <li key={notif.id} className="bg-gray-50 p-3 rounded-md border border-gray-200">
              <p className="font-medium text-gray-800">{notif.message}</p>
              <p className="text-xs text-gray-500">{notif.date}</p>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
};

export default NotificationsModal;
