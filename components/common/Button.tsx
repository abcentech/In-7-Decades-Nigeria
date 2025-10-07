import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, className = '', fullWidth = false, ...props }) => {
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`px-6 py-3 bg-green-700 text-white font-semibold rounded-lg shadow-md hover:bg-green-800 transition duration-150 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};