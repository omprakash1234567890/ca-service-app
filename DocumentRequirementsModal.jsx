import React from "react";
import Modal from "./Modal";

const DocumentRequirementsModal = ({ onClose, serviceType, documents }) => {
  return (
    <Modal title={`Required Documents for ${serviceType}`} onClose={onClose}>
      <div className="text-gray-700 space-y-4">
        <p className="text-sm">Please make sure you have the following documents ready:</p>
        <ul className="list-disc list-inside space-y-1">
          {documents.length ? (
            documents.map((doc, i) => (
              <li key={i} className="font-medium">{doc}</li>
            ))
          ) : (
            <li>No documents required for this service.</li>
          )}
        </ul>
        <div className="pt-4">
          <button
            onClick={onClose}
            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DocumentRequirementsModal;
