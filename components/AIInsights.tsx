import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

interface AIInsightsProps {
  totalExpense: number;
  mealRate: number;
  totalMeals: number;
}

const AIInsights: React.FC<AIInsightsProps> = ({ totalExpense, mealRate, totalMeals }) => {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const getAIAdvice = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const prompt = `You are a smart mess management assistant. 
      Analyze this mess data: 
      Total Expense: ${totalExpense} BDT, 
      Total Meals: ${totalMeals}, 
      Current Meal Rate: ${mealRate.toFixed(2)} BDT.
      
      Give a very short, helpful, and slightly humorous advice in Bengali (within 2 sentences) for the house members. 
      For example, if the meal rate is high, tell them to spend less on meat. If it's low, congratulate them.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setInsight(response.text || 'AI পরামর্শ পাওয়া যায়নি।');
    } catch (error) {
      console.error("AI Error:", error);
      setInsight('AI পরামর্শ লোড করতে সমস্যা হয়েছে। আপনার ইন্টারনেট কানেকশন চেক করুন।');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (totalExpense > 0) getAIAdvice();
  }, [totalExpense]);

  return (
    <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-100 rounded-2xl p-5 mb-8 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <i className="fas fa-sparkles text-4xl text-indigo-600"></i>
      </div>
      <div className="flex items-start space-x-4 relative z-10">
        <div className="bg-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-200">
          <i className="fas fa-robot text-white"></i>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-black text-indigo-900 uppercase tracking-wider">MessMate AI Insights</h3>
            <button 
              onClick={getAIAdvice} 
              disabled={loading}
              className="text-[10px] font-bold text-indigo-500 hover:text-indigo-700 uppercase tracking-widest flex items-center space-x-1"
            >
              <i className={`fas fa-sync-alt ${loading ? 'animate-spin' : ''}`}></i>
              <span>{loading ? 'Analyzing...' : 'Refresh'}</span>
            </button>
          </div>
          {loading ? (
            <div className="space-y-2 py-1">
              <div className="h-3 bg-indigo-100 rounded-full w-3/4 animate-pulse"></div>
              <div className="h-3 bg-indigo-50 rounded-full w-1/2 animate-pulse"></div>
            </div>
          ) : (
            <p className="text-slate-700 text-sm font-medium leading-relaxed italic">
              "{insight || "খরচ যোগ করলে আমি আপনাকে পরামর্শ দিতে পারবো!"}"
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIInsights;