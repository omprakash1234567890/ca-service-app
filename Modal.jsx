import React from "react";

const Modal = ({ children, title, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md mx-4 p-6 rounded-xl shadow-2xl relative animate-fadeIn">
        <h3 className="text-2xl font-semibold text-indigo-700 mb-4">{title}</h3>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black text-2xl font-bold"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
