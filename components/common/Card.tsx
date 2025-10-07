
import React from 'react';

interface CardProps {
  title?: string;
  color?: 'blue' | 'green' | 'yellow';
  children: React.ReactNode;
  className?: string;
  titleClassName?: string;
}

export const Card: React.FC<CardProps> = ({ title, color, children, className = '', titleClassName = '' }) => {
  const colorClasses = {
    blue: 'text-blue-800',
    green: 'text-green-800',
    yellow: 'text-yellow-800',
  };
  
  const titleColor = color ? colorClasses[color] : 'text-slate-800';

  return (
    <div className={`bg-white p-8 rounded-lg shadow-lg transform hover:-translate-y-1 transition-transform duration-300 ${className}`}>
      {title && <h3 className={`text-2xl font-bold mb-4 ${titleColor} ${titleClassName}`}>{title}</h3>}
      <div className="text-slate-600">{children}</div>
    </div>
  );
};
