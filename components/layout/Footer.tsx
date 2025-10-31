
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} Legal Literacy Portal. All rights reserved.</p>
        <p className="text-sm mt-1">
          Disclaimer: This service uses AI and is for informational purposes only. It is not a substitute for professional legal advice.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
