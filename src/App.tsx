/**
 * BLAST 2026 — World Class Symposium Application
 * RVS Institute of Technology (AI & DS & AI & ML)
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingHelp } from './components/FloatingHelp';
import { SearchModal } from './components/SearchModal';
import { RegistrationModal } from './components/RegistrationModal';

import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { EventsView } from './views/EventsView';
import { WorkshopsView } from './views/WorkshopsView';
import { ScheduleView } from './views/ScheduleView';
import { DashboardView } from './views/DashboardView';
import { AdminView } from './views/AdminView';
import { FAQView } from './views/FAQView';
import { SponsorsView } from './views/SponsorsView';
import { ContactView } from './views/ContactView';
import { LoginView } from './views/LoginView';
import { LegalView } from './views/LegalView';
import { NotFoundView } from './views/NotFoundView';

const MainContent: React.FC = () => {
  const { currentView, toastMessage } = useApp();

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'about':
        return <AboutView />;
      case 'events':
        return <EventsView />;
      case 'technical':
        return <EventsView initialCategory="Technical" />;
      case 'non-technical':
        return <EventsView initialCategory="Non Technical" />;
      case 'gaming':
        return <EventsView initialCategory="Gaming" />;
      case 'workshops':
        return <WorkshopsView />;
      case 'schedule':
        return <ScheduleView />;
      case 'registration':
        return <EventsView />; // Displays catalog with active registration triggers
      case 'dashboard':
        return <DashboardView />;
      case 'admin':
        return <AdminView />;
      case 'faq':
        return <FAQView />;
      case 'sponsors':
        return <SponsorsView />;
      case 'contact':
        return <ContactView />;
      case 'login':
        return <LoginView />;
      case 'legal':
        return <LegalView />;
      case '404':
        return <NotFoundView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950 relative">
      <ParticleCanvas />
      <Navbar />

      <main className="flex-1 pt-20 z-10">
        {renderView()}
      </main>

      <Footer />
      <FloatingHelp />
      <SearchModal />
      <RegistrationModal />

      {/* Global Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 glass-panel border border-cyan-500/40 text-cyan-300 px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold animate-fadeIn flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
