import React, { useState, useEffect, useRef } from 'react';
import { 
  Award, 
  Clock, 
  CheckCircle, 
  ArrowLeft, 
  ArrowRight, 
  Activity, 
  HelpCircle,
  TrendingUp,
  AlertCircle,
  FileText,
  RotateCcw
} from 'lucide-react';
import { MOCK_TEST_QUESTIONS } from '../data/mockData';

export default function TestCenter() {
  const [testActive, setTestActive] = useState<boolean>(false);
  const [testSubmitted, setTestSubmitted] = useState<boolean>(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState<number>(1200); // 20 minutes in seconds

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (testActive && timeLeft > 0 && !testSubmitted) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [testActive, testSubmitted]);

  const startTest = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setTimeLeft(1200);
    setTestSubmitted(false);
    setTestActive(true);
  };

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optionIndex
    }));
  };

  const handleAutoSubmit = () => {
    setTestSubmitted(true);
    setTestActive(false);
  };

  const handleSubmit = () => {
    if (confirm("Are you sure you want to submit your assessment code metrics?")) {
      handleAutoSubmit();
    }
  };

  const resetTest = () => {
    setTestActive(false);
    setTestSubmitted(false);
    setAnswers({});
    setCurrentQuestionIndex(0);
  };

  // Calculations for score results
  const totalQuestions = MOCK_TEST_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  
  const calculateResults = () => {
    let correct = 0;
    let wrong = 0;
    const incorrectCategories: string[] = [];
    const correctCategories: string[] = [];

    MOCK_TEST_QUESTIONS.forEach((q, idx) => {
      const userAnswer = answers[idx];
      if (userAnswer !== undefined) {
        if (userAnswer === q.correctIndex) {
          correct++;
          correctCategories.push(q.question.includes('CAP') || q.question.includes('consistent') ? 'Distributed Systems' : 'Core Data Structures');
        } else {
          wrong++;
          incorrectCategories.push(q.question.includes('CAP') || q.question.includes('consistent') ? 'Distributed Systems' : 'Core Data Structures');
        }
      } else {
        wrong++; // Unanswered is marked wrong
        incorrectCategories.push('Fundamentals');
      }
    });

    const accuracy = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;

    return { correct, wrong, accuracy, incorrectCategories, correctCategories };
  };

  const results = calculateResults();

  // Helper function to format seconds to MM:SS
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remains = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remains.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in text-white">
      
      {/* Test Center Landing Welcome state */}
      {!testActive && !testSubmitted && (
        <div className="bg-[#111] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[35%] h-[35%] bg-[#FF2D2D]/5 blur-[90px] rounded-full pointer-events-none"></div>
          
          <div className="flex-1 flex flex-col gap-4 text-left">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-red-600/10 border border-red-500/20 text-[9px] uppercase tracking-widest text-[#FF2D2D] font-black w-fit">
              Placement readiness check
            </div>
            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-none">
              Assessment Test Center
            </h1>
            <p className="text-xs md:text-sm text-[#BEBEBE] max-w-xl leading-relaxed">
              Verify your logical, mathematical, and architectural prowess in a structured, timed evaluation. Our system randomizes vectors to simulate real corporate placement standards.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-black/40 p-4 rounded-xl border border-white/5 font-mono text-[11px] mt-2">
              <div className="flex flex-col"><span className="text-[#BEBEBE]">DURATION:</span><span className="text-white font-bold">20 Minutes</span></div>
              <div className="flex flex-col"><span className="text-[#BEBEBE]">TOTAL Qs:</span><span className="text-white font-bold">10 High Yield Questions</span></div>
              <div className="flex flex-col"><span className="text-[#BEBEBE]">MINIMUM ACCURACY:</span><span className="text-red-400 font-bold">70%</span></div>
            </div>

            <button
              onClick={startTest}
              className="mt-4 px-6 py-3 bg-[#FF2D2D] text-white text-xs font-black uppercase rounded-lg hover:bg-[#E50914] transition-all w-fit shadow-[0_0_20px_rgba(255,45,45,0.2)]"
            >
              Launch Assessment Engine
            </button>
          </div>

          <div className="w-full md:w-80 bg-neutral-950 border border-white/5 p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 blur-xl"></div>
            <span className="text-[10px] font-mono text-[#808080] uppercase">VERIFIED STATS</span>
            <div className="text-base font-black uppercase">Standard Score Matrix</div>
            
            <div className="flex flex-col gap-2 font-mono text-[10px]">
              <div className="flex justify-between bg-white/5 px-3 py-1.5 rounded text-[#BEBEBE]"><span>Difficulty:</span><span className="text-white">Medium-Hard</span></div>
              <div className="flex justify-between bg-white/5 px-3 py-1.5 rounded text-[#BEBEBE]"><span>Scoring:</span><span className="text-white">+10 Correct / -0.25 Incorrect</span></div>
              <div className="flex justify-between bg-white/5 px-3 py-1.5 rounded text-[#BEBEBE]"><span>Re-try:</span><span className="text-white">Unlimited cooldown</span></div>
            </div>
          </div>
        </div>
      )}

      {/* Test Active Mode Workspace */}
      {testActive && !testSubmitted && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Question workspace (col-span-8) */}
          <div className="lg:col-span-8 bg-[#111] border border-white/10 rounded-2xl p-5 md:p-6 flex flex-col justify-between min-h-[460px]">
            
            {/* Header Details */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#FF2D2D]" />
                <span className="text-xs font-mono font-bold text-[#BEBEBE]">QUESTION {currentQuestionIndex + 1} OF {totalQuestions}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#FF2D2D]/10 border border-[#FF2D2D]/20 text-[#FF2D2D] px-3 py-1.5 rounded-lg text-xs font-mono font-bold">
                <Clock className="w-3.5 h-3.5 animate-pulse" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            </div>

            {/* Question Prompt */}
            <div className="flex-1 flex flex-col gap-5 justify-center py-4">
              <p className="text-base md:text-lg font-bold text-white uppercase leading-snug">
                {MOCK_TEST_QUESTIONS[currentQuestionIndex].question}
              </p>

              {/* Options selection sequence */}
              <div className="flex flex-col gap-3">
                {MOCK_TEST_QUESTIONS[currentQuestionIndex].options.map((option, idx) => {
                  const isSelected = answers[currentQuestionIndex] === idx;

                  return (
                    <button
                      key={idx}
                      id={`opt-btn-${currentQuestionIndex}-${idx}`}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full p-4 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${
                        isSelected 
                          ? 'bg-[#2E0505] border-red-500/40 text-red-200' 
                          : 'bg-black border-white/5 text-[#BEBEBE] hover:bg-neutral-950 hover:border-white/10'
                      }`}
                    >
                      <span>{option}</span>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? 'border-[#FF2D2D]' : 'border-neutral-700'}`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-[#FF2D2D]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pagination Actions */}
            <div className="border-t border-white/5 pt-4 mt-4 flex items-center justify-between gap-4">
              <button
                onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentQuestionIndex === 0}
                className="flex items-center gap-1 px-3 py-2 bg-transparent border border-white/5 text-xs text-[#BEBEBE] rounded-lg hover:text-white transition-all uppercase font-bold disabled:opacity-30 disabled:hover:text-[#BEBEBE]"
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>

              {currentQuestionIndex < totalQuestions - 1 ? (
                <button
                  onClick={() => setCurrentQuestionIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
                  className="flex items-center gap-1 px-4 py-2 bg-neutral-900 border border-white/10 text-xs text-white rounded-lg hover:border-white/25 transition-all uppercase font-bold"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  id="submit-test-btn"
                  className="px-5 py-2.5 bg-[#FF2D2D] text-white text-xs font-black uppercase rounded-lg hover:bg-[#E50914] transition-all shadow-[0_0_15px_rgba(255,45,45,0.25)]"
                >
                  Submit Code Metrics
                </button>
              )}
            </div>

          </div>

          {/* Question navigator sidebar (col-span-4) */}
          <div className="lg:col-span-4 bg-[#111] border border-white/10 rounded-2xl p-5 flex flex-col gap-4">
            <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE]">Assesment Map</span>
            
            <div className="grid grid-cols-5 gap-2.5">
              {MOCK_TEST_QUESTIONS.map((_, idx) => {
                const isSelected = currentQuestionIndex === idx;
                const isAnswered = answers[idx] !== undefined;

                return (
                  <button
                    key={idx}
                    id={`nav-q-btn-${idx}`}
                    onClick={() => setCurrentQuestionIndex(idx)}
                    className={`w-10 h-10 rounded-lg text-xs font-mono font-black border transition-all ${
                      isSelected 
                        ? 'bg-[#FF2D2D] border-[#FF2D2D] text-white shadow-[0_0_10px_rgba(255,45,45,0.2)]' 
                        : isAnswered 
                        ? 'bg-[#153A1B]/40 border-green-800/30 text-green-300' 
                        : 'bg-black border-white/5 text-[#BEBEBE] hover:border-white/10'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-2 text-[10px] text-[#BEBEBE] font-mono">
              <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded bg-[#FF2D2D]" /><span>Current active question</span></div>
              <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded bg-[#153A1B]/40 border border-green-800/30" /><span>Answered questions</span></div>
              <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded bg-black border border-white/5" /><span>Un-answered questions</span></div>
            </div>
          </div>

        </div>
      )}

      {/* Result Report Page */}
      {testSubmitted && (
        <div className="flex flex-col gap-6 animate-fade-in">
          
          {/* Main Results card banner */}
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-green-500/5 blur-[90px] rounded-full pointer-events-none"></div>
            
            <div className="flex-1 text-left flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-[9px] uppercase tracking-widest text-green-400 font-black w-fit animate-pulse">
                Verification Compiled Successfully
              </div>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-none">
                VERIFICATION SCORE REPORT
              </h2>
              <p className="text-xs md:text-sm text-[#BEBEBE] max-w-xl leading-relaxed">
                Our dynamic assessment evaluation has quantified your logical limits. Check detailed performance metrics and strength maps down below.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-2">
                <button
                  onClick={startTest}
                  className="px-5 py-2.5 bg-[#FF2D2D] hover:bg-[#E50914] text-white text-xs font-black uppercase rounded-lg transition-all"
                >
                  Retry Evaluation
                </button>
                <button
                  onClick={resetTest}
                  className="px-5 py-2.5 bg-neutral-900 border border-white/5 text-[#BEBEBE] hover:text-white text-xs font-black uppercase rounded-lg transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" /> Reset Portal Status
                </button>
              </div>
            </div>

            {/* Circular Accuracy widget */}
            <div className="w-48 h-48 bg-neutral-950 border border-white/5 rounded-2xl p-5 flex flex-col items-center justify-center relative shrink-0">
              <div className="relative flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle cx="64" cy="64" r="54" stroke="rgba(255,255,255,0.04)" strokeWidth="6" fill="transparent" />
                  <circle cx="64" cy="64" r="54" stroke="#22C55E" strokeWidth="8" fill="transparent"
                    strokeDasharray={339.29}
                    strokeDashoffset={339.29 - (339.29 * results.accuracy) / 100}
                    className="transition-all duration-1000 ease-out"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-3xl font-black">{results.accuracy}%</span>
                  <p className="text-[8px] text-[#BEBEBE] tracking-widest uppercase font-bold">Accuracy Rating</p>
                </div>
              </div>
            </div>
          </div>

          {/* Performance analytical details bento */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Score statistics (col-1) */}
            <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
              <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE]">SCORE DETAILS</span>
              
              <div className="flex flex-col gap-2 font-mono text-[11px]">
                <div className="flex justify-between bg-white/5 px-3 py-2 rounded text-[#BEBEBE]"><span>Correct Vectors:</span><span className="text-green-400 font-bold">{results.correct}</span></div>
                <div className="flex justify-between bg-white/5 px-3 py-2 rounded text-[#BEBEBE]"><span>Incorrect Vectors:</span><span className="text-red-400 font-bold">{results.wrong}</span></div>
                <div className="flex justify-between bg-white/5 px-3 py-2 rounded text-[#BEBEBE]"><span>Un-answered:</span><span className="text-amber-400 font-bold">{totalQuestions - answeredCount}</span></div>
              </div>
            </div>

            {/* Strengths & Weaknesses (col-2) */}
            <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
              <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE]">PERFORMANCE RADAR</span>
              
              <div className="flex flex-col gap-2 text-xs">
                <div>
                  <p className="text-[9px] font-mono uppercase text-green-400 tracking-wider">PROVEN STRENGTHS:</p>
                  <p className="text-white font-bold mt-1">
                    {results.accuracy >= 70 ? 'High-scale algorithmic synchronization & logical partition safety' : 'Basic relational logic'}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-2.5">
                  <p className="text-[9px] font-mono uppercase text-red-400 tracking-wider">IDENTIFIED WEAKNESSES:</p>
                  <p className="text-[#BEBEBE] mt-1">
                    {results.accuracy < 100 ? 'Range queries, lazy segment propagation, and database locking states' : 'Optimal compliance verified'}
                  </p>
                </div>
              </div>
            </div>

            {/* AI Recommendation Accelerator (col-3) */}
            <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-red-600/5 blur-xl"></div>
              <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE] flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[#FF2D2D] animate-pulse" />
                AI Pathway Accelerator
              </span>

              <p className="text-xs text-[#BEBEBE] leading-relaxed">
                Based on your evaluation metrics, we recommend focusing on <span className="text-white font-bold">Distributed Systems Ring Hash Topologies</span> and <span className="text-white font-bold">Segment Tree structures</span> before launching corporate mock loops.
              </p>
            </div>

          </div>

          {/* List of answers overview */}
          <div className="bg-[#111] border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
            <span className="text-xs font-black uppercase tracking-wider text-[#BEBEBE]">COMPREHENSIVE VERIFICATION INDEX</span>

            <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-1">
              {MOCK_TEST_QUESTIONS.map((q, idx) => {
                const userAnswerIdx = answers[idx];
                const isCorrect = userAnswerIdx === q.correctIndex;

                return (
                  <div key={idx} className="p-4 bg-black/40 border border-white/5 rounded-xl flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-xs font-bold text-white uppercase">{idx + 1}. {q.question}</p>
                      <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${isCorrect ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                        {isCorrect ? 'Correct Vector' : 'Failed Vector'}
                      </span>
                    </div>

                    <div className="text-[11px] text-[#BEBEBE] flex flex-col gap-1.5 font-mono">
                      <div><span className="text-[#808080]">YOUR RESPONSE:</span> <span className={isCorrect ? 'text-green-400' : 'text-red-400'}>{userAnswerIdx !== undefined ? q.options[userAnswerIdx] : 'Unanswered'}</span></div>
                      {!isCorrect && <div><span className="text-[#808080]">EXPECTED RESPONSE:</span> <span className="text-green-400">{q.options[q.correctIndex]}</span></div>}
                      <p className="text-xs text-white leading-relaxed mt-1 bg-white/5 p-2 rounded border border-white/5"><span className="text-red-400 font-bold">EXPLANATION:</span> {q.explanation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
