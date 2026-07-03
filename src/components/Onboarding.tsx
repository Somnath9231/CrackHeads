import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  CheckCircle, 
  User, 
  Lock, 
  GraduationCap, 
  Briefcase, 
  Calendar,
  AlertCircle
} from 'lucide-react';
import { StudentProfile } from '../types';

interface OnboardingProps {
  onComplete: (profile: StudentProfile) => void;
  onCancel: () => void;
}

export default function Onboarding({ onComplete, onCancel }: OnboardingProps) {
  const [step, setStep] = useState<number>(1);
  const [fullName, setFullName] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [degree, setDegree] = useState<string>('');
  const [currentYear, setCurrentYear] = useState<string>('');
  const [careerGoal, setCareerGoal] = useState<string>('');
  const [error, setError] = useState<string>('');

  const degrees = [
    'BCA',
    'B.Tech CSE',
    'B.Tech IT',
    'B.Tech AIML',
    'B.Sc Computer Science',
    'MCA',
    'MBA',
    'BBA',
    'Other'
  ];

  const years = [
    '1st Year',
    '2nd Year',
    '3rd Year',
    '4th Year',
    'Final Year',
    'Graduate',
    'Working Professional'
  ];

  const careerGoals = [
    'Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'AI Engineer',
    'Machine Learning Engineer',
    'Data Scientist',
    'Data Analyst',
    'Cloud Engineer',
    'DevOps Engineer',
    'Cyber Security Engineer',
    'UI UX Designer',
    'Android Developer',
    'iOS Developer',
    'Game Developer',
    'Business Analyst',
    'Digital Marketing'
  ];

  // Helper password strength estimator
  const getPasswordStrength = () => {
    if (!password) return { label: 'Empty', color: 'bg-neutral-800', score: 0 };
    let score = 0;
    if (password.length >= 8) score += 25;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[0-9]/.test(password)) score += 25;
    if (/[^A-Za-z0-9]/.test(password)) score += 25;

    if (score <= 25) return { label: 'Weak', color: 'bg-red-500', score };
    if (score <= 50) return { label: 'Moderate', color: 'bg-amber-500', score };
    if (score <= 75) return { label: 'Strong', color: 'bg-green-400', score };
    return { label: 'Elite Level', color: 'bg-green-500', score };
  };

  const strength = getPasswordStrength();

  // Username validation helper
  const isUsernameValid = (val: string) => {
    const regex = /^[a-zA-Z0-9_]+$/;
    return regex.test(val) && !/\s/.test(val);
  };

  const handleNext = () => {
    setError('');

    if (step === 1) {
      if (!fullName.trim()) {
        setError('Please enter your full name to proceed.');
        return;
      }
      setStep(2);
    } 
    else if (step === 2) {
      if (!username.trim()) {
        setError('Please enter a username.');
        return;
      }
      if (!isUsernameValid(username)) {
        setError('Username must contain only letters, numbers, and no spaces.');
        return;
      }
      setStep(3);
    } 
    else if (step === 3) {
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      setStep(4);
    } 
    else if (step === 4) {
      if (!degree) {
        setError('Please select a degree option.');
        return;
      }
      setStep(5);
    } 
    else if (step === 5) {
      if (!currentYear) {
        setError('Please select your current year.');
        return;
      }
      setStep(6);
    } 
    else if (step === 6) {
      if (!careerGoal) {
        setError('Please select your career goal.');
        return;
      }
      setStep(7);
    } 
    else if (step === 7) {
      // Create random unique avatar seed from initials
      const seed = fullName.split(' ').map(n => n[0]).join('').toUpperCase();
      onComplete({
        fullName,
        username,
        degree,
        currentYear,
        careerGoal,
        avatarSeed: seed || 'CH'
      });
    }
  };

  const handleBack = () => {
    setError('');
    if (step > 1) {
      setStep(step - 1);
    } else {
      onCancel();
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
      
      {/* Background Ambience */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-red-600/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-red-900/10 blur-[160px] rounded-full pointer-events-none"></div>

      {/* Progress Stepper Bar */}
      <div className="w-full max-w-lg mb-8 z-10 flex items-center justify-between px-2">
        {Array.from({ length: 7 }).map((_, idx) => (
          <div key={idx} className="flex-1 flex items-center">
            <div 
              className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-mono font-bold border transition-all ${
                step > idx + 1 
                  ? 'bg-[#FF2D2D] border-[#FF2D2D] text-white' 
                  : step === idx + 1 
                  ? 'bg-black border-[#FF2D2D] text-[#FF2D2D] shadow-[0_0_15px_rgba(255,45,45,0.3)]' 
                  : 'bg-[#111111] border-white/5 text-[#BEBEBE]'
              }`}
            >
              {idx + 1}
            </div>
            {idx < 6 && (
              <div 
                className={`flex-1 h-[2px] mx-1 transition-all ${
                  step > idx + 1 ? 'bg-[#FF2D2D]' : 'bg-white/5'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Center Wizard Container */}
      <div className="w-full max-w-lg bg-[#111111] border border-white/10 rounded-2xl p-6 sm:p-8 relative overflow-hidden z-10 shadow-[0_25px_55px_rgba(0,0,0,0.9)]">
        
        {/* Step Indicator Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-[#FF2D2D] font-bold uppercase tracking-widest bg-red-600/10 px-2 py-0.5 rounded">
              STEP {step} OF 7
            </span>
            <span className="text-xs text-[#BEBEBE] font-bold uppercase">Onboarding Setup</span>
          </div>
          <button 
            onClick={onCancel}
            className="text-[10px] font-mono text-[#BEBEBE] hover:text-white uppercase font-bold"
          >
            Cancel
          </button>
        </div>

        {/* Input errors alert */}
        {error && (
          <div className="mb-5 bg-[#210909] border border-red-900/50 text-red-200 p-3 rounded-xl flex items-center gap-2 text-xs">
            <AlertCircle className="w-4 h-4 text-[#FF2D2D] shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Dynamic Step Content */}
        <div className="min-h-[220px] flex flex-col justify-center">
          
          {step === 1 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-red-600/10 flex items-center justify-center text-[#FF2D2D]">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight">What is your name?</h2>
                  <p className="text-xs text-[#BEBEBE]">Enter your real or professional full name.</p>
                </div>
              </div>
              <input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Somnath Podder"
                id="input-full-name"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-[#FF2D2D] font-mono"
              />
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-red-600/10 flex items-center justify-center text-[#FF2D2D]">
                  <User className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight">Create a unique Username</h2>
                  <p className="text-xs text-[#BEBEBE]">A combination of letters, numbers, with no spaces.</p>
                </div>
              </div>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. Somnath923"
                id="input-username"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-[#FF2D2D] font-mono"
              />
              <p className="text-[10px] text-[#BEBEBE] font-mono uppercase">
                EXAMPLES: <span className="text-white font-bold">CH_User01</span>, <span className="text-white font-bold">Developer007</span>
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-red-600/10 flex items-center justify-center text-[#FF2D2D]">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight">Secure your profile</h2>
                  <p className="text-xs text-[#BEBEBE]">Build a premium security credential.</p>
                </div>
              </div>

              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create Password"
                  id="input-password"
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-[#FF2D2D] font-mono pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-4 text-[#BEBEBE] hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <input 
                type={showPassword ? "text" : "password"} 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                id="input-confirm-password"
                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-[#FF2D2D] font-mono"
              />

              {/* Password strength widget */}
              {password && (
                <div className="flex flex-col gap-1.5 mt-1 bg-black/50 p-3 rounded-xl border border-white/5">
                  <div className="flex justify-between text-[10px] font-mono uppercase">
                    <span className="text-[#BEBEBE]">STRENGTH:</span>
                    <span className="text-white font-bold">{strength.label}</span>
                  </div>
                  <div className="w-full bg-neutral-800 h-1 rounded-full overflow-hidden">
                    <div className={`h-full ${strength.color} transition-all duration-300`} style={{ width: `${strength.score}%` }}></div>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-red-600/10 flex items-center justify-center text-[#FF2D2D]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight">Select your degree</h2>
                  <p className="text-xs text-[#BEBEBE]">Your academic pathway customization.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 max-h-[180px] overflow-y-auto pr-1">
                {degrees.map((deg) => (
                  <button
                    key={deg}
                    type="button"
                    id={`deg-btn-${deg}`}
                    onClick={() => {
                      setDegree(deg);
                      setError('');
                    }}
                    className={`p-3 rounded-xl border text-xs font-bold font-mono uppercase text-left transition-all ${
                      degree === deg 
                        ? 'bg-[#2E0505] border-red-500/40 text-red-400' 
                        : 'bg-black border-white/5 text-[#BEBEBE] hover:border-white/15'
                    }`}
                  >
                    {deg}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-red-600/10 flex items-center justify-center text-[#FF2D2D]">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight">Select current year</h2>
                  <p className="text-xs text-[#BEBEBE]">Our calendar tracks your placement timeline.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[180px] overflow-y-auto pr-1">
                {years.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    id={`year-btn-${yr}`}
                    onClick={() => {
                      setCurrentYear(yr);
                      setError('');
                    }}
                    className={`p-3 rounded-xl border text-xs font-bold font-mono uppercase text-left transition-all ${
                      currentYear === yr 
                        ? 'bg-[#2E0505] border-red-500/40 text-red-400' 
                        : 'bg-black border-white/5 text-[#BEBEBE] hover:border-white/15'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-red-600/10 flex items-center justify-center text-[#FF2D2D]">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight">Choose career goal</h2>
                  <p className="text-xs text-[#BEBEBE]">Your entire curriculum dynamically adapts to this choice.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 max-h-[180px] overflow-y-auto pr-1">
                {careerGoals.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    id={`goal-btn-${goal}`}
                    onClick={() => {
                      setCareerGoal(goal);
                      setError('');
                    }}
                    className={`p-3 rounded-xl border text-[10px] font-bold font-mono uppercase text-left transition-all leading-tight ${
                      careerGoal === goal 
                        ? 'bg-[#2E0505] border-red-500/40 text-red-400 animate-pulse' 
                        : 'bg-black border-white/5 text-[#BEBEBE] hover:border-white/15'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="flex flex-col items-center justify-center text-center gap-5">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF2D2D] to-red-950 flex items-center justify-center text-white shadow-[0_0_25px_rgba(255,45,45,0.4)] animate-bounce">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tight">YOU ARE READY.</h2>
                <p className="text-xs text-[#BEBEBE] max-w-sm mt-1">
                  We have fully compiled your personalized profile and adapted study roadmaps. Enter your portal to begin high-density acceleration.
                </p>
              </div>

              <div className="bg-black/50 border border-white/5 p-4 rounded-2xl w-full text-left flex flex-col gap-1 text-xs font-mono">
                <div className="flex justify-between"><span className="text-[#BEBEBE]">NAME:</span><span className="text-white font-bold">{fullName}</span></div>
                <div className="flex justify-between"><span className="text-[#BEBEBE]">USERNAME:</span><span className="text-red-400 font-bold">{username}</span></div>
                <div className="flex justify-between"><span className="text-[#BEBEBE]">DEGREE / YEAR:</span><span className="text-white font-bold">{degree} • {currentYear}</span></div>
                <div className="flex justify-between"><span className="text-[#BEBEBE]">GOAL:</span><span className="text-white font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-amber-300 font-black uppercase">{careerGoal}</span></div>
              </div>
            </div>
          )}

        </div>

        {/* Footprint Actions */}
        <div className="flex items-center justify-between border-t border-white/5 pt-5 mt-6 gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-transparent border border-white/5 rounded-xl text-xs font-bold text-[#BEBEBE] hover:text-white transition-all uppercase"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <button
            type="button"
            onClick={handleNext}
            id="onboarding-next-btn"
            className="flex items-center gap-1.5 px-5 py-2.5 bg-[#FF2D2D] text-white rounded-xl text-xs font-extrabold uppercase hover:bg-[#E50914] transition-all"
          >
            {step === 7 ? 'Enter Portal' : 'Next'} <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
