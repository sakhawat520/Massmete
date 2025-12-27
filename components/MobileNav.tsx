
import React from 'react';
import { AppTab } from '../types';

interface MobileNavProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-2 flex justify-between items-center z-50">
      <button 
        onClick={() => setActiveTab('dashboard')}
        className={`flex flex-col items-center flex-1 p-2 ${activeTab === 'dashboard' ? 'text-indigo-600' : 'text-slate-400'}`}
      >
        <i className="fas fa-columns text-lg"></i>
        <span className="text-[10px] mt-1 font-bold">Home</span>
      </button>
      <button 
        onClick={() => setActiveTab('overview')}
        className={`flex flex-col items-center flex-1 p-2 ${activeTab === 'overview' ? 'text-indigo-600' : 'text-slate-400'}`}
      >
        <i className="fas fa-table text-lg"></i>
        <span className="text-[10px] mt-1 font-bold">Overview</span>
      </button>
      <button 
        onClick={() => setActiveTab('actions')}
        className={`flex flex-col items-center flex-1 p-2 ${activeTab === 'actions' ? 'text-indigo-600' : 'text-slate-400'}`}
      >
        <i className="fas fa-plus-circle text-lg"></i>
        <span className="text-[10px] mt-1 font-bold">Action</span>
      </button>
      <button 
        onClick={() => setActiveTab('chat')}
        className={`flex flex-col items-center flex-1 p-2 ${activeTab === 'chat' ? 'text-indigo-600' : 'text-slate-400'}`}
      >
        <i className="fas fa-comments text-lg"></i>
        <span className="text-[10px] mt-1 font-bold">Chat</span>
      </button>
    </nav>
  );
};

export default MobileNav;
