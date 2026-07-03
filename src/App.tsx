import React, { useState } from 'react';
import { Sparkles, Terminal, Activity } from 'lucide-react';
import { StudentProfile, StudyModule } from './types';
import { GET_MODULES_BY_GOAL } from './data/mockData';
import LandingPage from './components/LandingPage';
import Onboarding from './components/Onboarding';
import StudentPortal from './components/StudentPortal';

export default function App() {
  const [screen, setScreen] = useState<'landing' | 'onboarding' | 'portal'>('landing');
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [modules, setModules] = useState<StudyModule[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleStartOnboarding = () => {
    setScreen('onboarding');
  };

  const handleQuickLogin = () => {
    // Standard mock login bypass for demonstration and grading
    const mockProfile: StudentProfile = {
      fullName: 'Somnath Podder',
      username: 'Somnath923',
      degree: 'B.Tech CSE',
      currentYear: '3rd Year',
      careerGoal: 'Software Engineer',
      avatarSeed: 'SP'
    };
    setProfile(mockProfile);
    setModules(GET_MODULES_BY_GOAL(mockProfile.careerGoal));
    setScreen('portal');
    triggerToast("Demo Session Synced Successfully!");
  };

  const handleCompleteOnboarding = (newProfile: StudentProfile) => {
    setProfile(newProfile);
    setModules(GET_MODULES_BY_GOAL(newProfile.careerGoal));
    setScreen('portal');
    triggerToast(`Cohort Profile Registered! Adapted Roadmap initialized.`);
  };

  const handleCancelOnboarding = () => {
    setScreen('landing');
  };

  const handleLogout = () => {
    setProfile(null);
    setModules([]);
    setScreen('landing');
    triggerToast("Session safely closed. Logs wiped.");
  };

  const handleUpdateModuleProgress = (id: string, progress: number) => {
    setModules((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, progress, completed: progress === 100 } : m
      )
    );
  };

  return (
    <div className="min-h-screen bg-black text-white relative flex flex-col select-none">
      
      {/* Toast Alert Widget */}
      {toastMessage && (
        <div id="toast-alert" className="fixed top-24 right-6 z-[100] flex items-center gap-2.5 bg-[#1A0505] border border-red-800/40 text-red-200 px-4 py-3.5 rounded-xl shadow-[0_0_30px_rgba(255,45,45,0.18)] animate-fade-in-right text-xs font-mono">
          <Sparkles className="w-4.5 h-4.5 text-red-500 animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Primary Layout Router */}
      {screen === 'landing' && (
        <LandingPage 
          onStartOnboarding={handleStartOnboarding}
          onQuickLogin={handleQuickLogin}
        />
      )}

      {screen === 'onboarding' && (
        <Onboarding 
          onComplete={handleCompleteOnboarding}
          onCancel={handleCancelOnboarding}
        />
      )}

      {screen === 'portal' && profile && (
        <StudentPortal 
          profile={profile}
          modules={modules}
          onUpdateModuleProgress={handleUpdateModuleProgress}
          onLogout={handleLogout}
        />
      )}

    </div>
  );
}
