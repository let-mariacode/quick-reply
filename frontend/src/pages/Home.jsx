import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Mail } from 'lucide-react'; // Змінені іконки під перший варіант
import { userService } from '../services/userService';

const Home = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getMe();
        setUser(data);
      } catch (err) {
        console.error("Failed to load user statistics:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  if (loading) {
    return (
      <div className="max-w-[1100px] mx-auto py-32 px-6 text-center">
        <div className="animate-pulse font-serif text-slate-300 text-2xl">
          Loading dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1100px] mx-auto py-12 px-6">
      <div className="flex flex-col items-center text-center gap-14 pt-10">

        <div className="space-y-3">
          <h1 className="text-6xl font-serif font-medium text-[#1e1e2d]">
            Welcome, {user?.username || 'ilyaolgrom'}
          </h1>
          <p className="text-slate-500 text-lg font-sans">
            Choose a practice mode to refine your typing skills
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">

          <Link
            to="/templates"
            className="group bg-white p-16 rounded-sm border border-slate-100 transition-all flex flex-col items-center gap-6 shadow-sm hover:shadow-md"
          >
            <div className="w-20 h-20 rounded-full border border-slate-100 flex items-center justify-center text-slate-900 group-hover:bg-slate-50 transition-all">
              <TrendingUp size={32} strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-serif font-bold text-[#1e1e2d]">Challenge Mode</h3>
              <p className="text-slate-400 text-sm">Defined practices with difficulty</p>
            </div>
          </Link>

          <Link
            to="/custom-setup"
            className="group bg-white p-16 rounded-sm border border-slate-100 transition-all flex flex-col items-center gap-6 shadow-sm hover:shadow-md"
          >
            <div className="w-20 h-20 rounded-full border border-slate-100 flex items-center justify-center text-slate-900 group-hover:bg-slate-50 transition-all">
              <Mail size={32} strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-serif font-bold text-[#1e1e2d]">Custom Text</h3>
              <p className="text-slate-400 text-sm">Add your own text to practice</p>
            </div>
          </Link>
        </div>

        <div className="w-full max-w-5xl bg-white py-16 px-8 rounded-sm border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="flex flex-col gap-2">
            <span className="text-5xl font-sans font-normal text-slate-900">
              {user?.total_practices || 0}
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Emails Typed
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-5xl font-sans font-normal text-slate-900">
                {user?.avg_speed || 0}
              </span>
              <span className="text-2xl font-sans font-normal text-slate-900 uppercase">WPM</span>
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Average Speed
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-5xl font-sans font-normal text-slate-900">
              {user?.avg_accuracy || 0}%
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Accuracy
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;