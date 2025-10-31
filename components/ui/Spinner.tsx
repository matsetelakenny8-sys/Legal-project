
import React from 'react';

interface SpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    text?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md', text }) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-20 w-20',
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
        <div className={`animate-spin rounded-full border-t-4 border-b-4 border-blue-600 ${sizeClasses[size]}`}></div>
        {text && <p className="mt-4 text-gray-600">{text}</p>}
    </div>
  );
};

export default Spinner;
