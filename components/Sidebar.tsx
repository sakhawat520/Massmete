
import React from 'react';
import { User, AppTab } from '../types';

interface SidebarProps {
  currentUser: User;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-columns' },
    { id: 'overview', label: 'Overview', icon: 'fas fa-table' },
    { id: 'actions', label: 'Mess Actions', icon: 'fas fa-hand-holding-usd' },
    { id: 'chat', label: 'Chat', icon: 'fas fa-comments' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white h-screen sticky top-0">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
           <i className="fas fa-utensils text-sm"></i>
        </div>
        <span className="text-xl font-bold tracking-tight">MessMate</span>
      </div>

      <nav className="flex-1 px-4 mt-6 space-y-2">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as AppTab)}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <i className={`${item.icon} w-6 group-hover:scale-110 transition-transform`}></i>
            <span className="ml-3 font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-slate-800">
        <button 
          onClick={onLogout}
          className="w-full flex items-center px-4 py-3 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-xl transition-all"
        >
          <i className="fas fa-sign-out-alt w-6"></i>
          <span className="ml-3 font-medium">Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
