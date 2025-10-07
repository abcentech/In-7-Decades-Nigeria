
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-slate-800 text-white text-center py-6">
      <p>&copy; {currentYear}. A vision for a renewed Nigeria. Arise and Build.</p>
    </footer>
  );
};

export default Footer;
