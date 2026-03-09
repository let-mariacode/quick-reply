import React, { useState, useEffect } from 'react';
import { TrendingUp, Target, Award, Clock, Star } from 'lucide-react';
import { userService } from '../services/userService';
import ProfileIcon from '../assets/profile_icon.svg';

const ALL_ACHIEVEMENTS = [
  { id: 'beginner', title: 'Beginner', desc: 'Complete first practice', icon: '🎯' },
  { id: 'quick_start', title: 'Quick Start', desc: 'Reach 40 WPM', icon: '⚡' },
  { id: 'professional', title: 'Professional', desc: 'Reach 60 WPM', icon: '🚀' },
  { id: 'master', title: 'Master', desc: 'Reach 80 WPM', icon: '👑' },
  { id: 'perfectionist', title: 'Perfectionist', desc: '100% accuracy', icon: '💎' },
  { id: 'endurance', title: 'Endurance', desc: '10 practices in a row', icon: '🏆' },
];

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    userService.getMe().then(setUser).catch(() => setUser(null));
  }, []);

  if (!user) return <div className="text-center py-40 font-serif text-2xl animate-pulse">Loading...</div>;

  // Парсимо досягнення, якщо вони прийшли як рядок
  const userAchievements = Array.isArray(user.achievements)
    ? user.achievements
    : JSON.parse(user.achievements || "[]");

  return (
    <div className="max-w-[1100px] mx-auto py-12 px-6 flex flex-col gap-10">

      {/* Header Profile Card */}
      <div className="bg-white p-12 rounded-sm border border-slate-100 flex items-center gap-10 shadow-sm">
        <div className="relative">
          <div className="w-28 h-28 rounded-full border border-slate-100 flex items-center justify-center bg-[#fdfcf9]">
            <img src={ProfileIcon} alt="Profile" className="w-10 h-10 opacity-70" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-white border border-slate-100 px-3 py-1 rounded-full shadow-sm">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Lvl {userAchievements.length + 1}</span>
          </div>
        </div>
        <div>
          <h1 className="text-5xl font-serif font-medium text-slate-900 mb-2">{user.username}</h1>
          <div className="flex items-center gap-4 text-slate-400 text-sm">
            <p>{user.email}</p>
            <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
            <div className="flex items-center gap-1">
              <Star size={14} className="text-amber-400 fill-amber-400" />
              <span>{userAchievements.length} achievements</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={TrendingUp} label="Avg Speed" value={user.avg_speed} unit="WPM" />
        <StatCard icon={Target} label="Avg Accuracy" value={user.avg_accuracy} unit="%" />
        <StatCard icon={Award} label="Best Score" value={user.best_score} unit="WPM" />
        <StatCard icon={Clock} label="Total" value={user.total_practices} unit="practices" />
      </div>

      {/* Achievements Section */}
      <div className="bg-white p-12 rounded-sm border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-10">
          <Award className="text-slate-300" size={24} />
          <h2 className="text-2xl font-serif font-bold text-slate-900">Achievements</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ALL_ACHIEVEMENTS.map((ach) => {
            const isUnlocked = userAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`p-8 border rounded-sm transition-all duration-500 flex flex-col gap-4 ${
                  isUnlocked 
                    ? 'border-amber-100 bg-amber-50/20' 
                    : 'border-slate-50 bg-white opacity-40 grayscale'
                }`}
              >
                <span className="text-4xl">{ach.icon}</span>
                <div>
                  <h3 className={`font-bold text-lg ${isUnlocked ? 'text-slate-900' : 'text-slate-400'}`}>
                    {ach.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-1">{ach.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, unit }) => (
  <div className="bg-white p-10 rounded-sm border border-slate-100 shadow-sm hover:border-slate-200 transition-all flex flex-col gap-4">
    <div className="flex items-center gap-2 text-slate-300">
      <Icon size={16} />
      <span className="text-[10px] font-black uppercase tracking-[0.2em]">{label}</span>
    </div>
    <div className="flex items-baseline gap-2">
      <span className="text-4xl font-serif font-medium text-slate-900">{value}</span>
      <span className="text-xs font-bold text-slate-300 uppercase">{unit}</span>
    </div>
  </div>
);

export default Profile;