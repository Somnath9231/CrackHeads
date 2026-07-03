import React, { useState } from 'react';
import { 
  Sparkles, 
  Activity, 
  Flame, 
  CheckCircle, 
  TrendingUp, 
  Clock, 
  Compass, 
  BookOpen, 
  Award,
  ChevronRight,
  User,
  Sliders,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { StudentProfile, StudyModule } from '../types';

interface DashboardProps {
  profile: StudentProfile;
  modules: StudyModule[];
  onNavigate: (tab: 'dashboard' | 'roadmap' | 'modules' | 'tests' | 'interviews' | 'profile' | 'settings') => void;
  streak: number;
  onIncrementStreak: () => void;
}

export default function Dashboard({ profile, modules, onNavigate, streak, onIncrementStreak }: DashboardProps) {
  // Manual adjustor metrics
  const [focusMetric, setFocusMetric] = useState<number>(75);
  const [aptitudeMetric, setAptitudeMetric] = useState<number>(60);
  const [loggedToday, setLoggedToday] = useState<boolean>(false);

  // Derive dynamic motivational goals according to Career Goal & Year
  const getPersonalizedInsights = () => {
    const goal = profile.careerGoal.toLowerCase();
    const year = profile.currentYear.toLowerCase();

    let title = "Daily Algorithmic Run";
    let desc = "Solve 3 medium LeetCode questions focused on multi-pointer sliding window setups.";
    let time = "1.5 Hours";

    if (goal.includes('ai') || goal.includes('machine')) {
      title = "Linear Algebra Fine-Tuning";
      desc = "Draft standard backpropagation equations & execute SGD on a local notebook.";
      time = "2 Hours";
    } else if (goal.includes('design') || goal.includes('ui') || goal.includes('ux')) {
      title = "Design Token Migration";
      desc = "Build a responsive grid variant with variables inside Figma including fluid typography.";
      time = "1 Hour";
    } else if (goal.includes('data')) {
      title = "Analytical Query Tuning";
      desc = "Draft a SQL window partition over multiple timestamp matrices.";
      time = "1.5 Hours";
    }

    let alertMsg = "Prepare early! Interviews are locking in soon.";
    if (year.includes('1st') || year.includes('2nd')) {
      alertMsg = "Brilliant start. Focus purely on CS fundamentals and logical aptitude early.";
    } else if (year.includes('final') || year.includes('graduate')) {
      alertMsg = "URGENT: Fall placement loops are starting. Double-down on technical mocks.";
    }

    return { title, desc, time, alertMsg };
  };

  const insights = getPersonalizedInsights();

  // Calculate stats
  const completedCount = modules.filter(m => m.completed).length;
  const totalCount = modules.length;
  const avgProgress = totalCount > 0 
    ? Math.round(modules.reduce((acc, m) => acc + m.progress, 0) / totalCount)
    : 0;

  const handleStreakLog = () => {
    if (!loggedToday) {
      onIncrementStreak();
      setLoggedToday(true);
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in text-white">
      
      {/* Personalized Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0F0202] to-[#040000] border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/5 blur-[80px] pointer-events-none rounded-full"></div>
        <div className="flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] uppercase tracking-widest text-[#FF2D2D] font-black w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2D2D] animate-pulse"></span>
            Profile Verified • {profile.degree} {profile.currentYear}
          </div>

          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-none">
            WELCOME BACK, <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#BEBEBE] to-[#FF2D2D]">{profile.fullName}</span>
          </h1>

          <p className="text-[#BEBEBE] text-xs md:text-sm max-w-xl leading-relaxed">
            Your personalized accelerator is fully synced to your goal of becoming a <span className="text-white font-bold">{profile.careerGoal}</span>. {insights.alertMsg}
          </p>
        </div>

        {/* Personalized Score card widget */}
        <div className="bg-[#111111] border border-white/5 rounded-xl p-4 flex flex-col gap-1 items-center justify-center text-center shrink-0 w-full md:w-44">
          <span className="text-[10px] font-mono text-[#BEBEBE] uppercase font-bold">ACCELERATOR INDEX</span>
          <span className="text-4xl font-black text-[#FF2D2D] tracking-tight">{Math.round((avgProgress + focusMetric + aptitudeMetric) / 3)}%</span>
          <span className="text-[9px] text-[#BEBEBE] font-mono">GLOBAL STANDING</span>
        </div>
      </div>

      {/* Bento Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column (col-span-8) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Dashboard Stats Panel */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#111111] border border-white/5 rounded-xl p-4 flex flex-col justify-between hover:border-white/10 transition-all">
              <span className="text-[9px] font-mono text-[#BEBEBE] uppercase">Overall Progress</span>
              <span className="text-2xl font-black text-white mt-1">{avgProgress}%</span>
              <div className="w-full bg-neutral-900 h-1 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: `${avgProgress}%` }}></div>
              </div>
            </div>

            <div className="bg-[#111111] border border-white/5 rounded-xl p-4 flex flex-col justify-between hover:border-white/10 transition-all">
              <span className="text-[9px] font-mono text-[#BEBEBE] uppercase">Active Streak</span>
              <div className="flex items-center gap-1.5 mt-1">
                <Flame className="w-5 h-5 text-red-500 fill-red-500/10 animate-bounce" />
                <span className="text-2xl font-black text-white">{streak} Days</span>
              </div>
              <span className="text-[9px] text-green-500 font-mono mt-1">▲ Multiplier active</span>
            </div>

            <div className="bg-[#111111] border border-white/5 rounded-xl p-4 flex flex-col justify-between hover:border-white/10 transition-all">
              <span className="text-[9px] font-mono text-[#BEBEBE] uppercase">Study Modules</span>
              <span className="text-2xl font-black text-white mt-1">{completedCount} / {totalCount}</span>
              <span className="text-[9px] text-[#BEBEBE] font-mono mt-1">Completed elements</span>
            </div>

            <div className="bg-[#111111] border border-white/5 rounded-xl p-4 flex flex-col justify-between hover:border-white/10 transition-all">
              <span className="text-[9px] font-mono text-[#BEBEBE] uppercase">Est. Hours Left</span>
              <span className="text-2xl font-black text-white mt-1">45.5 Hrs</span>
              <span className="text-[9px] text-[#BEBEBE] font-mono mt-1">High fidelity labs</span>
            </div>
          </div>

          {/* Today's Goal Focus Block */}
          <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 md:p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/5 blur-2xl"></div>
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#FF2D2D] animate-spin" />
                <span className="text-xs font-black uppercase tracking-wider text-white">Today's Focus Vector</span>
              </div>
              <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">RECOMMENDED</span>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-4">
              <div>
                <h3 className="text-lg font-black text-white uppercase">{insights.title}</h3>
                <p className="text-xs text-[#BEBEBE] mt-1 leading-relaxed max-w-lg">{insights.desc}</p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="flex flex-col text-right font-mono text-[10px]">
                  <span className="text-[#BEBEBE]">ESTIMATED TIME:</span>
                  <span className="text-white font-bold">{insights.time}</span>
                </div>
                <button 
                  onClick={() => onNavigate('modules')}
                  className="px-4 py-2 bg-white text-black text-xs font-black uppercase rounded hover:bg-[#BEBEBE] transition-all flex items-center gap-1.5"
                >
                  Launch Module <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* recommended Modules Grid */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-black uppercase tracking-widest text-[#BEBEBE] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#FF2D2D]" />
                Recommended Study Modules
              </h2>
              <button 
                onClick={() => onNavigate('modules')} 
                className="text-[10px] font-mono text-[#BEBEBE] hover:text-white uppercase flex items-center gap-1"
              >
                View All <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {modules.slice(0, 2).map((mod) => (
                <div 
                  key={mod.id} 
                  className="bg-[#111111] border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-red-500/20 transition-all relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 blur-xl group-hover:bg-[#FF2D2D]/5 transition-all"></div>
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase mb-2">
                      <span className="bg-white/5 px-2 py-0.5 rounded text-[#BEBEBE]">{mod.category}</span>
                      <span className="text-[#FF2D2D] font-bold">{mod.difficulty}</span>
                    </div>
                    <h3 className="text-sm font-black uppercase text-white group-hover:text-red-400 transition-colors leading-tight">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-[#BEBEBE] mt-1.5 leading-snug line-clamp-2">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-mono text-[#BEBEBE] uppercase">PROGRESS:</span>
                      <span className="text-xs font-bold font-mono text-white">{mod.progress}%</span>
                    </div>
                    <button 
                      onClick={() => onNavigate('modules')}
                      className="px-3 py-1.5 bg-neutral-900 border border-white/10 hover:border-white/20 rounded text-[10px] font-bold text-white uppercase transition-all"
                    >
                      Resume
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (col-span-4) - Sidebar Controls */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Daily Streak Logger Check-in */}
          <div className="bg-[#111111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE] flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#FF2D2D]" />
                Daily Check-in
              </span>
              <span className="text-[10px] font-mono text-green-500 font-bold">🔥 TIER 1 ACTIVE</span>
            </div>

            <p className="text-xs text-[#BEBEBE] leading-relaxed">
              Check in daily to lock in your streaks. Daily submissions prevent profile decay.
            </p>

            <button
              onClick={handleStreakLog}
              disabled={loggedToday}
              className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(255,45,45,0.15)] flex items-center justify-center gap-2 ${
                loggedToday 
                  ? 'bg-neutral-900 border border-white/5 text-neutral-500 cursor-default shadow-none' 
                  : 'bg-[#FF2D2D] hover:bg-[#E50914] text-white hover:scale-103'
              }`}
            >
              {loggedToday ? 'Streak Logged Successfully' : 'Log Today\'s Submissions'}
            </button>
          </div>

          {/* Interactive Readiness Slider matrix */}
          <div className="bg-[#111111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE] flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-[#FF2D2D]" />
                Manual Readiness Tuning
              </span>
              <span className="text-[10px] font-mono text-red-500 font-bold">SIMULATION</span>
            </div>

            <div className="flex flex-col gap-4">
              {/* Focus Metric Slider */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#BEBEBE]">Technical Focus</span>
                  <span className="text-red-400 font-mono font-bold">{focusMetric}%</span>
                </div>
                <input 
                  type="range" min="0" max="100" 
                  value={focusMetric} 
                  onChange={(e) => setFocusMetric(Number(e.target.value))}
                  className="w-full accent-[#FF2D2D] h-1 bg-white/5 rounded-lg cursor-pointer"
                />
              </div>

              {/* Aptitude Metric Slider */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#BEBEBE]">Aptitude Standing</span>
                  <span className="text-red-400 font-mono font-bold">{aptitudeMetric}%</span>
                </div>
                <input 
                  type="range" min="0" max="100" 
                  value={aptitudeMetric} 
                  onChange={(e) => setAptitudeMetric(Number(e.target.value))}
                  className="w-full accent-[#FF2D2D] h-1 bg-white/5 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            <div className="text-[9px] text-[#BEBEBE] leading-relaxed bg-black/40 p-2.5 rounded-lg border border-white/5 font-mono">
              PRO-TIP: Combine this manual modifier with completed study module percentages to dynamically tweak dashboard standings!
            </div>
          </div>

          {/* Test and Interview Fast Tracks */}
          <div className="bg-[#111111] border border-white/5 rounded-2xl p-5 flex flex-col gap-3">
            <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE]">Placement Fast-Tracks</span>
            
            <div 
              onClick={() => onNavigate('tests')}
              className="p-3 bg-black/40 border border-white/5 hover:border-red-500/20 rounded-xl flex items-center justify-between cursor-pointer transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-[#FF2D2D]" />
                <span className="text-xs font-bold uppercase text-white group-hover:text-red-400 transition-colors">Launch Test Center</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#BEBEBE] group-hover:text-white transition-colors" />
            </div>

            <div 
              onClick={() => onNavigate('interviews')}
              className="p-3 bg-black/40 border border-white/5 hover:border-red-500/20 rounded-xl flex items-center justify-between cursor-pointer transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-green-500 animate-pulse" />
                <span className="text-xs font-bold uppercase text-white group-hover:text-green-400 transition-colors">Mock Interview Prep</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#BEBEBE] group-hover:text-white transition-colors" />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
