
import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  users: User[];
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ users, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError('ভুল ইমেইল বা পাসওয়ার্ড! ডেমো অ্যাকাউন্ট ব্যবহার করে দেখুন।');
    }
  };

  const handleQuickLogin = (u: User) => {
    setEmail(u.email);
    setPassword(u.password || '123');
    onLogin(u);
  };

  const resetLocalStorage = () => {
    if (confirm("আপনি কি সব ডেটা মুছে ফেলে অ্যাপটি রিসেট করতে চান? আপনার সব এন্ট্রি মুছে যাবে।")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-indigo-950 p-6">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-500 border border-white/10">
        <div className="px-8 pt-12 pb-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl rotate-12 mb-6 shadow-xl shadow-indigo-100/50">
             <i className="fas fa-utensils text-4xl -rotate-12"></i>
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">MessMate</h1>
          <p className="text-slate-500 mt-2 font-medium">স্মার্ট মেস ম্যানেজমেন্ট সিস্টেম</p>
        </div>
        
        <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-4">
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-100 text-rose-600 text-sm rounded-2xl text-center font-bold flex items-center justify-center space-x-2">
              <i className="fas fa-exclamation-circle"></i>
              <span>{error}</span>
            </div>
          )}
          
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Email Address</label>
            <div className="relative group">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                <i className="fas fa-envelope"></i>
              </span>
              <input 
                type="email" 
                className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm font-medium"
                placeholder="name@mess.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Password</label>
            <div className="relative group">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                <i className="fas fa-lock"></i>
              </span>
              <input 
                type={showPassword ? "text" : "password"} 
                className="w-full pl-11 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm font-medium"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-indigo-500 transition-colors"
              >
                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 px-4 rounded-2xl shadow-xl shadow-indigo-200 transition-all transform active:scale-[0.98] mt-2 text-sm uppercase tracking-widest"
          >
            Log In Now
          </button>
          
          <div className="pt-8 mt-4 border-t border-slate-100">
             <p className="text-[10px] text-slate-400 text-center uppercase font-black tracking-[0.2em] mb-4">Quick Demo Access</p>
             <div className="grid grid-cols-1 gap-2">
                {users.slice(0, 2).map(u => (
                  <button 
                    key={u.id}
                    type="button"
                    onClick={() => handleQuickLogin(u)}
                    className="flex items-center justify-between p-3 bg-slate-50 hover:bg-indigo-50 border border-slate-100 rounded-xl transition-all group"
                  >
                    <div className="flex items-center">
                      <img src={u.avatar} className="w-6 h-6 rounded-full mr-2 grayscale group-hover:grayscale-0 transition-all" alt="" />
                      <div className="text-left">
                        <p className="text-xs font-bold text-slate-700">{u.name}</p>
                        <p className="text-[10px] text-slate-400 uppercase">{u.role}</p>
                      </div>
                    </div>
                    <i className="fas fa-arrow-right text-[10px] text-slate-300 group-hover:text-indigo-400 transition-colors"></i>
                  </button>
                ))}
             </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button 
              type="button"
              onClick={resetLocalStorage}
              className="text-[10px] font-bold text-rose-300 hover:text-rose-500 uppercase tracking-widest flex items-center space-x-2 transition-colors"
            >
              <i className="fas fa-redo-alt"></i>
              <span>Reset All Data</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
