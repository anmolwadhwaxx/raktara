import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Heart, 
  Calendar, 
  ShieldCheck, 
  PhoneCall, 
  ArrowRight, 
  Activity, 
  Clock, 
  Users, 
  Building2, 
  Sparkles,
  ChevronRight,
  Thermometer,
  Layers,
  AlertTriangle,
  Truck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { ELIGIBILITY_QUESTIONS } from '../data/eligibilityQuestions';
import { HumanBodyGauge } from '../components/HumanBodyGauge';
import { BLOOD_GROUPS, BLOOD_COMPONENTS } from '../data/statesAndDistricts';

export const HomePage = ({ 
  setCurrentView, 
  onOpenEmergencyModal, 
  onOpenCompatibilityModal, 
  onOpenTracker 
}) => {
  const { t, lang } = useLanguage();
  const { camps, bookedSlots, bookSlotForDrive, emergencyRequests } = useAuth();

  // Eligibility Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQ = ELIGIBILITY_QUESTIONS[currentQuestionIndex];

  const handleAnswer = (val) => {
    const updatedAnswers = {
      ...answers,
      [currentQ.id]: val
    };
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < ELIGIBILITY_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setQuizCompleted(false);
  };

  const answeredCount = Object.keys(answers).length;
  let disqualified = false;
  let positiveScore = 0;

  ELIGIBILITY_QUESTIONS.forEach(q => {
    if (answers[q.id] !== undefined) {
      if (answers[q.id] === q.disqualifyingIf) {
        disqualified = true;
      } else {
        positiveScore += 1;
      }
    }
  });

  const percentage = Math.round((positiveScore / ELIGIBILITY_QUESTIONS.length) * 100);
  const isEligible = !disqualified && (answeredCount === 0 || percentage > 50);

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/60 via-white to-slate-50 pt-10 pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Column */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-100/80 text-raktara-900 border border-rose-200 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-raktara-700 animate-pulse"></span>
                <span>{t.hero.tag}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] font-display">
                {lang === 'hi' ? (
                  <>भारत भर में <span className="text-raktara-700 underline decoration-rose-300 decoration-wavy">रियल-टाइम रक्त आपूर्ति</span> एवं त्वरित आपातकालीन प्रेषण</>
                ) : (
                  <>Real-Time Blood Supply & <span className="text-raktara-700 underline decoration-rose-300 decoration-wavy">Rapid Emergency Dispatch</span> Across India</>
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {t.hero.subheadline}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setCurrentView('directory')}
                  className="px-6 py-3.5 rounded-2xl bg-raktara-700 hover:bg-raktara-800 text-white font-bold text-sm shadow-glow-ruby flex items-center gap-2 transition-all transform active:scale-95"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.hero.ctaSearch}</span>
                </button>

                <button
                  onClick={() => setCurrentView('camps')}
                  className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-bold text-sm border border-slate-300 shadow-sm flex items-center gap-2 transition-all"
                >
                  <Calendar className="w-4 h-4 text-raktara-700" />
                  <span>{t.hero.ctaSchedule}</span>
                </button>
              </div>

              {/* Component Types Quick Selector */}
              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Transfusion Components Monitored:
                  </span>
                  <button
                    onClick={onOpenCompatibilityModal}
                    className="text-xs font-bold text-raktara-700 hover:underline flex items-center gap-1"
                  >
                    Antigen Cross-Matching &rarr;
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(BLOOD_COMPONENTS).map(([key, item]) => (
                    <button
                      key={key}
                      onClick={() => setCurrentView('directory')}
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-slate-800 text-xs font-bold border border-slate-200 hover:border-rose-300 transition-all shadow-sm flex items-center gap-1.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                      <span>{item.short}</span>
                      <span className="text-[10px] text-slate-400 font-mono">({item.temp})</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Hero Column: Emergency Requisition Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-gradient-to-br from-obsidian-900 via-obsidian-850 to-raktara-950 p-7 text-white shadow-2xl border border-obsidian-700 overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-rose-600/20 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-600 text-white shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                      ICU Priority Dispatch
                    </span>
                    <span className="text-xs text-rose-300 font-mono">Telemetry Active</span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-black tracking-tight text-white font-display">
                      {t.hero.emergencyCardTitle}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {t.hero.emergencyCardSub}
                    </p>
                  </div>

                  {/* Active Requisition Telemetry Snapshot */}
                  <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-300">Live Active Requisitions:</span>
                      <span className="font-mono font-bold text-rose-300">{emergencyRequests.length} Transits Underway</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-2 border-t border-white/10">
                      <span>Avg. Match: <strong className="text-white">4.2 mins</strong></span>
                      <span>Cold Chain: <strong className="text-emerald-400">2.8°C Monitored</strong></span>
                    </div>

                    <button
                      onClick={() => onOpenTracker()}
                      className="w-full py-2 px-3 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 text-cyan-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-cyan-800 transition-colors"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Track Active Transit Timeline &rarr;</span>
                    </button>
                  </div>

                  {/* Action */}
                  <button
                    onClick={onOpenEmergencyModal}
                    className="w-full py-3.5 px-4 rounded-2xl bg-raktara-700 hover:bg-raktara-800 text-white font-black text-sm shadow-glow-ruby flex items-center justify-center gap-2 transition-all transform active:scale-98"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>{t.hero.requestBloodBtn}</span>
                  </button>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span>Direct Hospital Requisition</span>
                    <span>No commercial charges</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Live National Metrics Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-obsidian-900 text-white shadow-2xl border border-obsidian-700">
          <div className="p-4 border-r border-obsidian-700 last:border-0 text-center sm:text-left">
            <div className="text-3xl sm:text-4xl font-black text-rose-400 tracking-tight font-mono">
              {t.metrics.activeDonors}
            </div>
            <div className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              {t.metrics.activeDonorsLabel}
            </div>
          </div>

          <div className="p-4 border-r border-obsidian-700 last:border-0 text-center sm:text-left">
            <div className="text-3xl sm:text-4xl font-black text-white tracking-tight font-mono">
              {t.metrics.trackedCenters}
            </div>
            <div className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              {t.metrics.trackedCentersLabel}
            </div>
          </div>

          <div className="p-4 border-r border-obsidian-700 last:border-0 text-center sm:text-left">
            <div className="text-3xl sm:text-4xl font-black text-cyan-400 tracking-tight font-mono">
              {t.metrics.drivesOrganized}
            </div>
            <div className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              {t.metrics.drivesOrganizedLabel}
            </div>
          </div>

          <div className="p-4 text-center sm:text-left">
            <div className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight font-mono">
              {t.metrics.dispatchTime}
            </div>
            <div className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              {t.metrics.dispatchTimeLabel}
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Donor Readiness Screening Section */}
      <section id="eligibility" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-10">
          
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-900">
              <Activity className="w-3.5 h-3.5 text-raktara-700" />
              <span>National Transfusion Medicine Criteria</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              {t.eligibility.title}
            </h2>
            <p className="text-sm text-slate-600">
              {t.eligibility.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* SVG Anatomy Gauge */}
            <div className="lg:col-span-5 flex justify-center">
              <HumanBodyGauge
                percentage={percentage}
                isEligible={isEligible}
                totalAnswered={answeredCount}
                totalQuestions={ELIGIBILITY_QUESTIONS.length}
              />
            </div>

            {/* Stepper Questions / Completed State */}
            <div className="lg:col-span-7">
              {quizCompleted ? (
                <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 text-center space-y-5 animate-in fade-in">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${
                    isEligible ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {isEligible ? <ShieldCheck className="w-10 h-10" /> : <AlertTriangle className="w-10 h-10" />}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      {isEligible ? t.eligibility.eligibleHeading : t.eligibility.ineligibleHeading}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
                      {isEligible ? t.eligibility.eligibleBody : "Based on your clinical screening responses, a temporary deferral period is recommended before your next donation to ensure donor safety."}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {isEligible ? (
                      <>
                        <button
                          onClick={() => setCurrentView('register')}
                          className="px-6 py-3 rounded-2xl bg-raktara-700 text-white font-bold text-xs shadow-md shadow-rose-900/20 hover:bg-raktara-800 transition-all"
                        >
                          {t.eligibility.registerPassportCta}
                        </button>
                        <button
                          onClick={() => setCurrentView('camps')}
                          className="px-6 py-3 rounded-2xl bg-white border border-slate-300 text-slate-800 font-bold text-xs hover:bg-slate-100 transition-all"
                        >
                          {t.eligibility.bookSlotCta}
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={handleRestartQuiz}
                        className="px-6 py-3 rounded-2xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all"
                      >
                        {t.eligibility.restart}
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Step counter */}
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span className="text-raktara-700 font-bold">
                      {t.eligibility.questionOf} {currentQuestionIndex + 1} {t.eligibility.of} {ELIGIBILITY_QUESTIONS.length}
                    </span>
                    <span className="bg-slate-100 px-2.5 py-1 rounded-full text-[11px] text-slate-600 font-mono">
                      {currentQ.category}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-raktara-700 transition-all duration-300"
                      style={{ width: `${((currentQuestionIndex + 1) / ELIGIBILITY_QUESTIONS.length) * 100}%` }}
                    />
                  </div>

                  {/* Question details */}
                  <div className="p-6 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-2">
                    <div className="text-xs font-bold text-raktara-700 uppercase tracking-wider font-mono">
                      {currentQ.title}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                      {currentQ.question}
                    </h3>
                    <p className="text-xs text-slate-500 pt-1">
                      {currentQ.helper}
                    </p>
                  </div>

                  {/* Yes / No buttons */}
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => handleAnswer('yes')}
                      className="py-4 px-6 rounded-2xl border-2 border-slate-200 hover:border-raktara-700 hover:bg-rose-50/60 font-black text-slate-800 hover:text-raktara-700 transition-all text-base shadow-sm active:scale-95"
                    >
                      {t.eligibility.yes}
                    </button>
                    <button
                      onClick={() => handleAnswer('no')}
                      className="py-4 px-6 rounded-2xl border-2 border-slate-200 hover:border-slate-800 hover:bg-slate-50 font-black text-slate-800 hover:text-slate-900 transition-all text-base shadow-sm active:scale-95"
                    >
                      {t.eligibility.no}
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      disabled={currentQuestionIndex === 0}
                      onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800 disabled:opacity-30 disabled:pointer-events-none"
                    >
                      &larr; {t.eligibility.prev}
                    </button>
                    <button
                      onClick={handleRestartQuiz}
                      className="text-xs font-semibold text-rose-700 hover:underline"
                    >
                      {t.eligibility.restart}
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* Community Drives Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-900 mb-2">
              <Calendar className="w-3.5 h-3.5 text-raktara-700" />
              <span>Drive Slot Allocation</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight font-display">
              {t.drives.title}
            </h2>
          </div>
          <button
            onClick={() => setCurrentView('camps')}
            className="text-xs font-bold text-raktara-700 hover:text-raktara-800 flex items-center gap-1 group"
          >
            <span>Explore All Drives & Book 30-Min Slots</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {camps.slice(0, 3).map((camp) => (
            <div 
              key={camp.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-raktara-700">
                    {camp.date}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 font-mono">
                    {camp.city}, {camp.state}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {camp.title}
                </h3>

                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{camp.organization}</span>
                </p>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-1 text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{camp.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{camp.venue}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="text-xs">
                  <div className="font-bold text-slate-900 font-mono">{camp.registeredDonors}</div>
                  <div className="text-[10px] text-slate-400">Slots Reserved</div>
                </div>

                <button
                  onClick={() => setCurrentView('camps')}
                  className="py-2.5 px-4 rounded-xl text-xs font-bold bg-raktara-700 hover:bg-raktara-800 text-white shadow-sm transition-all"
                >
                  View 30-Min Slots &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
