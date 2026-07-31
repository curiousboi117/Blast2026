import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Trophy,
  Calendar,
  Users,
  Building,
  Zap,
  Play,
  CheckCircle2,
  Bell,
  Star,
  ChevronDown,
  Layers,
  Award,
  Globe
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CountdownTimer } from '../components/CountdownTimer';
import { EventCard } from '../components/EventCard';
import { SYMPOSIUM_DETAILS } from '../data/mockData';

export const HomeView: React.FC = () => {
  const { setCurrentView, events, workshops, announcements, openRegistrationWithEvent, sponsors } = useApp();

  const featuredEvents = events.filter(e => e.isFeatured).slice(0, 4);

  return (
    <div className="space-y-24 pb-16">
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-4 pt-28 pb-16 overflow-hidden">
        {/* Animated Aurora Glow Background */}
        <div className="absolute inset-0 animate-aurora opacity-40 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-purple-500/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto space-y-6">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-bold text-cyan-300 shadow-xl animate-fadeIn">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>RVS INSTITUTE OF TECHNOLOGY PRESENTS</span>
            <span className="text-slate-500">•</span>
            <span className="text-purple-300">28th & 29th AUGUST 2026</span>
          </div>

          {/* Huge Main Headline */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black font-display tracking-tight text-white uppercase leading-[1.05]">
            BLAST <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-500 bg-clip-text text-transparent">2026</span>
          </h1>

          <p className="text-lg sm:text-2xl font-medium text-slate-300 max-w-3xl mx-auto font-display">
            {SYMPOSIUM_DETAILS.tagline}
          </p>

          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            National Level Technical & Non-Technical Symposium powered by{' '}
            <span className="text-cyan-300 font-semibold">Nexaura (AI & DS)</span> &{' '}
            <span className="text-purple-300 font-semibold">Zynex (AI & ML)</span>.
            Open to engineering and college students across India.
          </p>

          {/* Live Countdown Timer */}
          <CountdownTimer />

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setCurrentView('registration')}
              className="px-8 py-4 rounded-2xl text-sm font-black text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 hover:from-cyan-300 hover:to-purple-300 shadow-2xl shadow-cyan-500/30 flex items-center gap-2 transition-all hover:scale-105"
            >
              <Zap className="w-5 h-5 fill-current" /> Register Now
            </button>
            <button
              onClick={() => setCurrentView('events')}
              className="px-8 py-4 rounded-2xl text-sm font-bold glass-panel hover:bg-slate-800/80 text-slate-100 border border-slate-700 hover:border-cyan-500/40 flex items-center gap-2 transition-all hover:scale-105"
            >
              Explore Events <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 max-w-4xl mx-auto">
            {[
              { label: 'NUMBER OF EVENTS', value: SYMPOSIUM_DETAILS.totalEvents, icon: Trophy, color: 'text-cyan-400' },
              { label: 'DEPARTMENTS', value: '02', icon: Building, color: 'text-purple-400' },
              { label: 'HANDS-ON WORKSHOPS', value: SYMPOSIUM_DETAILS.workshopsCount, icon: Zap, color: 'text-sky-400' },
              { label: 'EXPECTED DELEGATES', value: SYMPOSIUM_DETAILS.expectedParticipants, icon: Users, color: 'text-amber-400' }
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-2xl glass-card border border-slate-800 text-center space-y-1">
                <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-1`} />
                <p className="text-2xl sm:text-3xl font-black font-display text-white">{stat.value}</p>
                <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-500 animate-bounce">
          <span className="text-[10px] font-bold uppercase tracking-widest mb-1">Scroll</span>
          <ChevronDown className="w-4 h-4 text-cyan-400" />
        </div>
      </section>

      {/* ================= ANNOUNCEMENT TICKER BANNER ================= */}
      {announcements.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-2xl p-4 border border-cyan-500/30 flex items-center gap-3 overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-cyan-500/20 text-cyan-400 font-bold text-xs shrink-0">
              <Bell className="w-4 h-4 animate-bounce" /> ANNOUNCEMENT
            </div>
            <div className="overflow-hidden flex-1">
              <p className="text-xs sm:text-sm font-medium text-slate-200 truncate">
                <span className="font-bold text-cyan-300">{announcements[0].title}:</span> {announcements[0].content}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ================= FEATURED EVENTS SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">HIGH OCTANE COMPETITIONS</span>
            <h2 className="text-3xl sm:text-4xl font-black font-display text-white">Featured Flagship Events</h2>
          </div>
          <button
            onClick={() => setCurrentView('events')}
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 group"
          >
            View All 20+ Events <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* ================= PRIZE POOL SHOWCASE ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl glass-panel border border-amber-500/30 overflow-hidden p-8 md:p-12 text-center bg-gradient-to-r from-slate-950 via-amber-950/20 to-slate-950">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="px-4 py-1 rounded-full text-xs font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-widest inline-flex items-center gap-1.5">
              <Trophy className="w-4 h-4" /> Grand Cash Rewards
            </span>
            <h2 className="text-4xl sm:text-6xl font-black font-display text-white">
              Over <span className="text-amber-400">{SYMPOSIUM_DETAILS.totalPrizePool}</span> Cash Prizes
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Winning teams receive cash prizes, trophies, certificates of excellence, JetBrains licenses, AWS credits, and Logitech gaming hardware!
            </p>

            <div className="pt-4 flex justify-center">
              <button
                onClick={() => setCurrentView('registration')}
                className="px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-xl shadow-amber-500/20 transition-all"
              >
                Claim Your Title
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ASSOCIATIONS SPOTLIGHT ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400">ORGANIZING ASSOCIATIONS</span>
          <h2 className="text-3xl font-black font-display text-white">Powered By Nexaura & Zynex</h2>
          <p className="text-xs text-slate-400">Department student associations driving technological evolution at RVSIT.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Nexaura */}
          <div className="p-8 rounded-3xl glass-card border border-cyan-500/30 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center text-xl font-display">
              N
            </div>
            <h3 className="text-2xl font-bold font-display text-white">NEXAURA Association</h3>
            <p className="text-xs text-cyan-300 font-semibold uppercase tracking-wider">
              Department of Artificial Intelligence & Data Science
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Fostering innovation in Big Data, Generative AI, Neural Networks, and Data Engineering. Organizing Code Sprint, Prompt Battle, and AI Workflows.
            </p>
          </div>

          {/* Zynex */}
          <div className="p-8 rounded-3xl glass-card border border-purple-500/30 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 font-bold flex items-center justify-center text-xl font-display">
              Z
            </div>
            <h3 className="text-2xl font-bold font-display text-white">ZYNEX Association</h3>
            <p className="text-xs text-purple-300 font-semibold uppercase tracking-wider">
              Department of Artificial Intelligence & Machine Learning
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Spearheading Computer Vision, Deep Learning models, eSports LANs, and Cyber Security. Organizing Valorant LAN, Debug Wars, and Web Design Challenge.
            </p>
          </div>
        </div>
      </section>

      {/* ================= SPONSORS CAROUSEL ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">OUR ESTEEMED SPONSORS & PARTNERS</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 opacity-80">
          {sponsors.map(sp => (
            <div key={sp.id} className="flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900/60 border border-slate-800">
              <img src={sp.logo} alt={sp.name} referrerPolicy="no-referrer" className="w-8 h-8 rounded object-cover" />
              <span className="text-xs font-bold text-slate-300">{sp.name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
