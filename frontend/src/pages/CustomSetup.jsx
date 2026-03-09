import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';

const CustomSetup = () => {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  const handleStart = (e) => {
    e.preventDefault();
    if (text.trim().length < 10) {
      alert("Please enter at least 10 characters.");
      return;
    }
    navigate('/practice/custom', { state: { customText: text } });
  };

  return (
    <div className="max-w-[800px] mx-auto py-20 px-6">
      <h1 className="text-4xl font-serif font-medium text-slate-900 mb-4">Custom Practice</h1>
      <p className="text-slate-400 mb-8 font-serif italic">Paste any text you want to practice — an email draft, a poem, or code.</p>

      <form onSubmit={handleStart} className="flex flex-col gap-6">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
          className="w-full h-64 p-8 bg-white border border-slate-100 rounded-sm focus:outline-none focus:border-slate-300 shadow-sm text-lg leading-relaxed font-mono"
        />

        <button
          type="submit"
          className="bg-[#1e1e2d] text-white py-4 px-10 rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-[#2d2d3f] transition-all self-end flex items-center gap-3"
        >
          <Play size={14} fill="white" /> Start Custom Session
        </button>
      </form>
    </div>
  );
};

export default CustomSetup;