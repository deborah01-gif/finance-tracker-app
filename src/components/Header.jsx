import React, { useState } from 'react';
import { User, LogOut, ChevronDown } from 'lucide-react';

const Header = ({ title, user, onSignOut }) => {
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-40">
      <h2 className="text-xl font-bold text-gray-800">{title}</h2>
      
      {/* User Profile Section with Dropdown */}
      <div className="relative">
        <button 
          onClick={() => setDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors focus:outline-none"
        >
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900">{user?.name || 'Guest User'}</p>
            <p className="text-xs text-gray-500">{user?.email || 'email@example.com'}</p>
          </div>
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 border-2 border-white shadow-sm">
            <User className="w-5 h-5" />
          </div>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2">
             <div className="p-4 border-b border-gray-50 sm:hidden">
                <p className="text-sm font-bold text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
             </div>
             <button 
                onClick={onSignOut}
                className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
             >
                <LogOut className="w-4 h-4" />
                Sign Out
             </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;