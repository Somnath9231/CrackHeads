import React, { useState } from 'react';
import { 
  Sparkles, 
  Terminal, 
  Flame, 
  LayoutDashboard, 
  BookOpen, 
  Award, 
  Activity, 
  User, 
  Sliders, 
  LogOut,
  ChevronRight,
  Menu,
  X,
  Compass
} from 'lucide-react';
import { StudentProfile, StudyModule } from '../types';
import Dashboard from './Dashboard';
import StudyModules from './StudyModules';
import TestCenter from './TestCenter';
import InterviewRound from './InterviewRound';
import Profile from './Profile';
import Settings from './Settings';

interface StudentPortalProps {
  profile: StudentProfile;
  modules: StudyModule[];
  onUpdateModuleProgress: (id: string, progress: number) => void;
  onLogout: () => void;
}

export default function StudentPortal({ profile, modules, onUpdateModuleProgress, onLogout }: StudentPortalProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'modules' | 'tests' | 'interviews' | 'profile' | 'settings'>('dashboard');
  const [streak, setStreak] = useState<number>(3);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const sidebarItems = [
    { value: 'dashboard', label: 'Overview Cockpit', icon: LayoutDashboard },
    { value: 'modules', label: 'Study Modules', icon: BookOpen },
    { value: 'tests', label: 'Test Center', icon: Award },
    { value: 'interviews', label: 'Interview Prep', icon: Activity },
    { value: 'profile', label: 'Profile Dossier', icon: User },
    { value: 'settings', label: 'Settings', icon: Sliders }
  ];

  const handleIncrementStreak = () => {
    setStreak((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row font-sans relative overflow-x-hidden selection:bg-red-600 selection:text-white">
      
      {/* Dynamic Background glows */}
      <div className="absolute top-[-20%] left-[-20%] w-[50%] h-[50%] bg-[#FF2D2D]/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-[#E50914]/5 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Mobile Top Header */}
      <div className="md:hidden h-16 border-b border-white/5 bg-black/90 px-4 flex items-center justify-between sticky top-0 z-50 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-[#FF2D2D] to-red-950 rounded rotate-45 flex items-center justify-center">
            <span className="text-white font-black text-sm -rotate-45">C</span>
          </div>
          <span className="text-sm font-black uppercase tracking-tighter">CRACK<span className="text-[#FF2D2D]">HEADS</span></span>
        </div>

        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 text-[#BEBEBE] hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-md md:hidden pt-20 flex flex-col justify-between p-6 animate-fade-in">
          <div className="flex flex-col gap-3">
            {sidebarItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.value;

              return (
                <button
                  key={item.value}
                  id={`mobile-nav-${item.value}`}
                  onClick={() => {
                    setActiveTab(item.value as any);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl border text-xs font-bold font-mono transition-all uppercase text-left ${
                    isActive 
                      ? 'bg-[#FF2D2D]/10 border-[#FF2D2D]/30 text-[#FF2D2D]' 
                      : 'bg-transparent border-transparent text-[#BEBEBE]'
                  }`}
                >
                  <IconComp className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <button 
            onClick={onLogout}
            className="flex items-center justify-center gap-3 w-full py-3 border border-white/5 bg-neutral-900/40 rounded-xl text-xs font-bold text-red-400 font-mono uppercase mt-8"
          >
            <LogOut className="w-4 h-4" />
            <span>Abort Session</span>
          </button>
        </div>
      )}

      {/* Desktop Sidebar Panel */}
      <aside className="hidden md:flex w-64 border-r border-white/5 bg-[#080808]/40 backdrop-blur-lg flex-col justify-between p-6 shrink-0 h-screen sticky top-0">
        <div className="flex flex-col gap-8">
          
          {/* Main platform logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-[#FF2D2D] to-[#800000] rounded-sm flex items-center justify-center rotate-45 border border-white/10 shadow-[0_0_15px_rgba(255,45,45,0.2)]">
              <span className="text-white font-black text-sm -rotate-45">C</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black uppercase tracking-tight leading-none">CRACK<span className="text-[#FF2D2D]">HEADS</span></span>
              <span className="text-[8px] font-mono tracking-widest text-[#BEBEBE] mt-0.5">"CRACK YOUR CAREER"</span>
            </div>
          </div>

          {/* Nav items list */}
          <div className="flex flex-col gap-1.5">
            {sidebarItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.value;

              return (
                <button
                  key={item.value}
                  id={`nav-${item.value}`}
                  onClick={() => setActiveTab(item.value as any)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-bold transition-all uppercase text-left group ${
                    isActive 
                      ? 'bg-[#FF2D2D]/10 text-white font-extrabold border-l-2 border-[#FF2D2D] shadow-[inset_4px_0_15px_rgba(255,45,45,0.05)]' 
                      : 'text-[#BEBEBE] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComp className={`w-4 h-4 shrink-0 transition-colors ${isActive ? 'text-[#FF2D2D]' : 'text-neutral-500 group-hover:text-[#BEBEBE]'}`} />
                    <span className="font-mono text-[11px] tracking-wide">{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#FF2D2D]" />}
                </button>
              );
            })}
          </div>

        </div>

        {/* User Status Dossier box */}
        <div className="flex flex-col gap-4 border-t border-white/5 pt-4">
          <div className="flex items-center gap-2.5 bg-[#111111]/60 border border-white/5 p-3 rounded-xl relative overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-[#FF2D2D] flex items-center justify-center text-xs font-black text-white shrink-0 select-none">
              {profile.avatarSeed}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-black uppercase text-white truncate leading-tight">{profile.fullName}</span>
              <span className="text-[9px] font-mono text-[#BEBEBE] truncate">@{profile.username}</span>
            </div>
          </div>

          <button 
            onClick={onLogout}
            id="logout-btn"
            className="flex items-center justify-center gap-2 w-full py-2 bg-[#151515] hover:bg-[#201010] border border-white/5 text-[10px] font-mono text-[#BEBEBE] hover:text-red-400 rounded-lg transition-all uppercase font-bold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Abort Session</span>
          </button>
        </div>

      </aside>

      {/* Main Content Workspace viewport */}
      <main className="flex-1 px-4 md:px-10 py-6 md:py-8 max-w-6xl mx-auto w-full z-10 flex flex-col gap-6 overflow-y-auto">
        
        {/* Dynamic Section rendering */}
        {activeTab === 'dashboard' && (
          <Dashboard 
            profile={profile} 
            modules={modules} 
            onNavigate={(tab) => setActiveTab(tab)} 
            streak={streak} 
            onIncrementStreak={handleIncrementStreak} 
          />
        )}

        {activeTab === 'modules' && (
          <StudyModules 
            modules={modules} 
            onUpdateModuleProgress={onUpdateModuleProgress} 
          />
        )}

        {activeTab === 'tests' && (
          <TestCenter />
        )}

        {activeTab === 'interviews' && (
          <InterviewRound />
        )}

        {activeTab === 'profile' && (
          <Profile 
            profile={profile} 
            modules={modules} 
            streak={streak} 
          />
        )}

        {activeTab === 'settings' && (
          <Settings />
        )}

      </main>

    </div>
  );
}
