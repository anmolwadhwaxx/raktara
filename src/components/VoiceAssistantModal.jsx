import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  X, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  Calendar, 
  ArrowRight,
  Radio,
  Activity,
  CornerDownRight,
  RotateCcw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BLOOD_GROUPS, BLOOD_COMPONENTS } from '../data/statesAndDistricts';

export const VoiceAssistantModal = ({ 
  isOpen, 
  onClose, 
  setCurrentView, 
  onOpenEmergencyModal, 
  onOpenTracker, 
  onOpenCompatibilityModal 
}) => {
  const { addEmergencyRequest } = useAuth();
  
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [speechLanguage, setSpeechLanguage] = useState('en-IN'); // en-IN or hi-IN
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [extractedData, setExtractedData] = useState(null);
  const [isActionExecuted, setIsActionExecuted] = useState(false);

  const recognitionRef = useRef(null);

  // Suggested Voice Commands for 1-Click Simulation or Guidance
  const SAMPLE_COMMANDS = [
    {
      label: "Urgent O- Negative Blood at AIIMS",
      query: "Emergency: Need 2 units of O negative blood at AIIMS Trauma Center urgently",
      lang: "en-IN"
    },
    {
      label: "Find Platelets in Central Delhi",
      query: "Show available B positive platelets near Central Delhi",
      lang: "en-IN"
    },
    {
      label: "आपातकालीन: 3 यूनिट B+ प्लाज्मा चाहिए",
      query: "इमरजेंसी मुझे मैक्स हॉस्पिटल में तीन यूनिट B पॉजिटिव प्लाज्मा चाहिए",
      lang: "hi-IN"
    },
    {
      label: "Check Donor Eligibility",
      query: "Check if I am eligible to donate blood today",
      lang: "en-IN"
    },
    {
      label: "Find Blood Donation Camps",
      query: "Show upcoming blood donation drives and camps nearby",
      lang: "en-IN"
    }
  ];

  // Initialize Web Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = speechLanguage;

      recognition.onstart = () => {
        setIsListening(true);
        setFeedbackMessage(speechLanguage === 'hi-IN' ? 'सुन रहा हूँ... बोलिए' : 'Listening... Speak your request naturally');
      };

      recognition.onresult = (event) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }

        if (final) {
          const fullText = (transcript + ' ' + final).trim();
          setTranscript(fullText);
          parseClinicalVoiceCommand(fullText);
        }
        setInterimTranscript(interim);
      };

      recognition.onerror = (event) => {
        console.warn("Speech recognition error:", event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setFeedbackMessage("Microphone permission denied. You can click any sample voice query below to test!");
        } else {
          setFeedbackMessage(`Microphone: ${event.error}. You can also click sample queries below.`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }
    };
  }, [speechLanguage, transcript]);

  // Voice Synthesis (Audio Feedback)
  const speakFeedback = (text) => {
    if (!ttsEnabled || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.lang = speechLanguage === 'hi-IN' ? 'hi-IN' : 'en-IN';
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("TTS error:", e);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setInterimTranscript('');
      setExtractedData(null);
      setIsActionExecuted(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.lang = speechLanguage;
          recognitionRef.current.start();
        } catch (err) {
          console.warn("Failed to start speech recognition:", err);
          setIsListening(true);
        }
      } else {
        setFeedbackMessage("Speech API not supported in this browser. Click any voice query chip below to test instant clinical parsing!");
      }
    }
  };

  // Clinical Natural Language Processing for Voice Dictation
  const parseClinicalVoiceCommand = (text) => {
    const lower = text.toLowerCase();
    
    // 1. Detect Intent
    const isEmergency = lower.includes('emergency') || lower.includes('urgent') || lower.includes('need') || 
                        lower.includes('इमरजेंसी') || lower.includes('आपातकालीन') || lower.includes('चाहिए');
    const isSearch = lower.includes('search') || lower.includes('find') || lower.includes('show') || 
                     lower.includes('ढूंढो') || lower.includes('उपलब्ध');
    const isCamp = lower.includes('camp') || lower.includes('drive') || lower.includes('केंप') || lower.includes('शिविर');
    const isEligibility = lower.includes('eligible') || lower.includes('eligibility') || lower.includes('दान') || lower.includes('donate');
    const isCompatibility = lower.includes('compatibility') || lower.includes('cross match') || lower.includes('match');

    // 2. Extract Blood Group
    let bloodGroup = null;
    const groupPatterns = [
      { regex: /\b(o\s*negative|o\s*neg|o\s*-|ओ\s*नेगेटिव)\b/i, val: "O-" },
      { regex: /\b(o\s*positive|o\s*pos|o\s*\+|ओ\s*पॉजिटिव)\b/i, val: "O+" },
      { regex: /\b(ab\s*negative|ab\s*neg|ab\s*-|एबी\s*नेगेटिव)\b/i, val: "AB-" },
      { regex: /\b(ab\s*positive|ab\s*pos|ab\s*\+|एबी\s*पॉजिटिव)\b/i, val: "AB+" },
      { regex: /\b(a\s*negative|a\s*neg|a\s*-|ए\s*नेगेटिव)\b/i, val: "A-" },
      { regex: /\b(a\s*positive|a\s*pos|a\s*\+|ए\s*पॉजिटिव)\b/i, val: "A+" },
      { regex: /\b(b\s*negative|b\s*neg|b\s*-|बी\s*नेगेटिव)\b/i, val: "B-" },
      { regex: /\b(b\s*positive|b\s*pos|b\s*\+|बी\s*पॉजिटिव)\b/i, val: "B+" }
    ];

    for (const gp of groupPatterns) {
      if (gp.regex.test(lower)) {
        bloodGroup = gp.val;
        break;
      }
    }

    // 3. Extract Component
    let component = "Packed Red Blood Cells (PRBC)";
    if (lower.includes('platelet') || lower.includes('sdp') || lower.includes('प्लेटलेट')) {
      component = "Single Donor Platelets (SDP)";
    } else if (lower.includes('plasma') || lower.includes('ffp') || lower.includes('प्लाज्मा')) {
      component = "Fresh Frozen Plasma (FFP)";
    } else if (lower.includes('cryo') || lower.includes('cryoprecipitate')) {
      component = "Cryoprecipitate";
    } else if (lower.includes('whole blood') || lower.includes('होल ब्लड')) {
      component = "Whole Blood";
    }

    // 4. Extract Units
    let units = 2;
    const unitMatch = lower.match(/(\d+)\s*(unit|units|यूनिट)/i);
    if (unitMatch) {
      units = parseInt(unitMatch[1], 10) || 2;
    } else if (lower.includes('one') || lower.includes('एक')) {
      units = 1;
    } else if (lower.includes('two') || lower.includes('दो')) {
      units = 2;
    } else if (lower.includes('three') || lower.includes('तीन')) {
      units = 3;
    } else if (lower.includes('four') || lower.includes('चार')) {
      units = 4;
    }

    // 5. Extract Hospital or Location
    let hospital = "Regional Medical Center";
    if (lower.includes('aiims') || lower.includes('एम्स')) {
      hospital = "AIIMS Trauma Center, ICU Bay";
    } else if (lower.includes('max') || lower.includes('मैक्स')) {
      hospital = "Max Super Speciality Hospital, Emergency OT";
    } else if (lower.includes('fortis') || lower.includes('फोर्टिस')) {
      hospital = "Fortis Escorts Heart & Trauma Department";
    } else if (lower.includes('safdarjung') || lower.includes('सफदरजंग')) {
      hospital = "Safdarjung Hospital Emergency Care";
    }

    const parsed = {
      intent: isEmergency ? 'EMERGENCY' : isCamp ? 'CAMPS' : isEligibility ? 'ELIGIBILITY' : isCompatibility ? 'COMPATIBILITY' : 'SEARCH',
      bloodGroup: bloodGroup || (isEmergency ? 'O-' : null),
      component,
      units,
      hospital,
      urgency: isEmergency ? "Stat Priority (< 2 Hours)" : "Standard",
      originalText: text
    };

    setExtractedData(parsed);

    // Provide audible and visual feedback
    if (parsed.intent === 'EMERGENCY') {
      const resp = `Emergency requisition understood for ${parsed.units} units of ${parsed.bloodGroup || 'required'} ${parsed.component} at ${parsed.hospital}.`;
      setFeedbackMessage(resp);
      speakFeedback(resp);
    } else if (parsed.intent === 'CAMPS') {
      const resp = "Navigating to upcoming community blood donation drives and slot booking.";
      setFeedbackMessage(resp);
      speakFeedback(resp);
    } else if (parsed.intent === 'ELIGIBILITY') {
      const resp = "Opening donor physiological and erythropoiesis eligibility check.";
      setFeedbackMessage(resp);
      speakFeedback(resp);
    } else if (parsed.intent === 'COMPATIBILITY') {
      const resp = "Launching antigen and antibody immunohematology compatibility simulator.";
      setFeedbackMessage(resp);
      speakFeedback(resp);
    } else {
      const resp = `Searching directory for ${parsed.bloodGroup || 'all'} blood inventory reserves.`;
      setFeedbackMessage(resp);
      speakFeedback(resp);
    }
  };

  const handleSimulateCommand = (cmd) => {
    setSpeechLanguage(cmd.lang);
    setTranscript(cmd.query);
    parseClinicalVoiceCommand(cmd.query);
  };

  const handleExecuteVoiceAction = () => {
    if (!extractedData) return;

    setIsActionExecuted(true);

    if (extractedData.intent === 'EMERGENCY') {
      // Create emergency requisition directly and launch live dispatch tracker!
      const req = addEmergencyRequest({
        patientIdentifier: `Patient Case #VOICE-${Math.floor(1000 + Math.random() * 9000)} (Voice Triage)`,
        bloodGroup: extractedData.bloodGroup || 'O-',
        component: extractedData.component,
        units: extractedData.units,
        hospital: extractedData.hospital,
        state: "Delhi NCR",
        city: "New Delhi",
        urgency: extractedData.urgency
      });

      onClose();
      if (onOpenTracker) {
        onOpenTracker(req.id);
      }
    } else if (extractedData.intent === 'CAMPS') {
      setCurrentView('camps');
      onClose();
    } else if (extractedData.intent === 'ELIGIBILITY') {
      setCurrentView('home');
      onClose();
      setTimeout(() => {
        const el = document.getElementById('eligibility');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else if (extractedData.intent === 'COMPATIBILITY') {
      onClose();
      if (onOpenCompatibilityModal) onOpenCompatibilityModal();
    } else {
      setCurrentView('directory');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-900/75 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-raktara-950 via-obsidian-900 to-raktara-900 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all ${
              isListening ? 'bg-rose-500 animate-pulse text-white shadow-glow-ruby' : 'bg-white/10 text-rose-300'
            }`}>
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-rose-500 text-white px-2 py-0.5 rounded-full font-bold">
                  Voice-First Bharat Grid
                </span>
                <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Wispr-Ready Telemetry
                </span>
              </div>
              <h3 className="text-xl font-black text-white mt-0.5 tracking-tight">
                RAKTARA Dhwani (आवाज़ सहायता)
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTtsEnabled(!ttsEnabled)}
              className="p-2 text-slate-300 hover:text-white rounded-xl hover:bg-white/10 transition-colors"
              title={ttsEnabled ? "Mute Voice Audio Feedback" : "Enable Voice Audio Feedback"}
            >
              {ttsEnabled ? <Volume2 className="w-5 h-5 text-emerald-400" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
            </button>

            <button 
              onClick={onClose}
              className="p-2 text-slate-300 hover:text-white rounded-xl hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Language Selection Toggle */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs">
            <span className="text-slate-500 font-medium">Recognition Dialect:</span>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setSpeechLanguage('en-IN')}
                className={`px-3 py-1 rounded-lg font-bold text-xs transition-all ${
                  speechLanguage === 'en-IN' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
                }`}
              >
                English (India)
              </button>
              <button
                onClick={() => setSpeechLanguage('hi-IN')}
                className={`px-3 py-1 rounded-lg font-bold text-xs transition-all ${
                  speechLanguage === 'hi-IN' ? 'bg-raktara-700 text-white shadow-sm' : 'text-slate-500'
                }`}
              >
                हिन्दी (Hindi)
              </button>
            </div>
          </div>

          {/* Central Microphone Telemetry Radar */}
          <div className="flex flex-col items-center justify-center py-4 space-y-4 text-center">
            <button
              onClick={toggleListening}
              className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 shadow-xl ${
                isListening 
                  ? 'bg-gradient-to-tr from-rose-600 to-raktara-700 text-white shadow-rose-900/40 ring-8 ring-rose-200' 
                  : 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/30'
              }`}
            >
              {isListening && (
                <span className="absolute inset-0 rounded-full bg-rose-500/30 animate-ping"></span>
              )}
              {isListening ? (
                <Mic className="w-10 h-10 animate-bounce" />
              ) : (
                <Mic className="w-10 h-10 text-rose-300" />
              )}
            </button>

            <div>
              <div className="text-sm font-bold text-slate-900">
                {isListening ? "Listening... Speak naturally in English, Hindi, or Hinglish" : "Tap to Speak or Select Sample Voice Query"}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {feedbackMessage || "Instant hands-free extraction for emergency requisitions, inventory, & drives"}
              </div>
            </div>
          </div>

          {/* Live Transcript Display Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>LIVE AUDIO TRANSCRIPT:</span>
              {transcript && (
                <button
                  onClick={() => {
                    setTranscript('');
                    setInterimTranscript('');
                    setExtractedData(null);
                  }}
                  className="text-raktara-700 hover:underline flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> Clear
                </button>
              )}
            </div>
            
            <div className="min-h-[50px] font-mono text-xs sm:text-sm text-slate-800 leading-relaxed break-words">
              {transcript ? (
                <span>
                  {transcript} <span className="text-slate-400 italic">{interimTranscript}</span>
                </span>
              ) : interimTranscript ? (
                <span className="text-slate-500 italic">{interimTranscript}</span>
              ) : (
                <span className="text-slate-400 italic">"Say: Need 2 units O-negative blood at Trauma Center..."</span>
              )}
            </div>
          </div>

          {/* Extracted Clinical Entity Card */}
          {extractedData && (
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-3 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span className="font-bold text-emerald-900 text-xs sm:text-sm">
                    Extracted Clinical Action: {extractedData.intent}
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                  {extractedData.urgency}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2.5 bg-white rounded-xl border border-emerald-100">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Blood Group</span>
                  <span className="font-black text-raktara-700 text-base">{extractedData.bloodGroup || 'Any'}</span>
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-emerald-100">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Component</span>
                  <span className="font-bold text-slate-900 text-xs truncate block">{extractedData.component}</span>
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-emerald-100">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Units</span>
                  <span className="font-black text-slate-900 text-base">{extractedData.units}</span>
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-emerald-100">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Destination</span>
                  <span className="font-bold text-slate-800 text-xs truncate block">{extractedData.hospital}</span>
                </div>
              </div>

              <button
                onClick={handleExecuteVoiceAction}
                className="w-full py-3 rounded-xl bg-raktara-700 hover:bg-raktara-800 text-white font-bold text-xs shadow-md shadow-rose-900/20 flex items-center justify-center gap-2 transition-all mt-2"
              >
                <span>
                  {extractedData.intent === 'EMERGENCY' 
                    ? 'Confirm & Dispatch Emergency Requisition Grid' 
                    : 'Execute Voice Action'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Sample Voice Queries for Instant 1-Click Verification */}
          <div className="space-y-2 pt-2">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-raktara-700" />
              <span>Testable Voice Queries (Click to Simulate Speech Dictation):</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {SAMPLE_COMMANDS.map((cmd, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSimulateCommand(cmd)}
                  className="p-3 rounded-xl bg-slate-50 hover:bg-rose-50/70 border border-slate-200 text-left text-xs transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 group-hover:text-raktara-700">
                      <Mic className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-800 group-hover:text-raktara-900">{cmd.label}</div>
                      <div className="text-[11px] text-slate-500 italic">"{cmd.query}"</div>
                    </div>
                  </div>
                  <CornerDownRight className="w-4 h-4 text-slate-400 group-hover:text-raktara-700 transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-[11px] text-slate-500 font-mono">
            Powered by Browser WebSpeech & Wispr Flow MCP
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
