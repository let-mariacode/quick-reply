import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Mail, Clock, Type } from 'lucide-react';
import { templateService } from '../services/templateService';

const Templates = () => {
  const [templates, setTemplates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Templates");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const averageCPM = 200;

  const categories = ["All Templates", "Business", "Personal", "Support", "Sales"];

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        const data = await templateService.getTemplates();
        setTemplates(data);
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchTemplates();
  }, []);

  const filteredTemplates = templates.filter(tpl => {
    const matchesCategory = activeCategory === "All Templates" || tpl.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = tpl.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f7f5f2] py-16 px-6">
      <div className="max-w-[1200px] mx-auto">

        <div className="mb-10">
          <h1 className="text-4xl font-serif font-medium text-[#1e1e2d] mb-2">Templates Library</h1>
          <p className="text-[#8e8e8e] font-serif italic">Choose an email template to practice your typing skills</p>
        </div>

        <div className="mb-12 space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 focus:outline-none focus:border-slate-400 transition-all shadow-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 text-sm font-medium transition-all border ${
                  activeCategory === cat 
                  ? 'bg-[#1e1e2d] text-white border-[#1e1e2d]' 
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                }`}
              >
                {cat === "All Templates" ? <span className="flex items-center gap-2"><Mail size={14}/> {cat}</span> : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredTemplates.map(tpl => (
            <div key={tpl.id} className="bg-white p-8 border border-slate-100 flex flex-col shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-serif font-bold text-[#1e1e2d]">{tpl.title}</h3>
                <span className="text-[10px] uppercase font-bold px-3 py-1 bg-slate-50 border border-slate-100 text-slate-400">
                  {tpl.difficulty || 'Easy'}
                </span>
              </div>

              <p className="text-[#8e8e8e] text-[15px] leading-relaxed mb-8 flex-grow line-clamp-4 font-light">
                {tpl.content}
              </p>

              <div className="flex items-center gap-6 text-[#bcbcbc] text-xs mb-6 border-t border-slate-50 pt-4">
                <span className="flex items-center gap-1.5"><Mail size={14}/> {tpl.content.length} chars</span>
                <span className="flex items-center gap-1.5"><Clock size={14}/> ~{Math.ceil(tpl.content.length / averageCPM)} min</span>
              </div>

              <button
                onClick={() => navigate(`/practice/${tpl.id}`)}
                className="w-full bg-[#1e1e2d] text-white py-4 font-bold text-xs uppercase tracking-[0.2em] hover:bg-black transition-all"
              >
                Start Practice
              </button>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-200 pt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-light text-[#1e1e2d] mb-2">{templates.length}</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#8e8e8e]">Total Templates</div>
          </div>
          <div>
            <div className="text-4xl font-light text-[#1e1e2d] mb-2">5</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#8e8e8e]">Business</div>
          </div>
          <div>
            <div className="text-4xl font-light text-[#1e1e2d] mb-2">2</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#8e8e8e]">Support</div>
          </div>
          <div>
            <div className="text-4xl font-light text-[#1e1e2d] mb-2">2</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#8e8e8e]">Sales</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Templates;