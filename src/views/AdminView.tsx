import React, { useState } from 'react';
import {
  ShieldCheck,
  BarChart2,
  Users,
  Trophy,
  Download,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  XCircle,
  Bell,
  Search,
  Filter,
  FileSpreadsheet
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useApp } from '../context/AppContext';
import { EventItem } from '../types';

export const AdminView: React.FC = () => {
  const {
    events,
    registrations,
    announcements,
    addAnnouncement,
    deleteEvent,
    addEvent,
    toggleCheckIn,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'analytics' | 'events' | 'registrations' | 'announcements'>('analytics');
  const [searchTerm, setSearchTerm] = useState('');

  // Event modal form
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventCategory, setNewEventCategory] = useState<'Technical' | 'Non Technical' | 'Gaming'>('Technical');
  const [newEventPrize, setNewEventPrize] = useState('₹10,000');
  const [newEventVenue, setNewEventVenue] = useState('AI Lab 2');

  // Announcement form
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');

  // Recharts data
  const categoryData = [
    { name: 'Technical', count: events.filter(e => e.category === 'Technical').length },
    { name: 'Non Technical', count: events.filter(e => e.category === 'Non Technical').length },
    { name: 'Gaming', count: events.filter(e => e.category === 'Gaming').length }
  ];

  const registrationTrends = [
    { date: '25 Aug', count: 120 },
    { date: '26 Aug', count: 280 },
    { date: '27 Aug', count: 410 },
    { date: '28 Aug', count: 650 },
    { date: '29 Aug', count: 980 },
    { date: '30 Aug', count: 1420 }
  ];

  const COLORS = ['#06b6d4', '#a855f7', '#10b981'];

  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,Pass ID,Name,Email,College,Dept,Type,Events,Checked In\n';
    registrations.forEach(r => {
      csvContent += `"${r.id}","${r.primaryParticipant.fullName}","${r.primaryParticipant.email}","${r.primaryParticipant.college}","${r.primaryParticipant.department}","${r.registrationType}","${r.selectedEvents.join(';')}",${r.checkInStatus}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `BLAST_2026_Registrations.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Registrations exported as CSV/Excel successfully!');
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;

    addEvent({
      id: `ev-${Date.now()}`,
      title: newEventTitle,
      category: newEventCategory,
      type: 'Individual',
      description: 'Newly added administrative event.',
      shortDescription: 'New event challenge.',
      poster: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      date: '28th Aug 2026',
      time: '10:00 AM',
      venue: newEventVenue,
      prizePool: newEventPrize,
      registrationFee: '₹150',
      seatsTotal: 50,
      seatsBooked: 0,
      difficulty: 'All Levels',
      coordinatorName: 'Faculty Coordinator',
      coordinatorPhone: '+91 99999 00000',
      coordinatorEmail: 'coord@blast2026.rvsit.ac.in',
      rules: ['Standard rules apply.'],
      department: 'Both',
      association: 'Joint'
    });

    setNewEventTitle('');
    setIsAddEventOpen(false);
  };

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;

    addAnnouncement({
      id: `ann-${Date.now()}`,
      title: annTitle,
      content: annContent,
      date: 'Just now',
      category: 'Urgent',
      isImportant: true
    });

    setAnnTitle('');
    setAnnContent('');
  };

  const filteredRegistrations = registrations.filter(r =>
    r.primaryParticipant.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.primaryParticipant.college.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Admin Header */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase tracking-widest flex items-center gap-1.5 w-max mb-2">
            <ShieldCheck className="w-4 h-4" /> Administrative Suite
          </span>
          <h1 className="text-3xl font-black font-display text-white">
            Symposium <span className="text-purple-400">Control Panel</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time participant analytics, event management, check-in desk, and CSV data export.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
        >
          <FileSpreadsheet className="w-4 h-4" /> Export All Registrations (CSV/Excel)
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-2">
        {[
          { id: 'analytics', label: 'Analytics Dashboard', icon: BarChart2 },
          { id: 'events', label: `Manage Events (${events.length})`, icon: Trophy },
          { id: 'registrations', label: `Registrations (${registrations.length})`, icon: Users },
          { id: 'announcements', label: 'Announcements', icon: Bell }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Analytics */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Registration Velocity Chart */}
            <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Registration Signup Velocity</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={registrationTrends}>
                    <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} />
                    <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                    <Bar dataKey="count" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Event Distribution by Track</h3>
              <div className="h-64 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Manage Events */}
      {activeTab === 'events' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-white">Event Inventory</h3>
            <button
              onClick={() => setIsAddEventOpen(!isAddEventOpen)}
              className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Add New Event
            </button>
          </div>

          {/* Add Event Drawer */}
          {isAddEventOpen && (
            <form onSubmit={handleCreateEvent} className="p-5 rounded-2xl bg-slate-900 border border-cyan-500/40 space-y-4">
              <h4 className="text-xs font-bold uppercase text-cyan-400">Create Event</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <input
                  type="text"
                  placeholder="Event Title"
                  required
                  value={newEventTitle}
                  onChange={e => setNewEventTitle(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                />
                <select
                  value={newEventCategory}
                  onChange={e => setNewEventCategory(e.target.value as any)}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                >
                  <option value="Technical">Technical</option>
                  <option value="Non Technical">Non Technical</option>
                  <option value="Gaming">Gaming</option>
                </select>
                <input
                  type="text"
                  placeholder="Prize Pool"
                  value={newEventPrize}
                  onChange={e => setNewEventPrize(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                />
                <input
                  type="text"
                  placeholder="Venue"
                  value={newEventVenue}
                  onChange={e => setNewEventVenue(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white"
                />
              </div>
              <button type="submit" className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold">
                Save & Publish
              </button>
            </form>
          )}

          {/* Events Table */}
          <div className="glass-panel rounded-2xl overflow-x-auto border border-slate-800">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900 text-slate-400 uppercase font-bold border-b border-slate-800">
                <tr>
                  <th className="p-4">Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Prize Pool</th>
                  <th className="p-4">Venue</th>
                  <th className="p-4">Seats</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {events.map(ev => (
                  <tr key={ev.id} className="hover:bg-slate-900/40">
                    <td className="p-4 font-bold text-white">{ev.title}</td>
                    <td className="p-4">{ev.category}</td>
                    <td className="p-4 font-mono text-amber-400">{ev.prizePool}</td>
                    <td className="p-4">{ev.venue}</td>
                    <td className="p-4">{ev.seatsBooked}/{ev.seatsTotal}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => deleteEvent(ev.id)}
                        className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Registrations Manager */}
      {activeTab === 'registrations' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search by participant name or college..."
                className="pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none w-64"
              />
            </div>
          </div>

          <div className="glass-panel rounded-2xl overflow-x-auto border border-slate-800">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900 text-slate-400 uppercase font-bold border-b border-slate-800">
                <tr>
                  <th className="p-4">Pass Serial</th>
                  <th className="p-4">Participant</th>
                  <th className="p-4">College</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Check-In Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredRegistrations.map(r => (
                  <tr key={r.id} className="hover:bg-slate-900/40">
                    <td className="p-4 font-mono text-cyan-400 font-bold">{r.id}</td>
                    <td className="p-4">
                      <div className="font-bold text-white">{r.primaryParticipant.fullName}</div>
                      <div className="text-[10px] text-slate-500">{r.primaryParticipant.email}</div>
                    </td>
                    <td className="p-4">{r.primaryParticipant.college}</td>
                    <td className="p-4">{r.registrationType}</td>
                    <td className="p-4">
                      <button
                        onClick={() => toggleCheckIn(r.id)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                          r.checkInStatus
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {r.checkInStatus ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        {r.checkInStatus ? 'Checked In' : 'Pending'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Broadcast Announcements */}
      {activeTab === 'announcements' && (
        <div className="max-w-2xl space-y-6">
          <form onSubmit={handleSendAnnouncement} className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Broadcast Live Announcement</h3>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Title</label>
              <input
                type="text"
                required
                value={annTitle}
                onChange={e => setAnnTitle(e.target.value)}
                placeholder="e.g. Code Sprint Lobby Room 102 Open"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Message Content</label>
              <textarea
                required
                rows={3}
                value={annContent}
                onChange={e => setAnnContent(e.target.value)}
                placeholder="Message to display on homepage ticker..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs">
              Publish Announcement
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
