import React from "react";
import Modal from "./Modal";

const ProfileModal = ({ onClose, currentUserDemoName, userRole, currentUserId }) => {
  return (
    <Modal title="User Profile" onClose={onClose}>
      <div className="text-gray-700 space-y-2">
        <p><strong>Username:</strong> {currentUserDemoName}</p>
        <p><strong>Role:</strong> {userRole}</p>
        <p><strong>Firebase UID:</strong> {currentUserId || 'N/A'}</p>
        <p className="text-sm text-gray-500 pt-4">
          This is a demo profile. In a real application, you'd allow editing here.
        </p>
      </div>
    </Modal>
  );
};

export default ProfileModal;
