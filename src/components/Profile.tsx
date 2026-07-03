import React, { useState } from 'react';
import { 
  Sparkles, 
  Award, 
  Flame, 
  CheckCircle, 
  TrendingUp, 
  GraduationCap, 
  User, 
  Briefcase,
  Layers,
  Clock,
  ShieldAlert
} from 'lucide-react';
import { StudentProfile, StudyModule } from '../types';

interface ProfileProps {
  profile: StudentProfile;
  modules: StudyModule[];
  streak: number;
}

export default function Profile({ profile, modules, streak }: ProfileProps) {
  // Stats
  const completedCount = modules.filter(m => m.completed).length;
  const totalCount = modules.length;
  const avgProgress = totalCount > 0 
    ? Math.round(modules.reduce((acc, m) => acc + m.progress, 0) / totalCount)
    : 0;

  // Custom Achievements mock list
  const achievements = [
    {
      title: 'Foundational CS Core Completed',
      desc: 'Verify 100% completion in Database Management Systems module.',
      completed: true,
      badge: 'DBMS Veteran'
    },
    {
      title: '7-Day Cooldown Streak Lock',
      desc: 'Maintain a perfect check-in record for 7 consecutive loops.',
      completed: streak >= 7,
      badge: 'Consistent Master'
    },
    {
      title: 'Analytical Mastermind',
      desc: 'Score above 80% accuracy rating on active timed assessment center checks.',
      completed: false,
      badge: 'Elite Precision'
    }
  ];

  return (
    <div className="flex flex-col gap-6 animate-fade-in text-white font-sans">
      
      {/* Profile Card details */}
      <div className="bg-[#111] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/5 blur-[80px] pointer-events-none rounded-full"></div>
        
        {/* Dynamic Avatar box */}
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#FF2D2D] to-red-950 flex items-center justify-center text-3xl font-black text-white shadow-[0_0_25px_rgba(255,45,45,0.3)] shrink-0 select-none">
          {profile.avatarSeed}
        </div>

        <div className="flex-1 text-center md:text-left flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">{profile.fullName}</h2>
            <span className="text-[10px] font-mono font-bold bg-white/5 border border-white/10 px-2 py-0.5 rounded text-[#BEBEBE] uppercase">@{profile.username}</span>
          </div>

          <p className="text-xs text-[#BEBEBE] font-mono uppercase leading-tight flex items-center justify-center md:justify-start gap-1.5 flex-wrap">
            <GraduationCap className="w-3.5 h-3.5 text-[#FF2D2D]" />
            <span>{profile.degree}</span>
            <span className="text-neutral-700">•</span>
            <span>{profile.currentYear}</span>
            <span className="text-neutral-700">•</span>
            <Briefcase className="w-3.5 h-3.5 text-[#FF2D2D]" />
            <span>{profile.careerGoal}</span>
          </p>

          <p className="text-xs text-[#BEBEBE] mt-1 max-w-lg leading-relaxed">
            Registered candidate under the elite CrackHeads Placement Cohort. Profile status synchronized with live technical assessment modules.
          </p>
        </div>
      </div>

      {/* Bento breakdown metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Achievements Checklist */}
        <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
          <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE] flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#FF2D2D]" />
            COHORT ACHIEVEMENTS & BADGES
          </span>

          <div className="flex flex-col gap-3">
            {achievements.map((ach, idx) => (
              <div 
                key={idx} 
                className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                  ach.completed 
                    ? 'bg-[#153A1B]/15 border-green-800/20' 
                    : 'bg-black border-white/5 text-neutral-400'
                }`}
              >
                <div>
                  <h3 className={`text-xs font-bold uppercase ${ach.completed ? 'text-white' : 'text-neutral-500'}`}>{ach.title}</h3>
                  <p className="text-[10px] text-[#BEBEBE] mt-0.5">{ach.desc}</p>
                </div>
                
                {ach.completed ? (
                  <span className="text-[9px] font-mono font-bold bg-green-500/10 border border-green-500/20 text-green-400 px-2.5 py-1 rounded uppercase shrink-0">
                    {ach.badge}
                  </span>
                ) : (
                  <span className="text-[9px] font-mono font-bold bg-neutral-900 border border-white/5 text-neutral-600 px-2.5 py-1 rounded uppercase shrink-0">
                    Locked
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Readiness and Learning Metrics */}
        <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
          <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE] flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[#FF2D2D]" />
            HIGH FIDELITY METRICS REPORT
          </span>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#BEBEBE] uppercase">CURRICULUM SYLLABUS READINESS:</span>
                <span className="text-white font-bold">{avgProgress}%</span>
              </div>
              <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: `${avgProgress}%` }}></div>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#BEBEBE] uppercase">COHORT STREAK LOCK:</span>
                <span className="text-white font-bold">{streak} DAYS</span>
              </div>
              <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.min(100, (streak / 7) * 100)}%` }}></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-black/40 p-4 rounded-xl border border-white/5 mt-2 text-[10px] font-mono uppercase">
              <div className="flex flex-col"><span className="text-[#BEBEBE]">COHORT STATUS:</span><span className="text-green-400 font-bold">Optimal Standing</span></div>
              <div className="flex flex-col"><span className="text-[#BEBEBE]">COMPLETED LABS:</span><span className="text-white font-bold">{completedCount} Modules</span></div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
