
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface ManagerPanelProps {
  currentUser: User;
  users: User[];
  userStats: Array<{ userId: string; balance: number }>;
  onAddMeal: (userId: string, count: number, date: string) => void;
  onAddExpense: (amount: number, description: string, date: string) => void;
  onAddDeposit: (userId: string, amount: number, date: string) => void;
  onAddUser: (name: string, email: string, role: UserRole, password?: string) => void;
  onDeleteUser: (userId: string) => void;
}

const ManagerPanel: React.FC<ManagerPanelProps> = ({ 
  currentUser, 
  users, 
  userStats, 
  onAddMeal, 
  onAddExpense, 
  onAddDeposit,
  onAddUser,
  onDeleteUser
}) => {
  const [activeManagerTab, setActiveManagerTab] = useState<'entries' | 'members'>('entries');

  // Meal state
  const [mealCount, setMealCount] = useState<number>(1);
  const [selectedUserForMeal, setSelectedUserForMeal] = useState<string>(users[0]?.id || '');
  const [mealDate, setMealDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Expense state
  const [expenseAmount, setExpenseAmount] = useState<string>('');
  const [expenseDesc, setExpenseDesc] = useState<string>('');
  const [expenseDate, setExpenseDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Deposit state
  const [depositAmount, setDepositAmount] = useState<string>('');
  const [selectedUserForDeposit, setSelectedUserForDeposit] = useState<string>(users[0]?.id || '');

  // Add User state
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>(UserRole.MEMBER);
  
  if (currentUser.role !== UserRole.MANAGER) {
    return (
      <div className="bg-rose-50 border border-rose-200 p-8 rounded-2xl text-center">
        <i className="fas fa-lock text-4xl text-rose-400 mb-4"></i>
        <h2 className="text-xl font-bold text-rose-800">Access Restricted</h2>
        <p className="text-rose-600 mt-2">Only mess managers can access these management tools.</p>
      </div>
    );
  }

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (newUserName && newUserEmail && newUserPassword) {
      onAddUser(newUserName, newUserEmail, newUserRole, newUserPassword);
      setNewUserName('');
      setNewUserEmail('');
      setNewUserPassword('');
      alert('New user added successfully!');
    }
  };

  const inputClasses = "w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all";
  const labelClasses = "block text-sm font-semibold text-slate-700 mb-1";

  return (
    <div className="space-y-6">
      <div className="flex space-x-2 bg-slate-200/50 p-1 rounded-xl w-fit">
        <button 
          onClick={() => setActiveManagerTab('entries')}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeManagerTab === 'entries' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Daily Entries
        </button>
        <button 
          onClick={() => setActiveManagerTab('members')}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeManagerTab === 'members' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Member Management
        </button>
      </div>

      {activeManagerTab === 'entries' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
              <i className="fas fa-plus mr-2 text-blue-500"></i> Daily Meals
            </h3>
            <form onSubmit={(e) => { e.preventDefault(); onAddMeal(selectedUserForMeal, mealCount, mealDate); alert('Meal added!'); }} className="space-y-4">
              <div>
                <label className={labelClasses}>Select Member</label>
                <select className={inputClasses} value={selectedUserForMeal} onChange={(e) => setSelectedUserForMeal(e.target.value)}>
                  {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClasses}>Meal Count</label>
                <input type="number" step="0.5" className={inputClasses} value={mealCount} onChange={(e) => setMealCount(parseFloat(e.target.value))} />
              </div>
              <div>
                <label className={labelClasses}>Date</label>
                <input type="date" className={inputClasses} value={mealDate} onChange={(e) => setMealDate(e.target.value)} />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-colors">Add Meal Entry</button>
            </form>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
              <i className="fas fa-shopping-cart mr-2 text-orange-500"></i> Daily Bazar
            </h3>
            <form onSubmit={(e) => { e.preventDefault(); onAddExpense(parseFloat(expenseAmount), expenseDesc, expenseDate); setExpenseAmount(''); setExpenseDesc(''); alert('Expense saved!'); }} className="space-y-4">
              <div>
                <label className={labelClasses}>Bazar Description</label>
                <input type="text" placeholder="e.g. Fish, Eggs" className={inputClasses} value={expenseDesc} onChange={(e) => setExpenseDesc(e.target.value)} />
              </div>
              <div>
                <label className={labelClasses}>Amount (৳)</label>
                <input type="number" className={inputClasses} value={expenseAmount} onChange={(e) => setExpenseAmount(e.target.value)} />
              </div>
              <div>
                <label className={labelClasses}>Date</label>
                <input type="date" className={inputClasses} value={expenseDate} onChange={(e) => setExpenseDate(e.target.value)} />
              </div>
              <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-xl transition-colors">Record Expense</button>
            </form>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
              <i className="fas fa-wallet mr-2 text-emerald-500"></i> Deposits
            </h3>
            <form onSubmit={(e) => { e.preventDefault(); onAddDeposit(selectedUserForDeposit, parseFloat(depositAmount), new Date().toISOString().split('T')[0]); setDepositAmount(''); alert('Deposit recorded!'); }} className="space-y-4">
              <div>
                <label className={labelClasses}>Member</label>
                <select className={inputClasses} value={selectedUserForDeposit} onChange={(e) => setSelectedUserForDeposit(e.target.value)}>
                  {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClasses}>Amount (৳)</label>
                <input type="number" className={inputClasses} value={depositAmount} onChange={(e) => setDepositAmount(e.target.value)} />
              </div>
              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl transition-colors">Confirm Deposit</button>
            </form>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
             <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
              <i className="fas fa-user-plus mr-2 text-indigo-500"></i> Add Member
            </h3>
            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className={labelClasses}>Full Name</label>
                <input type="text" className={inputClasses} value={newUserName} onChange={(e) => setNewUserName(e.target.value)} required />
              </div>
              <div>
                <label className={labelClasses}>Email Address</label>
                <input type="email" className={inputClasses} value={newUserEmail} onChange={(e) => setNewUserEmail(e.target.value)} required />
              </div>
              <div>
                <label className={labelClasses}>Password</label>
                <input type="text" className={inputClasses} placeholder="Set secret password" value={newUserPassword} onChange={(e) => setNewUserPassword(e.target.value)} required />
              </div>
              <div>
                <label className={labelClasses}>Role</label>
                <select className={inputClasses} value={newUserRole} onChange={(e) => setNewUserRole(e.target.value as UserRole)}>
                  <option value={UserRole.MEMBER}>Member</option>
                  <option value={UserRole.MANAGER}>Manager</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl transition-colors">Create Member</button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50">
              <h3 className="font-bold text-slate-800">Current Members</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="px-6 py-3">Member</th>
                    <th className="px-6 py-3">Balance</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map(u => {
                    const stat = userStats.find(s => s.userId === u.id);
                    const isDue = (stat?.balance || 0) < -0.01;
                    const isCurrentUser = currentUser.id === u.id;
                    return (
                      <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <img src={u.avatar} className="w-8 h-8 rounded-full" alt="" />
                            <div>
                              <p className="font-bold text-slate-800">{u.name}</p>
                              <p className="text-xs text-slate-400">{u.role}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className={`font-bold ${isDue ? 'text-rose-600' : 'text-emerald-600'}`}>৳{(stat?.balance || 0).toFixed(2)}</span>
                            <span className={`text-[10px] font-medium ${isDue ? 'text-rose-400' : 'text-emerald-400'}`}>{isDue ? 'Due' : 'Paid'}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => onDeleteUser(u.id)}
                            disabled={isCurrentUser}
                            className={`p-2 rounded-lg transition-colors ${isCurrentUser ? 'text-slate-200 cursor-not-allowed' : isDue ? 'text-slate-300' : 'text-slate-400 hover:text-rose-600 hover:bg-rose-50'}`}
                            title={isCurrentUser ? "Can't delete self" : isDue ? "Dues must be cleared first" : "Delete Member"}
                          >
                            <i className={`fas ${isDue ? 'fa-lock' : 'fa-trash-alt'}`}></i>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerPanel;
