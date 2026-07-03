import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Bookmark, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle, 
  Filter, 
  Activity,
  Award,
  BookOpen
} from 'lucide-react';
import { MOCK_INTERVIEW_CARDS } from '../data/mockData';
import { InterviewCard } from '../types';

export default function InterviewRound() {
  const [cards, setCards] = useState<InterviewCard[]>(MOCK_INTERVIEW_CARDS);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const categories = [
    'All',
    'HR',
    'Technical',
    'Coding',
    'Behavioral',
    'System Design',
    'Resume'
  ];

  // Search and filter logic
  const filteredCards = cards.filter((card) => {
    const matchesCategory = activeCategory === 'All' || card.category === activeCategory;
    const matchesSearch = card.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          card.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCards((prev) => 
      prev.map((c) => c.id === id ? { ...c, bookmarked: !c.bookmarked } : c)
    );
  };

  const handleExpandCard = (id: string) => {
    setExpandedCardId((prev) => prev === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in text-white font-sans">
      
      {/* Header and Search Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-2">
            <Activity className="w-6 h-6 text-[#FF2D2D] animate-pulse" />
            INTERVIEW SIMULATION ROUNDS
          </h1>
          <p className="text-xs text-[#BEBEBE] mt-0.5">Simulate high-tension core board questions, system design matrices, and behavior pitches.</p>
        </div>

        {/* Custom Search Box */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-[#BEBEBE]" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search interview question index..."
            id="search-interviews-input"
            className="w-full bg-[#111] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#FF2D2D] font-mono"
          />
        </div>
      </div>

      {/* Categories layout scrollbar */}
      <div className="flex gap-2 overflow-x-auto pb-2 pr-1 select-none scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`interviews-tab-${cat}`}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-bold font-mono transition-all uppercase whitespace-nowrap border ${
              activeCategory === cat 
                ? 'bg-[#FF2D2D] border-[#FF2D2D] text-white shadow-[0_0_15px_rgba(255,45,45,0.2)]' 
                : 'bg-[#111] border-white/5 text-[#BEBEBE] hover:border-white/15'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid displaying matching questions */}
      <div className="flex flex-col gap-4">
        {filteredCards.length > 0 ? (
          filteredCards.map((card) => {
            const isExpanded = expandedCardId === card.id;

            return (
              <div 
                key={card.id}
                onClick={() => handleExpandCard(card.id)}
                className={`bg-[#111111] border rounded-2xl p-5 hover:border-red-500/20 transition-all cursor-pointer relative overflow-hidden flex flex-col gap-4 group ${
                  isExpanded ? 'border-red-500/30' : 'border-white/5'
                }`}
              >
                {/* Visual side decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/5 blur-2xl pointer-events-none"></div>

                {/* Primary Card Details */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-2 text-left">
                    <div className="flex items-center gap-2.5 text-[9px] font-mono font-bold uppercase">
                      <span className="bg-white/5 px-2.5 py-0.5 rounded text-[#BEBEBE]">{card.category}</span>
                      <span className={`px-2 py-0.5 rounded font-black ${
                        card.difficulty === 'Hard' ? 'text-red-400 bg-red-500/10' :
                        card.difficulty === 'Medium' ? 'text-amber-400 bg-amber-500/10' :
                        'text-green-400 bg-green-500/10'
                      }`}>{card.difficulty}</span>
                      <span className="text-[#808080]">{card.estimatedTime}</span>
                    </div>

                    <h3 className="text-sm md:text-base font-black uppercase text-white group-hover:text-red-400 transition-colors leading-snug mt-1">
                      {card.question}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1">
                    {/* Bookmark toggler button */}
                    <button
                      type="button"
                      id={`bookmark-btn-${card.id}`}
                      onClick={(e) => toggleBookmark(card.id, e)}
                      className={`p-2 rounded-lg border transition-all ${
                        card.bookmarked 
                          ? 'bg-[#FF2D2D]/10 border-[#FF2D2D]/30 text-[#FF2D2D] shadow-[0_0_10px_rgba(255,45,45,0.15)]' 
                          : 'bg-black border-white/5 text-[#BEBEBE] hover:border-white/10 hover:text-white'
                      }`}
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>

                    <button
                      type="button"
                      className="p-2 text-[#BEBEBE] hover:text-white"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Answer display area */}
                {isExpanded && (
                  <div className="border-t border-white/5 pt-4 flex flex-col gap-3 animate-fade-in text-left">
                    <p className="text-[10px] font-mono text-[#BEBEBE] uppercase tracking-widest flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-[#FF2D2D]" />
                      EXPECTED TECHNICAL RESPONSE FLOW:
                    </p>
                    <p className="text-xs text-[#BEBEBE] whitespace-pre-wrap leading-relaxed bg-black/40 p-4 rounded-xl border border-white/5">
                      {card.answer}
                    </p>
                  </div>
                )}

              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center gap-4 border border-white/5 rounded-2xl bg-[#111]">
            <HelpCircle className="w-12 h-12 text-[#BEBEBE] animate-pulse" />
            <div>
              <h3 className="text-lg font-black uppercase text-white">No simulated questions found</h3>
              <p className="text-xs text-[#BEBEBE] max-w-sm mt-1">Try resetting filter tags or entering a different query above.</p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
