// --- MessageBox Component ---
const MessageBox = ({ message, type, onClose }) => {
  if (!message) return null;

  const bgColor = type === 'error' ? 'bg-red-100' : 'bg-blue-100';
  const textColor = type === 'error' ? 'text-red-800' : 'text-blue-800';

  return (
    <div className={`fixed top-5 left-1/2 transform -translate-x-1/2 px-6 py-4 rounded-xl shadow-lg z-50 flex items-center justify-between gap-4 ${bgColor} ${textColor}`}>
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="text-lg font-bold hover:text-red-600">&times;</button>
    </div>
  );
};