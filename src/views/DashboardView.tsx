import React from 'react';
import {
  User,
  Ticket,
  Bookmark,
  Award,
  Bell,
  CheckCircle2,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  Download,
  QrCode
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TicketPassModal } from '../components/TicketPassModal';

export const DashboardView: React.FC = () => {
  const {
    user,
    registrations,
    bookmarkedIds,
    events,
    notifications,
    markNotificationRead,
    setActivePassRegistration,
    activePassRegistration,
    setCurrentView
  } = useApp();

  const userRegistration = registrations.find(r => r.primaryParticipant.email === user?.email) || registrations[0];
  const bookmarkedEvents = events.filter(e => bookmarkedIds.includes(e.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Profile Greeting */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-slate-950 font-black text-2xl shadow-xl shadow-cyan-500/20">
            {user?.fullName.charAt(0) || 'S'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black font-display text-white">
                Welcome, {user?.fullName || 'Participant'}
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase">
                {user?.role === 'admin' ? 'Symposium Admin' : 'Registered Student'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {user?.college || 'RVS Institute of Technology'} • {user?.department} ({user?.yearOfStudy})
            </p>
          </div>
        </div>

        {/* Profile Completion Gauge */}
        <div className="w-full md:w-auto p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs font-bold text-slate-300">
            <span>Profile Completion</span>
            <span className="text-cyan-400">85%</span>
          </div>
          <div className="w-full md:w-48 h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 w-[85%]" />
          </div>
          <p className="text-[10px] text-slate-500">Reg No: {user?.registerNumber || '921323104088'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Registered Events & Passes */}
        <div className="lg:col-span-2 space-y-8">
          {/* Registered Pass Ticket Card */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
              <Ticket className="w-5 h-5 text-cyan-400" /> Active Symposium Pass
            </h2>

            {userRegistration ? (
              <div className="glass-card rounded-3xl p-6 border border-cyan-500/40 relative overflow-hidden space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SERIAL NUMBER</span>
                    <p className="font-mono text-base font-black text-cyan-400">{userRegistration.id}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {userRegistration.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-slate-500 uppercase font-bold text-[10px]">Registration Mode</p>
                    <p className="font-bold text-slate-200">{userRegistration.registrationType} {userRegistration.teamName ? `(${userRegistration.teamName})` : ''}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 uppercase font-bold text-[10px]">Registered Events</p>
                    <p className="font-bold text-purple-400">{userRegistration.selectedEvents.length} Events & {userRegistration.selectedWorkshops.length} Workshops</p>
                  </div>
                </div>

                <button
                  onClick={() => setActivePassRegistration(userRegistration)}
                  className="w-full py-3 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-300 hover:from-cyan-300 hover:to-sky-200 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 transition-all"
                >
                  <QrCode className="w-4 h-4" /> View & Download Full QR Pass
                </button>
              </div>
            ) : (
              <div className="p-8 text-center glass-panel rounded-3xl border border-slate-800 space-y-3">
                <p className="text-sm text-slate-300 font-bold">No active registration pass found</p>
                <button
                  onClick={() => setCurrentView('registration')}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold"
                >
                  Register Now
                </button>
              </div>
            )}
          </div>

          {/* Bookmarked Events */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-purple-400" /> Bookmarked Events ({bookmarkedEvents.length})
            </h2>

            {bookmarkedEvents.length === 0 ? (
              <p className="text-xs text-slate-500">No bookmarked events yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bookmarkedEvents.map(ev => (
                  <div key={ev.id} className="p-4 rounded-2xl glass-card border border-slate-800 flex items-center gap-3">
                    <img src={ev.poster} alt={ev.title} referrerPolicy="no-referrer" className="w-12 h-12 rounded-xl object-cover" />
                    <div className="flex-1 truncate">
                      <h4 className="font-bold text-white text-xs truncate">{ev.title}</h4>
                      <p className="text-[10px] text-cyan-400 mt-0.5">{ev.prizePool} • {ev.venue}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* e-Certificates */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold font-display text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" /> Verifiable e-Certificates
            </h2>

            <div className="p-4 rounded-2xl glass-card border border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-xs">BLAST 2026 Participation Certificate</h4>
                <p className="text-[10px] text-slate-400">Available automatically after event completion on 29th Aug</p>
              </div>
              <button disabled className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-500 text-xs font-bold cursor-not-allowed">
                Locked
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Notifications Feed */}
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold font-display text-white flex items-center justify-between">
              <span className="flex items-center gap-2"><Bell className="w-4 h-4 text-cyan-400" /> Notifications</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400">{notifications.length}</span>
            </h3>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {notifications.map(n => (
                <div
                  key={n.id}
                  onClick={() => markNotificationRead(n.id)}
                  className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                    !n.isRead ? 'bg-cyan-950/30 border-cyan-500/40' : 'bg-slate-900/60 border-slate-800 opacity-70'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h5 className="font-bold text-slate-100">{n.title}</h5>
                    <span className="text-[10px] text-slate-500">{n.timestamp}</span>
                  </div>
                  <p className="text-slate-400 text-[11px]">{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Ticket Pass Modal */}
      {activePassRegistration && (
        <TicketPassModal
          registration={activePassRegistration}
          onClose={() => setActivePassRegistration(null)}
        />
      )}
    </div>
  );
};
