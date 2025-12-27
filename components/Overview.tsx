
import React, { useMemo, useState } from 'react';
import { User, Meal, Expense, Deposit, AppData } from '../types';

interface OverviewProps {
  users: User[];
  meals: Meal[];
  expenses: Expense[];
  deposits: Deposit[];
  stats: any;
}

const Overview: React.FC<OverviewProps> = ({ users, meals, expenses, deposits }) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  // Extract all available months from data to build the "Previous Months" list
  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    meals.forEach(m => months.add(m.date.slice(0, 7)));
    expenses.forEach(e => months.add(e.date.slice(0, 7)));
    deposits.forEach(d => months.add(d.date.slice(0, 7)));
    
    // Ensure current month is always there
    months.add(new Date().toISOString().slice(0, 7));
    
    return Array.from(months).sort().reverse();
  }, [meals, expenses, deposits]);

  // Recalculate stats specifically for the selected month
  const monthlyData = useMemo(() => {
    const filteredMeals = meals.filter(m => m.date.startsWith(selectedMonth));
    const filteredExpenses = expenses.filter(e => e.date.startsWith(selectedMonth));
    const filteredDeposits = deposits.filter(d => d.date.startsWith(selectedMonth));

    const totalExpense = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
    const totalMeals = filteredMeals.reduce((sum, m) => sum + m.count, 0);
    const mealRate = totalMeals > 0 ? totalExpense / totalMeals : 0;
    const totalDeposit = filteredDeposits.reduce((sum, d) => sum + d.amount, 0);

    const mealGrid: Record<string, Record<number, number>> = {};
    users.forEach(u => {
      mealGrid[u.id] = {};
      days.forEach(d => mealGrid[u.id][d] = 0);
    });

    filteredMeals.forEach(m => {
      const day = parseInt(m.date.split('-')[2]);
      if (mealGrid[m.user_id]) {
        mealGrid[m.user_id][day] += m.count;
      }
    });

    const userStats = users.map(u => {
      const uMeals = filteredMeals.filter(m => m.user_id === u.id).reduce((sum, m) => sum + m.count, 0);
      const uDeposits = filteredDeposits.filter(d => d.user_id === u.id).reduce((sum, d) => sum + d.amount, 0);
      const uCost = uMeals * mealRate;
      const balance = uDeposits - uCost;
      return { userId: u.id, meals: uMeals, deposits: uDeposits, cost: uCost, balance };
    });

    return { totalExpense, totalMeals, mealRate, totalDeposit, mealGrid, userStats, filteredExpenses };
  }, [selectedMonth, users, meals, expenses, deposits, days]);

  // Daily totals for footer
  const dailyTotals = useMemo(() => {
    const totals: Record<number, number> = {};
    days.forEach(d => {
      let sum = 0;
      users.forEach(u => sum += (monthlyData.mealGrid[u.id]?.[d] || 0));
      totals[d] = sum;
    });
    return totals;
  }, [days, users, monthlyData.mealGrid]);

  // Daily bazar costs
  const dailyBazar = useMemo(() => {
    const costs: Record<number, number> = {};
    days.forEach(d => costs[d] = 0);
    monthlyData.filteredExpenses.forEach(e => {
      const day = parseInt(e.date.split('-')[2]);
      costs[day] += e.amount;
    });
    return costs;
  }, [monthlyData.filteredExpenses, days]);

  const formatMonthName = (monthStr: string) => {
    const date = new Date(monthStr + "-01");
    return date.toLocaleString('default', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500 pb-10">
      {/* Month Selection Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
            <i className="fas fa-calendar-alt"></i>
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Previous Months</h3>
            <p className="text-xs text-slate-500 font-medium">Select a month to view history</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
           <select 
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer hover:bg-white transition-all"
           >
             {availableMonths.map(m => (
               <option key={m} value={m}>{formatMonthName(m)}</option>
             ))}
           </select>
           <button 
            onClick={() => window.print()} 
            className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
            title="Print Report"
           >
             <i className="fas fa-print"></i>
           </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-6 bg-slate-900 text-white flex justify-between items-center print:bg-white print:text-black">
          <div>
            <h2 className="text-2xl font-black tracking-tight">Mess Master Sheet</h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Full Month Detailed Report</p>
          </div>
          <div className="text-right">
             <span className="bg-indigo-600 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                {formatMonthName(selectedMonth)}
             </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1200px]">
            <thead>
              <tr className="bg-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-200">
                <th className="px-4 py-4 sticky left-0 bg-slate-100 z-10 border-r border-slate-200">S.N</th>
                <th className="px-4 py-4 sticky left-12 bg-slate-100 z-10 border-r border-slate-200 min-w-[150px]">Border Name</th>
                <th className="px-4 py-4 text-center bg-emerald-50 text-emerald-600 border-r border-slate-200">Deposit</th>
                {days.map(d => (
                  <th key={d} className="px-1 py-4 text-center border-r border-slate-200 w-8">{d}</th>
                ))}
                <th className="px-4 py-4 text-center bg-indigo-50 text-indigo-600 border-r border-slate-200">Total Meal</th>
                <th className="px-4 py-4 text-center border-r border-slate-200">Rate</th>
                <th className="px-4 py-4 text-center border-r border-slate-200">Total Cost</th>
                <th className="px-4 py-4 text-center bg-slate-200 text-slate-900">Due/Excess</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {users.map((u, idx) => {
                const userStat = monthlyData.userStats.find((s: any) => s.userId === u.id);
                const totalUserMeals = Object.values(monthlyData.mealGrid[u.id]).reduce((a, b) => a + b, 0);
                const isDue = (userStat?.balance || 0) < 0;
                
                return (
                  <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 sticky left-0 bg-white z-10 border-r border-slate-100 font-bold text-slate-400 text-center">{idx + 1}</td>
                    <td className="px-4 py-3 sticky left-12 bg-white z-10 border-r border-slate-100 font-bold text-slate-800 underline decoration-indigo-200 decoration-2 underline-offset-4">{u.name}</td>
                    <td className="px-4 py-3 text-center font-black text-emerald-700 bg-emerald-50/30 border-r border-slate-100">৳{userStat?.deposits || 0}</td>
                    {days.map(d => (
                      <td key={d} className={`px-1 py-3 text-center border-r border-slate-100 text-xs font-medium ${monthlyData.mealGrid[u.id][d] > 0 ? 'text-indigo-600 bg-indigo-50/20' : 'text-slate-300'}`}>
                        {monthlyData.mealGrid[u.id][d] || 0}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-center font-black text-indigo-700 bg-indigo-50/30 border-r border-slate-100">{totalUserMeals}</td>
                    <td className="px-4 py-3 text-center font-bold text-slate-500 border-r border-slate-100">{monthlyData.mealRate.toFixed(1)}</td>
                    <td className="px-4 py-3 text-center font-black text-slate-800 border-r border-slate-100">৳{(totalUserMeals * monthlyData.mealRate).toFixed(0)}</td>
                    <td className={`px-4 py-3 text-center font-black border-r border-slate-100 ${isDue ? 'text-rose-600 bg-rose-50' : 'text-emerald-600 bg-emerald-50'}`}>
                      {Math.abs(userStat?.balance || 0).toFixed(0)}
                    </td>
                  </tr>
                );
              })}
              
              {/* TOTAL MEAL FOOTER ROW */}
              <tr className="bg-slate-50 font-black text-slate-800">
                <td colSpan={2} className="px-4 py-4 text-right border-r border-slate-200 text-xs uppercase tracking-widest sticky left-0 bg-slate-50 z-10">Total Meal</td>
                <td className="border-r border-slate-200"></td>
                {days.map(d => (
                  <td key={d} className="px-1 py-4 text-center border-r border-slate-200 text-xs text-rose-600">
                    {dailyTotals[d] || 0}
                  </td>
                ))}
                <td className="px-4 py-4 text-center border-r border-slate-200 text-rose-600">{monthlyData.totalMeals}</td>
                <td colSpan={3}></td>
              </tr>

              {/* BAZAR COST FOOTER ROW */}
              <tr className="bg-white font-black text-slate-800">
                <td colSpan={2} className="px-4 py-4 text-right border-r border-slate-200 text-xs uppercase tracking-widest sticky left-0 bg-white z-10">Bazar Cost</td>
                <td className="border-r border-slate-200 font-black text-center text-blue-600">৳{monthlyData.totalDeposit}</td>
                {days.map(d => (
                  <td key={d} className="px-1 py-4 text-center border-r border-slate-200 text-[9px] text-blue-500">
                    {dailyBazar[d] || ''}
                  </td>
                ))}
                <td colSpan={5} className="bg-slate-50">
                  <div className="grid grid-cols-2 gap-x-4 px-4 py-2">
                    <p className="text-[10px] uppercase text-slate-500">Monthly Deposit</p>
                    <p className="text-right font-black">৳{monthlyData.totalDeposit}</p>
                    
                    <p className="text-[10px] uppercase text-slate-500">Monthly Meal</p>
                    <p className="text-right font-black">{monthlyData.totalMeals}</p>
                    
                    <p className="text-[10px] uppercase text-slate-500">Monthly Bazar</p>
                    <p className="text-right font-black">৳{monthlyData.totalExpense}</p>
                    
                    <div className="col-span-2 border-t border-slate-200 my-1"></div>
                    
                    <p className="text-[10px] uppercase text-indigo-600">Remaining Cash</p>
                    <p className="text-right font-black text-indigo-600">৳{monthlyData.totalDeposit - monthlyData.totalExpense}</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Mobile Friendly Tip */}
      <div className="md:hidden flex items-center justify-center p-4 bg-amber-50 rounded-2xl border border-amber-100 text-amber-700 text-xs font-bold space-x-2">
        <i className="fas fa-arrows-alt-h animate-pulse"></i>
        <span>পুরো টেবিল দেখতে ডানে-বামে স্ক্রল করুন</span>
      </div>
    </div>
  );
};

export default Overview;
