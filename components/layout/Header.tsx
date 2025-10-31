
import React from 'react';
import Button from '../ui/Button';
import { User } from '../../types';

interface HeaderProps {
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
  onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogin, onLogout, onLogoClick }) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div 
          className="flex items-center space-x-2 cursor-pointer"
          onClick={onLogoClick}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v11.494m-9-5.747h18M5.47 5.47a9 9 0 0113.06 0m-13.06 13.06a9 9 0 0113.06 0M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h1 className="text-xl font-bold text-gray-800">Legal Literacy Portal</h1>
        </div>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <span className="text-gray-600 hidden sm:block">Welcome, {user.name}</span>
              <Button onClick={onLogout} variant="outline">
                Logout
              </Button>
            </>
          ) : (
            <Button onClick={onLogin}>
              Login / Sign Up
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
