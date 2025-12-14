import React from 'react';
import { LayoutDashboard, Send, Tags, BarChart3, Settings as SettingsIcon, LogOut } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, onSignOut }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Send },
    { id: 'categories', label: 'Categories', icon: Tags },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <aside className="w-64 bg-white h-screen border-r border-gray-200 flex flex-col fixed left-0 top-0 z-50">
      {/* Header */}
      <div className="p-8 pb-4">
        <h1 className="text-2xl font-bold text-emerald-500 tracking-tight">Finance</h1>
        <p className="text-sm text-gray-500 mt-1 font-medium">Personal Tracker</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-6 space-y-3 mt-6">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center w-full px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
                isActive
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className={`w-5 h-5 mr-3 ${isActive ? 'text-white' : 'text-gray-400'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Sign Out Button */}
      <div className="p-6">
        <button 
          onClick={onSignOut}
          className="flex items-center justify-center w-full px-4 py-3 text-sm font-bold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;