
import React from 'react';
import { BIO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-gray-900 text-gray-500 border-t border-gray-800">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            AS.
          </span>
          <p className="text-xs mt-2">&copy; {new Date().getFullYear()} {BIO.name}. All rights reserved.</p>
        </div>
        <div className="flex space-x-8 text-sm font-medium">
          <a href="#" className="hover:text-white transition-colors">Back to Top</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#consultant" className="hover:text-white transition-colors">AI Help</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
