import React from 'react';

const StatBox = ({ icon: Icon, label, value, unit }) => {
  return (
    <div className="bg-white p-8 rounded-sm border border-slate-100 flex flex-col gap-4 shadow-sm">
      <div className="flex items-center gap-2 text-slate-400">
        <Icon size={18} strokeWidth={2.5} />
        <span className="text-[10px] font-black uppercase tracking-[0.15em]">
          {label}
        </span>
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-playfair font-medium text-slate-900">
          {value ?? 0}
        </span>
        {unit && (
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatBox;