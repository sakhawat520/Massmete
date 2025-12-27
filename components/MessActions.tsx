
import React, { useState } from 'react';
import { User, UserRole, Meal, Expense, Deposit } from '../types';

interface MessActionsProps {
  currentUser: User;
  users: User[];
  meals: Meal[];
  expenses: Expense[];
  deposits: Deposit[];
  userStats: any[];
  onAddMeal: (userId: string, count: number, date: string) => void;
  onUpdateMeal: (id: string, userId: string, count: number, date: string) => void;
  onDeleteMeal: (id: string) => void;
  onAddExpense: (userId: string, amount: number, description: string, date: string) => void;
  onUpdateExpense: (id: string, userId: string, amount: number, description: string, date: string) => void;
  onDeleteExpense: (id: string) => void;
  onAddDeposit: (userId: string, amount: number, date: string) => void;
  onUpdateDeposit: (id: string, userId: string, amount: number, date: string) => void;
  onDeleteDeposit: (id: string) => void;
  onAddUser: (name: string, email: string, role: UserRole, password?: string) => void;
  onDeleteUser: (userId: string) => void;
}

const MessActions: React.FC<MessActionsProps> = (props) => {
  const [activeTab, setActiveTab] = useState<'meals' | 'bazar' | 'deposits' | 'members'>('meals');
  const [editingId, setEditingId] = useState<string | null>(null);

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [targetUserId, setTargetUserId] = useState(props.currentUser.id);
  const [amount, setAmount] = useState('');
  const [count, setCount] = useState('1');
  const [desc, setDesc] = useState('');

  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPass, setNewPass] = useState('');
  const [newRole, setNewRole] = useState<UserRole>(UserRole.MEMBER);

  const isManager = props.currentUser.role === UserRole.MANAGER;

  const resetForm = () => {
    setEditingId(null);
    setAmount('');
    setDesc('');
    setCount('1');
    setTargetUserId(props.currentUser.id);
    setNewName('');
    setNewEmail('');
    setNewPass('');
  };

  const handleMealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      props.onUpdateMeal(editingId, targetUserId, parseFloat(count), date);
    } else {
      props.onAddMeal(targetUserId, parseFloat(count), date);
    }
    resetForm();
  };

  const handleBazarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      props.onUpdateExpense(editingId, targetUserId, parseFloat(amount), desc, date);
    } else {
      props.onAddExpense(targetUserId, parseFloat(amount), desc, date);
    }
    resetForm();
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      props.onUpdateDeposit(editingId, targetUserId, parseFloat(amount), date);
    } else {
      props.onAddDeposit(targetUserId, parseFloat(amount), date);
    }
    resetForm();
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName && newEmail) {
      props.onAddUser(newName, newEmail, newRole, newPass || '123');
      resetForm();
      alert("New Member Added!");
    }
  };

  const inputClasses = "w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white";
  const labelClasses = "text-xs font-bold text-slate-500 uppercase mb-1 block";
  const btnClasses = "px-6 py-2 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-all";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
        {['meals', 'bazar', 'deposits', 'members'].map((t) => (
          <button
            key={t}
            onClick={() => { setActiveTab(t as any); resetForm(); }}
            className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all ${activeTab === t ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
          >
            {t === 'members' ? 'Member Management' : t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit sticky top-24">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center">
            {activeTab === 'members' ? 'Add New Member' : (editingId ? 'Edit Entry' : `Add ${activeTab}`)}
          </h3>
          
          {activeTab === 'members' ? (
            <form onSubmit={handleAddMember} className="space-y-4">
               <div>
                <label className={labelClasses}>Full Name</label>
                <input type="text" value={newName} onChange={e => setNewName(e.target.value)} className={inputClasses} required />
              </div>
              <div>
                <label className={labelClasses}>Email</label>
                <input type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} className={inputClasses} required />
              </div>
              <div>
                <label className={labelClasses}>Password</label>
                <input type="text" value={newPass} onChange={e => setNewPass(e.target.value)} className={inputClasses} placeholder="Default: 123" />
              </div>
              <div>
                <label className={labelClasses}>Role</label>
                <select value={newRole} onChange={e => setNewRole(e.target.value as any)} className={inputClasses}>
                  <option value={UserRole.MEMBER}>Member</option>
                  <option value={UserRole.MANAGER}>Manager</option>
                </select>
              </div>
              <button type="submit" className={btnClasses + " w-full mt-2"}>Create Member</button>
            </form>
          ) : (
            <form onSubmit={activeTab === 'meals' ? handleMealSubmit : activeTab === 'bazar' ? handleBazarSubmit : handleDepositSubmit} className="space-y-4">
              <div>
                <label className={labelClasses}>Date</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} className={inputClasses} required />
              </div>
              <div>
                <label className={labelClasses}>Target Member</label>
                <select value={targetUserId} onChange={e => setTargetUserId(e.target.value)} className={inputClasses}>
                  {props.users.map(u => <option key={u.id} value={u.id}>{u.name} {u.id === props.currentUser.id ? '(You)' : ''}</option>)}
                </select>
              </div>
              {activeTab === 'meals' && (
                <div>
                  <label className={labelClasses}>Meal Count</label>
                  <input type="number" step="0.5" value={count} onChange={e => setCount(e.target.value)} className={inputClasses} required />
                </div>
              )}
              {activeTab === 'bazar' && (
                <>
                  <div>
                    <label className={labelClasses}>Description</label>
                    <input type="text" value={desc} onChange={e => setDesc(e.target.value)} className={inputClasses} placeholder="e.g. Chicken" required />
                  </div>
                  <div>
                    <label className={labelClasses}>Amount (৳)</label>
                    <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className={inputClasses} required />
                  </div>
                </>
              )}
              {activeTab === 'deposits' && (
                <div>
                  <label className={labelClasses}>Amount (৳)</label>
                  <input type="number" value={amount} onChange={e => setAmount(e.target.value)} className={inputClasses} required />
                </div>
              )}
              <div className="flex gap-2 pt-2">
                <button type="submit" className={btnClasses + " flex-1"}>{editingId ? 'Update' : 'Save Entry'}</button>
                {editingId && <button type="button" onClick={resetForm} className="px-4 py-2 text-slate-400 hover:text-slate-600 font-bold">Cancel</button>}
              </div>
            </form>
          )}
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest">
              {activeTab === 'members' ? 'Mess Member List' : 'Recent Records'}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-100">
                {activeTab === 'members' ? (
                  <tr>
                    <th className="px-6 py-4">Member Name</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Balance</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                ) : (
                  <tr>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Member / Detail</th>
                    <th className="px-6 py-4">{activeTab === 'meals' ? 'Count' : 'Amount'}</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                )}
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeTab === 'meals' && props.meals.slice(-20).reverse().map(m => {
                  const canEdit = isManager || m.user_id === props.currentUser.id;
                  const u = props.users.find(user => user.id === m.user_id);
                  return (
                    <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium">{m.date}</td>
                      <td className="px-6 py-4">
                         <div className="flex items-center space-x-2">
                            <img src={u?.avatar} className="w-6 h-6 rounded-full" />
                            <span className="text-slate-600">{u?.name}</span>
                         </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-indigo-600">{m.count}</td>
                      <td className="px-6 py-4 text-right space-x-1">
                        {canEdit && (
                          <>
                            <button onClick={() => { setEditingId(m.id); setDate(m.date); setTargetUserId(m.user_id); setCount(m.count.toString()); }} className="text-indigo-400 hover:text-indigo-600 p-2"><i className="fas fa-edit"></i></button>
                            <button onClick={() => props.onDeleteMeal(m.id)} className="text-rose-300 hover:text-rose-600 p-2"><i className="fas fa-trash"></i></button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {activeTab === 'bazar' && props.expenses.slice(-20).reverse().map(e => {
                  const canEdit = isManager || e.user_id === props.currentUser.id;
                  const u = props.users.find(user => user.id === e.user_id);
                  return (
                    <tr key={e.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium">{e.date}</td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800">{e.description}</p>
                        <p className="text-[10px] text-slate-400">By {u?.name}</p>
                      </td>
                      <td className="px-6 py-4 font-bold text-orange-600">৳{e.amount}</td>
                      <td className="px-6 py-4 text-right space-x-1">
                        {canEdit && (
                          <>
                            <button onClick={() => { setEditingId(e.id); setDate(e.date); setTargetUserId(e.user_id); setAmount(e.amount.toString()); setDesc(e.description); }} className="text-indigo-400 hover:text-indigo-600 p-2"><i className="fas fa-edit"></i></button>
                            <button onClick={() => props.onDeleteExpense(e.id)} className="text-rose-300 hover:text-rose-600 p-2"><i className="fas fa-trash"></i></button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {activeTab === 'deposits' && props.deposits.slice(-20).reverse().map(d => {
                  const canEdit = isManager || d.user_id === props.currentUser.id;
                  const u = props.users.find(user => user.id === d.user_id);
                  return (
                    <tr key={d.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium">{d.date}</td>
                      <td className="px-6 py-4">
                         <div className="flex items-center space-x-2">
                            <img src={u?.avatar} className="w-6 h-6 rounded-full" />
                            <span className="text-slate-600">{u?.name}</span>
                         </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-emerald-600">৳{d.amount}</td>
                      <td className="px-6 py-4 text-right space-x-1">
                        {canEdit && (
                          <>
                            <button onClick={() => { setEditingId(d.id); setDate(d.date); setTargetUserId(d.user_id); setAmount(d.amount.toString()); }} className="text-indigo-400 hover:text-indigo-600 p-2"><i className="fas fa-edit"></i></button>
                            <button onClick={() => props.onDeleteDeposit(d.id)} className="text-rose-300 hover:text-rose-600 p-2"><i className="fas fa-trash"></i></button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {activeTab === 'members' && props.users.map(u => {
                  const stat = props.userStats.find(s => s.userId === u.id);
                  const isDue = (stat?.balance || 0) < -0.01;
                  const isSelf = u.id === props.currentUser.id;
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img src={u.avatar} className="w-8 h-8 rounded-full border border-slate-100" />
                          <span className="font-bold text-slate-800">{u.name} {isSelf && <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded ml-1 text-slate-400">YOU</span>}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] bg-indigo-50 text-indigo-500 font-black px-2 py-1 rounded-lg uppercase tracking-wider">{u.role}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`font-black ${isDue ? 'text-rose-600' : 'text-emerald-600'}`}>৳{(stat?.balance || 0).toFixed(2)}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                         {!isSelf && (
                            <button 
                              onClick={() => props.onDeleteUser(u.id)} 
                              className="text-rose-400 hover:text-rose-600 p-2 transition-colors hover:bg-rose-50 rounded-lg"
                              title="Delete Member"
                            >
                              <i className="fas fa-trash-alt"></i>
                            </button>
                         )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessActions;
