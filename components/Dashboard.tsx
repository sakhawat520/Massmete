import React from 'react';
import { Expense, Message, Meal } from '../types';
import AIInsights from './AIInsights.tsx';

interface DashboardProps {
  stats: {
    totalExpense: number;
    totalMeals: number;
    mealRate: number;
  };
  userStats: {
    meals: number;
    deposits: number;
    cost: number;
    balance: number;
  };
  recentMessages: Message[];
  expenses: Expense[];
  dailyMealSummary: Array<{ date: string; total: number }>;
  personalMeals: Meal[];
}

const Dashboard: React.FC<DashboardProps> = ({ stats, userStats, recentMessages, expenses, dailyMealSummary, personalMeals }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* AI Insights Section */}
      <AIInsights 
        totalExpense={stats.totalExpense} 
        mealRate={stats.mealRate} 
        totalMeals={stats.totalMeals} 
      />

      {/* Wallet Cards */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className={`p-6 rounded-2xl shadow-sm border ${userStats.balance >= 0 ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'}`}>
            <p className={`${userStats.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'} text-xs font-bold uppercase tracking-wider`}>Available Balance</p>
            <p className={`text-3xl font-black mt-1 ${userStats.balance >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
              ৳{userStats.balance.toFixed(2)}
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-xs font-bold uppercase">Your Deposits</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">৳{userStats.deposits.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-xs font-bold uppercase">Your Meals</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{userStats.meals}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-slate-500 text-xs font-bold uppercase">Meal Rate</p>
            <p className="text-2xl font-bold text-indigo-600 mt-1">৳{stats.mealRate.toFixed(2)}</p>
          </div>
        </div>
      </section>

      {/* Meal Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* PERSONAL MEAL HISTORY */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <i className="fas fa-user-clock mr-2 text-indigo-500"></i> Your Personal Meal History
          </h2>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3 text-right">Meals</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {personalMeals.length === 0 ? (
                  <tr><td colSpan={2} className="px-6 py-8 text-center text-slate-400 italic">No personal records found</td></tr>
                ) : (
                  personalMeals.map(m => (
                    <tr key={m.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-slate-700 font-medium">{m.date}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-bold">{m.count}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* MESS TOTAL MEAL LOG */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <i className="fas fa-users mr-2 text-blue-500"></i> Mess Total Daily Summary
          </h2>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3 text-right">Total Mess Meals</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {dailyMealSummary.length === 0 ? (
                    <tr><td colSpan={2} className="px-6 py-8 text-center text-slate-400">No records</td></tr>
                ) : (
                    dailyMealSummary.map(summary => (
                    <tr key={summary.date} className="hover:bg-slate-50">
                        <td className="px-6 py-4 text-slate-700 font-medium">{summary.date}</td>
                        <td className="px-6 py-4 text-right">
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-bold">{summary.total}</span>
                        </td>
                    </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <i className="fas fa-shopping-basket mr-2 text-orange-400"></i> Recent Mess Expenses
          </h2>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 divide-y divide-slate-100">
            {expenses.length === 0 ? (
                <div className="p-8 text-center text-slate-400">No records</div>
            ) : (
                expenses.map(exp => (
                <div key={exp.id} className="p-4 flex items-center justify-between">
                    <div>
                    <p className="text-sm font-semibold text-slate-800">{exp.description}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">{exp.date}</p>
                    </div>
                    <p className="text-sm font-bold text-slate-900">৳{exp.amount}</p>
                </div>
                ))
            )}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">Latest Announcements</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 space-y-3">
             {recentMessages.map(msg => (
               <div key={msg.id} className="text-sm">
                 <span className="font-bold text-indigo-600">{msg.sender_name}: </span>
                 <span className="text-slate-600">{msg.message}</span>
               </div>
             ))}
             {recentMessages.length === 0 && <p className="text-center text-slate-400 italic py-4">No messages</p>}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;