
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-8">
      <div className="w-16 h-16 border-4 border-blue-400 border-dashed rounded-full animate-spin"></div>
      <p className="text-lg font-semibold text-blue-300">Contacting Deep Space Network...</p>
    </div>
  );
};

export default LoadingSpinner;
