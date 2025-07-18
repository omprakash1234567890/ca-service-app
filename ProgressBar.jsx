import React from 'react';

const ProgressBar = ({ progress = 0 }) => {
  let progressValue = 0;

  if (typeof progress === 'string') {
    const match = progress.match(/\d+/); // Extract number from string like "25% Compl"
    progressValue = match ? parseInt(match[0]) : 0;
  } else if (typeof progress === 'number') {
    progressValue = progress;
  }

  // Clamp between 0 and 100
  progressValue = Math.max(0, Math.min(100, progressValue));

  return (
    <div className="w-full bg-gray-200 rounded-full h-4 relative">
      <div
        className="bg-blue-500 h-4 rounded-full transition-all duration-300"
        style={{ width: `${progressValue}%` }}
      />
      <div className="absolute inset-0 flex justify-center items-center text-xs font-medium text-gray-800">
        {progressValue}% Complete
      </div>
    </div>
  );
};

export default ProgressBar;