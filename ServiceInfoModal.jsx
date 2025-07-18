// components/ServiceInfoModal.jsx
import React from "react";

const ServiceInfoModal = ({ onClose, service, serviceRequest }) => {
  const title = service?.name || serviceRequest?.serviceName;
  const description = service?.description || serviceRequest?.description;
  const docs = service?.requiredDocuments || serviceRequest?.uploadedDocs;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30 p-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold text-indigo-700 mb-4">{title}</h2>
        <p className="text-sm text-gray-700 mb-3">{description}</p>

        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">
            {service ? "Required Documents" : "Uploaded Documents"}:
          </h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
            {docs?.length > 0 ? (
              docs.map((doc, index) => (
                <li key={index} className="truncate">{doc}</li>
              ))
            ) : (
              <li>No documents found.</li>
            )}
          </ul>
        </div>

        <button
          onClick={onClose}
          className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 w-full"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ServiceInfoModal;
