import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DemoDisclaimer } from './components/DemoDisclaimer';
import { EmergencyRequestModal } from './components/EmergencyRequestModal';
import { CompatibilityModal } from './components/CompatibilityModal';
import { DispatchTrackerModal } from './components/DispatchTrackerModal';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { VoiceFloatingButton } from './components/VoiceFloatingButton';

// Pages
import { HomePage } from './pages/HomePage';
import { DirectoryPage } from './pages/DirectoryPage';
import { DonorRegisterPage } from './pages/DonorRegisterPage';
import { CampsPage } from './pages/CampsPage';
import { LoginPage } from './pages/LoginPage';
import { DonorDashboard } from './pages/DonorDashboard';
import { BankDashboard } from './pages/BankDashboard';
import { CampRegisterPage } from './pages/CampRegisterPage';
import { BankRegisterPage } from './pages/BankRegisterPage';

function AppContent() {
  const [currentView, setCurrentView] = useState('home');
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isCompatibilityOpen, setIsCompatibilityOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [activeTrackerId, setActiveTrackerId] = useState(null);

  const handleOpenTracker = (reqId = null) => {
    setActiveTrackerId(reqId);
    setIsTrackerOpen(true);
  };

  // Synchronize hash routing if any
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'directory') setCurrentView('directory');
      else if (hash === 'register') setCurrentView('register');
      else if (hash === 'camps') setCurrentView('camps');
      else if (hash === 'login') setCurrentView('login');
      else if (hash === 'donor-dashboard') setCurrentView('donor-dashboard');
      else if (hash === 'bank-dashboard') setCurrentView('bank-dashboard');
      else if (hash === 'camp-register') setCurrentView('camp-register');
      else if (hash === 'bank-register') setCurrentView('bank-register');
      else if (hash === 'eligibility') {
        setCurrentView('home');
        setTimeout(() => {
          const el = document.getElementById('eligibility');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    };

    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans selection:bg-rose-100 selection:text-raktara-900">
      {/* Top Banner Notice Strip & Floating Animated Toast */}
      <DemoDisclaimer />

      {/* Main Sticky Header */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        onOpenEmergencyModal={() => setIsEmergencyOpen(true)}
        onOpenCompatibilityModal={() => setIsCompatibilityOpen(true)}
        onOpenTracker={handleOpenTracker}
        onOpenVoiceModal={() => setIsVoiceOpen(true)}
      />

      {/* Page Content Body */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            setCurrentView={setCurrentView}
            onOpenEmergencyModal={() => setIsEmergencyOpen(true)}
            onOpenCompatibilityModal={() => setIsCompatibilityOpen(true)}
            onOpenTracker={handleOpenTracker}
          />
        )}

        {currentView === 'directory' && (
          <DirectoryPage
            onOpenCompatibilityModal={() => setIsCompatibilityOpen(true)}
            onOpenEmergencyModal={() => setIsEmergencyOpen(true)}
            onOpenTracker={handleOpenTracker}
          />
        )}

        {currentView === 'register' && (
          <DonorRegisterPage setCurrentView={setCurrentView} />
        )}

        {currentView === 'camps' && (
          <CampsPage setCurrentView={setCurrentView} />
        )}

        {currentView === 'login' && (
          <LoginPage setCurrentView={setCurrentView} />
        )}

        {currentView === 'donor-dashboard' && (
          <DonorDashboard
            setCurrentView={setCurrentView}
            onOpenEmergencyModal={() => setIsEmergencyOpen(true)}
            onOpenTracker={handleOpenTracker}
          />
        )}

        {currentView === 'bank-dashboard' && (
          <BankDashboard 
            setCurrentView={setCurrentView}
            onOpenEmergencyModal={() => setIsEmergencyOpen(true)}
            onOpenTracker={handleOpenTracker}
          />
        )}

        {currentView === 'camp-register' && (
          <CampRegisterPage setCurrentView={setCurrentView} />
        )}

        {currentView === 'bank-register' && (
          <BankRegisterPage setCurrentView={setCurrentView} />
        )}
      </main>

      {/* Emergency Request Modal */}
      <EmergencyRequestModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
        onOpenTracker={handleOpenTracker}
      />

      {/* Compatibility Matrix Modal */}
      <CompatibilityModal
        isOpen={isCompatibilityOpen}
        onClose={() => setIsCompatibilityOpen(false)}
      />

      {/* Requisition Dispatch Tracker Modal */}
      <DispatchTrackerModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        requisitionId={activeTrackerId}
      />

      {/* Voice-First Clinical Triage & Dictation Modal */}
      <VoiceAssistantModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        setCurrentView={setCurrentView}
        onOpenEmergencyModal={() => setIsEmergencyOpen(true)}
        onOpenTracker={handleOpenTracker}
        onOpenCompatibilityModal={() => setIsCompatibilityOpen(true)}
      />

      {/* Floating Voice SOS Quick Action Pill */}
      <VoiceFloatingButton onClick={() => setIsVoiceOpen(true)} />

      {/* Clinical Telemetry Footer */}
      <Footer
        setCurrentView={setCurrentView}
        onOpenEmergencyModal={() => setIsEmergencyOpen(true)}
        onOpenTracker={handleOpenTracker}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
}
