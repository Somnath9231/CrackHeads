import React, { useState } from 'react';
import { 
  Sliders, 
  Bell, 
  ShieldCheck, 
  Lock, 
  Eye, 
  Languages, 
  HelpCircle,
  Activity,
  CheckCircle
} from 'lucide-react';

export default function Settings() {
  const [pushEnabled, setPushEnabled] = useState<boolean>(true);
  const [emailEnabled, setEmailEnabled] = useState<boolean>(false);
  const [weeklyReports, setWeeklyReports] = useState<boolean>(true);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');
  const [themeMode, setThemeMode] = useState<'Dark' | 'Cosmic Slate'>('Cosmic Slate');

  const languages = ['English', 'Spanish', 'Japanese', 'German', 'Hindi'];

  return (
    <div className="flex flex-col gap-6 animate-fade-in text-white font-sans">
      
      {/* Header Info */}
      <div className="border-b border-white/5 pb-4">
        <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-2">
          <Sliders className="w-6 h-6 text-[#FF2D2D]" />
          SETTINGS COCKPIT
        </h1>
        <p className="text-xs text-[#BEBEBE] mt-0.5">Configure notification loops, dark visual accents, and security telemetry logs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column Settings groups (col-span-8) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Theme selection block */}
          <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
            <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE] flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-[#FF2D2D]" />
              Visual Aesthetics
            </span>

            <div className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-xl">
              <div>
                <p className="text-xs font-bold uppercase text-white">Default Theme</p>
                <p className="text-[10px] text-[#BEBEBE] mt-0.5">CrackHeads utilizes a high-contrast luxury dark aesthetic by default.</p>
              </div>

              <div className="flex items-center gap-2 font-mono text-[10px]">
                <button
                  onClick={() => setThemeMode('Cosmic Slate')}
                  className={`px-3 py-1.5 rounded-lg border font-bold transition-all ${
                    themeMode === 'Cosmic Slate' 
                      ? 'bg-[#FF2D2D]/10 border-[#FF2D2D]/40 text-[#FF2D2D] shadow-[0_0_10px_rgba(255,45,45,0.1)]' 
                      : 'bg-black border-white/5 text-[#BEBEBE]'
                  }`}
                >
                  Cosmic Slate
                </button>
                <button
                  onClick={() => setThemeMode('Dark')}
                  className={`px-3 py-1.5 rounded-lg border font-bold transition-all ${
                    themeMode === 'Dark' 
                      ? 'bg-[#FF2D2D]/10 border-[#FF2D2D]/40 text-[#FF2D2D] shadow-[0_0_10px_rgba(255,45,45,0.1)]' 
                      : 'bg-black border-white/5 text-[#BEBEBE]'
                  }`}
                >
                  Absolute Black
                </button>
              </div>
            </div>
          </div>

          {/* Notifications config block */}
          <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
            <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE] flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-[#FF2D2D]" />
              PLACEMENT ALERTS & TELEMETRY
            </span>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-xl">
                <div>
                  <p className="text-xs font-bold uppercase text-white">Push Notifications</p>
                  <p className="text-[10px] text-[#BEBEBE] mt-0.5">Real-time alerts for system mocks, streak resets, and assessment checks.</p>
                </div>
                
                {/* Custom toggle button */}
                <button 
                  onClick={() => setPushEnabled(!pushEnabled)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${pushEnabled ? 'bg-[#FF2D2D]' : 'bg-neutral-800'}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ${pushEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-xl">
                <div>
                  <p className="text-xs font-bold uppercase text-white">Email Digest Reports</p>
                  <p className="text-[10px] text-[#BEBEBE] mt-0.5">Weekly score report summaries, streak stats, and high-yield recommendations.</p>
                </div>
                
                <button 
                  onClick={() => setEmailEnabled(!emailEnabled)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${emailEnabled ? 'bg-[#FF2D2D]' : 'bg-neutral-800'}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ${emailEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Language customization block */}
          <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
            <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE] flex items-center gap-1.5">
              <Languages className="w-4 h-4 text-[#FF2D2D]" />
              LOCALIZATION ACCENTS
            </span>

            <div className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-xl">
              <div>
                <p className="text-xs font-bold uppercase text-white">Preferred Language</p>
                <p className="text-[10px] text-[#BEBEBE] mt-0.5">Select localization mapping parameters.</p>
              </div>

              <div className="flex gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLanguage(lang)}
                    className={`px-3 py-1.5 rounded-lg border text-[10px] font-mono font-bold uppercase transition-all ${
                      selectedLanguage === lang 
                        ? 'bg-[#FF2D2D]/10 border-[#FF2D2D]/40 text-[#FF2D2D]' 
                        : 'bg-black border-white/5 text-[#BEBEBE] hover:border-white/10'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column Security Metrics (col-span-4) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
            <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#FF2D2D]" />
              Candidate Integrity Logs
            </span>

            <p className="text-xs text-[#BEBEBE] leading-relaxed">
              Your profile is registered as an active candidate. Any changes to security credentials require physical hardware keys or auth tokens.
            </p>

            <div className="flex flex-col gap-2 font-mono text-[9px] text-[#BEBEBE]">
              <div className="flex justify-between bg-black/40 p-2.5 rounded border border-white/5"><span>INTEGRITY SECURE:</span><span className="text-green-400 font-bold">YES</span></div>
              <div className="flex justify-between bg-black/40 p-2.5 rounded border border-white/5"><span>AUTH CLOUD:</span><span className="text-green-400 font-bold">READY</span></div>
              <div className="flex justify-between bg-black/40 p-2.5 rounded border border-white/5"><span>SECURITY PIN:</span><span className="text-white font-bold">CONNECTED</span></div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
