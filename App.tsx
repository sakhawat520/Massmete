
import React, { useState, useEffect, useMemo } from 'react';
import { User, AppData, UserRole, AppTab } from './types.ts';
import { getStoredData, saveStoredData } from './storage.ts';
import Login from './components/Login.tsx';
import Dashboard from './components/Dashboard.tsx';
import MessActions from './components/MessActions.tsx';
import ChatSystem from './components/ChatSystem.tsx';
import Sidebar from './components/Sidebar.tsx';
import MobileNav from './components/MobileNav.tsx';
import Overview from './components/Overview.tsx';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [data, setData] = useState<AppData>(getStoredData());
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');

  useEffect(() => {
    saveStoredData(data);
  }, [data]);

  const calculations = useMemo(() => {
    const totalExpense = data.expenses.reduce((sum, e) => sum + e.amount, 0);
    const totalMeals = data.meals.reduce((sum, m) => sum + m.count, 0);
    const mealRate = totalMeals > 0 ? totalExpense / totalMeals : 0;
    const totalDeposit = data.deposits.reduce((sum, d) => sum + d.amount, 0);

    const userStats = data.users.map(u => {
      const userMeals = data.meals.filter(m => m.user_id === u.id).reduce((sum, m) => sum + m.count, 0);
      const userDeposits = data.deposits.filter(d => d.user_id === u.id).reduce((sum, d) => sum + d.amount, 0);
      const userCost = userMeals * mealRate;
      const balance = userDeposits - userCost;

      return {
        userId: u.id,
        meals: userMeals,
        deposits: userDeposits,
        cost: userCost,
        balance: balance
      };
    });

    const dailyMap: Record<string, number> = {};
    data.meals.forEach(m => {
      dailyMap[m.date] = (dailyMap[m.date] || 0) + m.count;
    });
    const dailyMealSummary = Object.entries(dailyMap)
      .map(([date, total]) => ({ date, total }))
      .sort((a, b) => b.date.localeCompare(a.date));

    return { totalExpense, totalMeals, mealRate, totalDeposit, userStats, dailyMealSummary };
  }, [data]);

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  const addMeal = (userId: string, count: number, date: string) => {
    const newMeal = { id: Math.random().toString(36).substr(2, 9), user_id: userId, count, date };
    setData(prev => ({ ...prev, meals: [...prev.meals, newMeal] }));
  };

  const updateMeal = (id: string, userId: string, count: number, date: string) => {
    setData(prev => ({
      ...prev,
      meals: prev.meals.map(m => m.id === id ? { ...m, user_id: userId, count, date } : m)
    }));
  };

  const deleteMeal = (id: string) => {
    setData(prev => ({ ...prev, meals: prev.meals.filter(m => m.id !== id) }));
  };

  const addExpense = (userId: string, amount: number, description: string, date: string) => {
    const newExp = { id: Math.random().toString(36).substr(2, 9), user_id: userId, amount, description, date };
    setData(prev => ({ ...prev, expenses: [...prev.expenses, newExp] }));
  };

  const updateExpense = (id: string, userId: string, amount: number, description: string, date: string) => {
    setData(prev => ({
      ...prev,
      expenses: prev.expenses.map(e => e.id === id ? { ...e, user_id: userId, amount, description, date } : e)
    }));
  };

  const deleteExpense = (id: string) => {
    setData(prev => ({ ...prev, expenses: prev.expenses.filter(e => e.id !== id) }));
  };

  const addDeposit = (userId: string, amount: number, date: string) => {
    const newDep = { id: Math.random().toString(36).substr(2, 9), user_id: userId, amount, date };
    setData(prev => ({ ...prev, deposits: [...prev.deposits, newDep] }));
  };

  const updateDeposit = (id: string, userId: string, amount: number, date: string) => {
    setData(prev => ({
      ...prev,
      deposits: prev.deposits.map(d => d.id === id ? { ...d, user_id: userId, amount, date } : d)
    }));
  };

  const deleteDeposit = (id: string) => {
    setData(prev => ({ ...prev, deposits: prev.deposits.filter(d => d.id !== id) }));
  };

  const addUser = (name: string, email: string, role: UserRole, password?: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name, email, password: password || '123', role,
      avatar: `https://picsum.photos/seed/${Math.random()}/100/100`
    };
    setData(prev => ({ ...prev, users: [...prev.users, newUser] }));
  };

  const deleteUser = (userId: string) => {
    if (!userId) return;
    
    if (currentUser?.id === userId) {
      alert("নিজে নিজেকে ডিলিট করতে পারবেন না!");
      return;
    }

    const confirmed = window.confirm("আপনি কি নিশ্চিতভাবে এই মেম্বারকে মুছে ফেলতে চান? মেম্বারের সাথে সম্পর্কিত সকল মিল, খরচ এবং জমার রেকর্ড চিরতরে মুছে যাবে।");
    
    if (confirmed) {
      setData(prev => {
        const updatedUsers = prev.users.filter(u => u.id !== userId);
        const updatedMeals = prev.meals.filter(m => m.user_id !== userId);
        const updatedExpenses = prev.expenses.filter(e => e.user_id !== userId);
        const updatedDeposits = prev.deposits.filter(d => d.user_id !== userId);
        
        return {
          ...prev,
          users: updatedUsers,
          meals: updatedMeals,
          expenses: updatedExpenses,
          deposits: updatedDeposits
        };
      });
      alert("মেম্বার সফলভাবে মুছে ফেলা হয়েছে।");
    }
  };

  const sendMessage = (text: string) => {
    if (!currentUser) return;
    const msg = { id: Date.now().toString(), sender_id: currentUser.id, sender_name: currentUser.name, message: text, created_at: new Date().toISOString() };
    setData(prev => ({ ...prev, messages: [msg, ...prev.messages].slice(0, 50) }));
  };

  if (!currentUser) return <Login users={data.users} onLogin={setCurrentUser} />;

  const userStats = calculations.userStats.find(s => s.userId === currentUser.id);
  const personalMeals = data.meals
    .filter(m => m.user_id === currentUser.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
      <Sidebar currentUser={currentUser} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      <main className="flex-1 pb-20 md:pb-0 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800 capitalize">
            {activeTab === 'actions' ? 'Mess Actions' : activeTab}
          </h1>
          <div className="flex items-center space-x-3">
             <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-900">{currentUser.name}</p>
                <p className="text-xs text-slate-500 capitalize">{currentUser.role}</p>
             </div>
             <img src={currentUser.avatar} className="w-10 h-10 rounded-full border-2 border-indigo-100" />
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-full overflow-x-hidden">
          {activeTab === 'dashboard' && (
            <Dashboard 
              stats={calculations} 
              userStats={userStats || { meals: 0, deposits: 0, cost: 0, balance: 0 }} 
              recentMessages={data.messages.slice(0, 3)}
              expenses={data.expenses.slice(-5).reverse()}
              dailyMealSummary={calculations.dailyMealSummary.slice(0, 7)}
              personalMeals={personalMeals.slice(0, 10)}
            />
          )}

          {activeTab === 'overview' && (
            <Overview 
              users={data.users}
              meals={data.meals}
              expenses={data.expenses}
              deposits={data.deposits}
              stats={calculations}
            />
          )}

          {activeTab === 'actions' && (
            <MessActions 
              currentUser={currentUser}
              users={data.users}
              meals={data.meals}
              expenses={data.expenses}
              deposits={data.deposits}
              userStats={calculations.userStats}
              onAddMeal={addMeal} onUpdateMeal={updateMeal} onDeleteMeal={deleteMeal}
              onAddExpense={addExpense} onUpdateExpense={updateExpense} onDeleteExpense={deleteExpense}
              onAddDeposit={addDeposit} onUpdateDeposit={updateDeposit} onDeleteDeposit={deleteDeposit}
              onAddUser={addUser} onDeleteUser={deleteUser}
            />
          )}

          {activeTab === 'chat' && (
            <ChatSystem messages={data.messages} onSendMessage={sendMessage} currentUser={currentUser} />
          )}
        </div>
      </main>
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
