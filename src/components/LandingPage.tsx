import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Activity, 
  Layers, 
  Terminal, 
  Award, 
  Cpu, 
  ShieldCheck, 
  TrendingUp, 
  ChevronRight,
  Code,
  BookOpen,
  MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onStartOnboarding: () => void;
  onQuickLogin: () => void;
}

export default function LandingPage({ onStartOnboarding, onQuickLogin }: LandingPageProps) {
  const [activeTab, setActiveTab] = useState<'home' | 'careers' | 'about'>('home');

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col selection:bg-red-600 selection:text-white font-sans">
      
      {/* Ambient Red Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-red-600/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-red-900/10 blur-[160px] rounded-full pointer-events-none"></div>
      <div className="absolute top-[35%] left-[25%] w-[40%] h-[40%] bg-rose-950/5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Landing Header */}
      <header className="h-20 border-b border-white/5 backdrop-blur-md bg-black/40 flex items-center justify-between px-6 md:px-12 z-50 sticky top-0 shrink-0">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-9 h-9 bg-gradient-to-br from-[#FF2D2D] to-[#800000] rounded-sm flex items-center justify-center rotate-45 border border-white/10 shadow-[0_0_20px_rgba(255,45,45,0.25)]">
              <span className="text-white font-black text-xl -rotate-45">C</span>
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">
              Crack<span className="text-[#FF2D2D]">Heads</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-[#BEBEBE]">
            <button 
              onClick={() => setActiveTab('home')} 
              className={`hover:text-white transition-colors py-1 relative ${activeTab === 'home' ? 'text-white' : ''}`}
            >
              Home
              {activeTab === 'home' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF2D2D]" />}
            </button>
            <button 
              onClick={() => setActiveTab('careers')} 
              className={`hover:text-white transition-colors py-1 relative ${activeTab === 'careers' ? 'text-white' : ''}`}
            >
              Careers
              {activeTab === 'careers' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF2D2D]" />}
            </button>
            <button 
              onClick={() => setActiveTab('about')} 
              className={`hover:text-white transition-colors py-1 relative ${activeTab === 'about' ? 'text-white' : ''}`}
            >
              About
              {activeTab === 'about' && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF2D2D]" />}
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onQuickLogin}
            className="text-xs font-bold uppercase tracking-wider text-[#BEBEBE] hover:text-white transition-colors"
          >
            Sign In
          </button>
          <button 
            onClick={onStartOnboarding}
            className="px-5 py-2.5 bg-[#FF2D2D] text-white text-xs font-extrabold uppercase rounded-full hover:bg-[#E50914] transition-all shadow-[0_0_20px_rgba(255,45,45,0.3)] hover:scale-105"
          >
            Join Cohort
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 py-10 flex flex-col z-10 relative justify-center">
        
        {activeTab === 'home' && (
          <div className="flex flex-col gap-16">
            {/* Hero Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 flex flex-col gap-6 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest text-[#FF2D2D] font-black w-fit">
                  <span className="w-2 h-2 rounded-full bg-[#FF2D2D] animate-pulse"></span>
                  Next-Gen Career Accelerator
                </div>

                <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.9] uppercase">
                  CRACK YOUR <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#FF2D2D]">
                    CAREER PATHWAY.
                  </span>
                </h1>

                <p className="text-[#BEBEBE] text-base md:text-lg max-w-xl leading-relaxed">
                  The personalized ecosystem for elite placement prep, computer science core modules, and simulated technical rounds. Built for ambitious builders and engineers.
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-2">
                  <button 
                    onClick={onStartOnboarding}
                    className="px-8 py-4 bg-white text-black text-xs font-black uppercase rounded-lg hover:bg-[#BEBEBE] transition-all shadow-[0_4px_20px_rgba(255,255,255,0.15)] flex items-center gap-2"
                  >
                    Get Started <ArrowRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={onQuickLogin}
                    className="px-8 py-4 bg-[#111] border border-white/10 text-[#BEBEBE] hover:text-white hover:border-white/20 text-xs font-black uppercase rounded-lg transition-all"
                  >
                    Explore Dashboard Demo
                  </button>
                </div>
              </div>

              {/* Glowing High Density Showcase Card */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-red-600/10 blur-[100px] rounded-full pointer-events-none"></div>
                <div className="w-full bg-[#111111] border border-white/10 rounded-2xl p-6 relative overflow-hidden flex flex-col gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-[#FF2D2D]" />
                      <span className="text-xs font-mono font-bold text-[#BEBEBE]">COHORT STATUS LOG</span>
                    </div>
                    <span className="text-[9px] font-mono text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">ACTIVE</span>
                  </div>

                  {/* High density specs list */}
                  <div className="flex flex-col gap-3">
                    <div className="bg-[#151515] border border-white/5 p-4 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Code className="w-4 h-4 text-blue-400" />
                        <div>
                          <p className="text-[10px] text-[#BEBEBE] uppercase font-bold tracking-widest">Core Technical</p>
                          <p className="text-sm font-black uppercase">DSA & System Design</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#FF2D2D]">PHASE 1</span>
                    </div>

                    <div className="bg-[#151515] border border-white/5 p-4 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MessageSquare className="w-4 h-4 text-[#FF2D2D]" />
                        <div>
                          <p className="text-[10px] text-[#BEBEBE] uppercase font-bold tracking-widest">Dynamic Simulation</p>
                          <p className="text-sm font-black uppercase">Technical Mock Rounds</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#FF2D2D]">PHASE 2</span>
                    </div>

                    <div className="bg-[#151515] border border-white/5 p-4 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Award className="w-4 h-4 text-amber-400" />
                        <div>
                          <p className="text-[10px] text-[#BEBEBE] uppercase font-bold tracking-widest">Premium Verification</p>
                          <p className="text-sm font-black uppercase">Test Assessment Center</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#FF2D2D]">PHASE 3</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-[#BEBEBE] font-mono border-t border-white/5 pt-4">
                    <span>98.4% PLACEMENT COHORT</span>
                    <span>v2.1.0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Platform Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-[#0B0B0B] border border-white/5 rounded-2xl p-6 relative">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase text-[#BEBEBE]">Global Placements</span>
                <span className="text-3xl font-black text-white">98.4%</span>
                <span className="text-[9px] text-green-500 font-bold">▲ +12% this cohort</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase text-[#BEBEBE]">Mock Questions</span>
                <span className="text-3xl font-black text-white">1,500+</span>
                <span className="text-[9px] text-red-500 font-bold">High yield & targeted</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase text-[#BEBEBE]">Real-time Sandbox</span>
                <span className="text-3xl font-black text-white">20+</span>
                <span className="text-[9px] text-amber-500 font-bold">Standard core modules</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase text-[#BEBEBE]">Verification Accuracy</span>
                <span className="text-3xl font-black text-white">99.2%</span>
                <span className="text-[9px] text-blue-500 font-bold">Automated scoring matrix</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'careers' && (
          <div className="flex flex-col gap-8 text-center max-w-4xl mx-auto py-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest text-[#FF2D2D] font-black mx-auto">
              We are expanding
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
              JOIN THE CRACKHEADS FOUNDATION TEAM
            </h2>
            <p className="text-[#BEBEBE] text-sm md:text-base leading-relaxed">
              We are a team of educators, product designers, and distributed engineers passionate about building the absolute highest fidelity platform for the next generation of software architects.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 text-left">
              <div className="bg-[#111111] border border-white/5 p-6 rounded-2xl flex flex-col justify-between hover:border-red-500/30 transition-all group">
                <div>
                  <span className="text-[9px] font-mono text-[#FF2D2D] uppercase font-bold tracking-widest">REMOTE • FULL-TIME</span>
                  <h3 className="text-lg font-black uppercase mt-1">Founding Frontend Engineer</h3>
                  <p className="text-xs text-[#BEBEBE] mt-2">Craft beautiful user experiences, optimize complex rendering layouts, and maintain Framer Motion pipelines.</p>
                </div>
                <button onClick={onStartOnboarding} className="mt-6 flex items-center gap-2 text-xs font-bold text-white hover:text-[#FF2D2D] transition-colors">
                  Apply Now <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-[#111111] border border-white/5 p-6 rounded-2xl flex flex-col justify-between hover:border-red-500/30 transition-all group">
                <div>
                  <span className="text-[9px] font-mono text-[#FF2D2D] uppercase font-bold tracking-widest">REMOTE • HYBRID</span>
                  <h3 className="text-lg font-black uppercase mt-1">Curriculum Architect (DSA)</h3>
                  <p className="text-xs text-[#BEBEBE] mt-2">Design elite challenges, curate system design flowcharts, and compile dynamic learning algorithms.</p>
                </div>
                <button onClick={onStartOnboarding} className="mt-6 flex items-center gap-2 text-xs font-bold text-white hover:text-[#FF2D2D] transition-colors">
                  Apply Now <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-[#111111] border border-white/5 p-6 rounded-2xl flex flex-col justify-between hover:border-red-500/30 transition-all group">
                <div>
                  <span className="text-[9px] font-mono text-[#FF2D2D] uppercase font-bold tracking-widest">CONTRACT • PART-TIME</span>
                  <h3 className="text-lg font-black uppercase mt-1">Senior Technical Coach</h3>
                  <p className="text-xs text-[#BEBEBE] mt-2">Host live workshops, conduct high-yield mock interviews, and review architectural system designs.</p>
                </div>
                <button onClick={onStartOnboarding} className="mt-6 flex items-center gap-2 text-xs font-bold text-white hover:text-[#FF2D2D] transition-colors">
                  Apply Now <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="flex flex-col gap-10 text-center max-w-3xl mx-auto py-12">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
              CRAFTED FOR THE TOP 1%
            </h2>
            <p className="text-[#BEBEBE] text-sm md:text-base leading-relaxed text-left">
              At CrackHeads, we believe career preparation has become bloated, commoditized, and severely generic. Students deserve an elite portal that adapts to their current year, major, and unique career goals without the clutter.
            </p>
            <p className="text-[#BEBEBE] text-sm md:text-base leading-relaxed text-left">
              Founded in 2026, CrackHeads is designed like a highly responsive, modern engineering cockpit. Our dashboard changes dynamically according to your credentials to make sure you get targeted, high-yield practice modules, tests, and mock interview setups.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-12 mt-4 pt-6 border-t border-white/5">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-white">2026</span>
                <span className="text-[10px] font-mono text-[#BEBEBE] uppercase">FOUNDED</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-[#FF2D2D]">100K+</span>
                <span className="text-[10px] font-mono text-[#BEBEBE] uppercase">TARGET PLACEMENTS</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black text-white">0%</span>
                <span className="text-[10px] font-mono text-[#BEBEBE] uppercase">GENERIC CLUTTER</span>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer Bar */}
      <footer className="h-14 border-t border-white/5 bg-black px-6 sm:px-12 flex items-center justify-between shrink-0 text-[10px] font-mono text-[#BEBEBE]">
        <div>
          © {new Date().getFullYear()} CRACKHEADS FOUNDATION • "CRACK YOUR CAREER"
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span>PLATFORM STATUS: OPTIMAL</span>
        </div>
      </footer>

    </div>
  );
}
