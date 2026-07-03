import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  TrendingUp, 
  Clock, 
  ChevronRight, 
  CheckCircle,
  HelpCircle,
  Info,
  Sliders,
  Sparkles,
  BookMarked
} from 'lucide-react';
import { StudyModule } from '../types';

interface StudyModulesProps {
  modules: StudyModule[];
  onUpdateModuleProgress: (id: string, progress: number) => void;
}

export default function StudyModules({ modules, onUpdateModuleProgress }: StudyModulesProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'core' | 'technical' | 'tools' | 'aptitude' | 'soft-skills'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);

  const filterTags = [
    { value: 'all', label: 'All Fields' },
    { value: 'core', label: 'CS Core' },
    { value: 'technical', label: 'Technical' },
    { value: 'tools', label: 'Dev Tools' },
    { value: 'aptitude', label: 'Aptitude' },
    { value: 'soft-skills', label: 'Soft Skills' }
  ];

  // Filtering logic
  const filteredModules = modules.filter((mod) => {
    const matchesFilter = activeFilter === 'all' || mod.category === activeFilter;
    const matchesSearch = mod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          mod.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6 animate-fade-in text-white">
      
      {/* Header and Search Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#FF2D2D]" />
            STUDY ACADEMY
          </h1>
          <p className="text-xs text-[#BEBEBE] mt-0.5">High fidelity, structured modules mapped exactly to your placement targets.</p>
        </div>

        {/* Custom Search Box */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-[#BEBEBE]" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search active curriculum modules..."
            id="search-modules-input"
            className="w-full bg-[#111] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#FF2D2D] font-mono"
          />
        </div>
      </div>

      {/* Filter Tabs scrollbar */}
      <div className="flex gap-2 overflow-x-auto pb-2 pr-1 select-none scrollbar-hide">
        {filterTags.map((tag) => (
          <button
            key={tag.value}
            id={`filter-tab-${tag.value}`}
            onClick={() => setActiveFilter(tag.value as any)}
            className={`px-4 py-2 rounded-lg text-xs font-bold font-mono transition-all uppercase whitespace-nowrap border ${
              activeFilter === tag.value 
                ? 'bg-[#FF2D2D] border-[#FF2D2D] text-white shadow-[0_0_15px_rgba(255,45,45,0.2)]' 
                : 'bg-[#111] border-white/5 text-[#BEBEBE] hover:border-white/15'
            }`}
          >
            {tag.label}
          </button>
        ))}
      </div>

      {/* Active Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModules.length > 0 ? (
          filteredModules.map((mod) => {
            const isExpanded = selectedModuleId === mod.id;

            return (
              <div 
                key={mod.id} 
                className={`bg-[#111111] border rounded-2xl p-5 flex flex-col justify-between hover:border-red-500/20 transition-all relative overflow-hidden group ${
                  mod.completed ? 'border-green-950/40 bg-gradient-to-b from-[#111] to-[#0A100B]' : 'border-white/5'
                }`}
              >
                {/* Visual completion indicators */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/5 blur-2xl pointer-events-none"></div>
                {mod.completed && (
                  <div className="absolute top-3 right-3 bg-green-500/10 border border-green-500/20 text-green-400 font-mono text-[8px] font-bold px-2 py-0.5 rounded-full uppercase">
                    Completed Badge
                  </div>
                )}

                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase">
                    <span className="bg-white/5 px-2 py-0.5 rounded text-[#BEBEBE]">{mod.category}</span>
                    <span className="text-red-400 font-bold">{mod.difficulty}</span>
                  </div>

                  <h3 className="text-base font-black uppercase text-white group-hover:text-red-400 transition-colors leading-snug">
                    {mod.title}
                  </h3>

                  <p className="text-xs text-[#BEBEBE] leading-relaxed">
                    {mod.description}
                  </p>

                  {/* Subtopics checklist dropdown trigger */}
                  <button 
                    onClick={() => setSelectedModuleId(isExpanded ? null : mod.id)}
                    className="flex items-center gap-1.5 text-[10px] font-mono text-[#BEBEBE] hover:text-white transition-colors uppercase font-bold mt-1 w-fit"
                  >
                    <BookMarked className="w-3.5 h-3.5 text-[#FF2D2D]" />
                    {isExpanded ? 'Hide Syllabus Index' : 'Expand Syllabus Index'}
                  </button>

                  {/* Syllabus breakdown detail box */}
                  {isExpanded && (
                    <div className="bg-black/50 border border-white/5 rounded-xl p-3 flex flex-col gap-2 mt-2 animate-fade-in-down">
                      <p className="text-[9px] font-mono text-[#BEBEBE] uppercase tracking-widest border-b border-white/5 pb-1">HIGH-YIELD CORE CONCEPTS:</p>
                      <ul className="flex flex-col gap-1.5">
                        {mod.subtopics.map((topic, index) => (
                          <li key={index} className="flex items-center gap-2 text-[11px] text-white">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2D2D]"></span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Progress adjustor controls */}
                <div className="mt-6 pt-4 border-t border-white/5 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-neutral-500" />
                      <span className="text-[#BEBEBE]">{mod.estimatedHours} Hours</span>
                    </div>
                    <span className="text-white font-bold">{mod.progress}%</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={mod.progress} 
                      onChange={(e) => onUpdateModuleProgress(mod.id, Number(e.target.value))}
                      className="w-full accent-[#FF2D2D] h-1.5 bg-neutral-900 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateModuleProgress(mod.id, 0)}
                      className="px-2 py-1 bg-black border border-white/5 rounded text-[9px] font-mono hover:bg-neutral-950 text-[#BEBEBE]"
                    >
                      Reset
                    </button>
                    <button
                      onClick={() => onUpdateModuleProgress(mod.id, 100)}
                      className="px-2.5 py-1 bg-[#FF2D2D]/10 border border-[#FF2D2D]/30 rounded text-[9px] font-mono hover:bg-[#FF2D2D]/20 text-[#FF2D2D] font-bold uppercase ml-auto"
                    >
                      Quick Complete
                    </button>
                  </div>
                </div>

              </div>
            );
          })
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-center gap-4 border border-white/5 rounded-2xl bg-[#111]">
            <HelpCircle className="w-12 h-12 text-[#BEBEBE] animate-pulse" />
            <div>
              <h3 className="text-lg font-black uppercase text-white">No active modules found</h3>
              <p className="text-xs text-[#BEBEBE] max-w-sm mt-1">Try resetting filter metrics or entering a different search query above.</p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
