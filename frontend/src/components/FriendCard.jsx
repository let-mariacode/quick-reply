import React from 'react';
import { Trash2, Zap, Target, Award } from 'lucide-react';

const ALL_ACHIEVEMENTS = {
  'beginner': { icon: '🎯', title: 'Beginner', desc: 'Complete first practice' },
  'quick_start': { icon: '⚡', title: 'Quick Start', desc: 'Reach 40 WPM' },
  'professional': { icon: '🚀', title: 'Professional', desc: 'Reach 60 WPM' },
  'master': { icon: '👑', title: 'Master', desc: 'Reach 80 WPM' },
  'perfectionist': { icon: '💎', title: 'Perfectionist', desc: '100% accuracy' },
  'endurance': { icon: '🏆', title: 'Endurance', desc: '10 practices in a row' },
};

const FriendCard = ({ friend, onRemove }) => {
  // Парсимо досягнення (зберігаються як рядок JSON)
  const achievements = Array.isArray(friend.achievements)
    ? friend.achievements
    : JSON.parse(friend.achievements || "[]");

  return (
    <div className="group bg-white p-8 border border-slate-50 hover:border-slate-200 transition-all flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">

      {/* User Info */}
      <div className="flex items-center gap-6 flex-1">
        <div className="w-16 h-16 rounded-full bg-[#f7f5f2] border border-slate-100 flex items-center justify-center text-slate-400 font-serif text-xl">
          {friend.username[0].toUpperCase()}
        </div>
        <div>
          <h3 className="text-xl font-serif font-bold text-[#1e1e2d]">{friend.username}</h3>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Level {achievements.length + 1}</p>
        </div>
      </div>

      {/* Stats Table */}
      <div className="flex items-center gap-12 border-x border-slate-50 px-12">
        <div className="text-center">
          <div className="flex items-center gap-2 text-slate-300 mb-1">
            <Zap size={12} />
            <span className="text-[9px] font-black uppercase tracking-widest">Speed</span>
          </div>
          <p className="text-lg font-serif font-medium text-[#1e1e2d]">{friend.avg_speed} <span className="text-[10px] text-slate-400">WPM</span></p>
        </div>
        <div className="text-center">
          <div className="flex items-center gap-2 text-slate-300 mb-1">
            <Target size={12} />
            <span className="text-[9px] font-black uppercase tracking-widest">Acc.</span>
          </div>
          <p className="text-lg font-serif font-medium text-[#1e1e2d]">{friend.avg_accuracy}%</p>
        </div>
      </div>

      {/* Achievements Row */}
      <div className="flex-1 flex flex-col items-start gap-2 relative">
        <div className="flex items-center gap-2 text-slate-300">
           <Award size={12} />
           <span className="text-[9px] font-black uppercase tracking-widest">Achievements</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {achievements.length > 0 ? (
            achievements.map(id => {
              const ach = ALL_ACHIEVEMENTS[id];
              if (!ach) return null;
              return (
                <div key={id} className="relative group/tooltip">
                  {/* Іконка досягнення */}
                  <span className="text-xl grayscale hover:grayscale-0 transition-all cursor-help block">
                    {ach.icon}
                  </span>

                  {/* Спливаюче віконечко (Tooltip) */}
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 min-w-[180px] p-4 bg-[#1e1e2d] text-white text-xs rounded-sm shadow-xl opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-50">
                    <p className="font-bold mb-1">{ach.title}</p>
                    <p className="text-slate-400 font-light italic">{ach.desc}</p>
                    {/* Стрілочка */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1e1e2d]"></div>
                  </div>
                </div>
              );
            })
          ) : (
            <span className="text-[10px] italic text-slate-300">No medals yet</span>
          )}
        </div>
      </div>

      {/* Actions */}
      <button
        onClick={() => onRemove(friend.id)}
        className="p-3 text-slate-200 hover:text-red-400 transition-colors"
        title="Remove Friend"
      >
        <Trash2 size={18} strokeWidth={1.5} />
      </button>
    </div>
  );
};

export default FriendCard;