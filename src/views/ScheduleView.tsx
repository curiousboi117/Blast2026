import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Download, Filter, Sparkles, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ScheduleView: React.FC = () => {
  const { schedule, showToast } = useApp();
  const [activeDay, setActiveDay] = useState<'Day 1 (28th Aug)' | 'Day 2 (29th Aug)'>('Day 1 (28th Aug)');
  const [filterType, setFilterType] = useState<string>('All');

  const filteredSchedule = schedule.filter(slot => {
    if (slot.day !== activeDay) return false;
    if (filterType !== 'All' && slot.type !== filterType) return false;
    return true;
  });

  const handleExportICS = () => {
    showToast('Downloaded BLAST-2026-Schedule.ics file!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">EVENT TIMELINE</span>
          <h1 className="text-3xl sm:text-5xl font-black font-display text-white">
            Symposium <span className="text-cyan-400">Schedule</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            2-Day chronological matrix of keynotes, tech sprints, eSports, workshops, and valedictory.
          </p>
        </div>

        <button
          onClick={handleExportICS}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-400 font-bold text-xs flex items-center gap-2 transition-all self-start md:self-auto"
        >
          <Download className="w-4 h-4" /> Download .ICS Calendar
        </button>
      </div>

      {/* Day Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 p-2 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-2">
          {['Day 1 (28th Aug)', 'Day 2 (29th Aug)'].map(day => (
            <button
              key={day}
              onClick={() => setActiveDay(day as any)}
              className={`px-5 py-3 rounded-xl font-bold text-xs transition-all flex items-center gap-2 ${
                activeDay === day
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" /> {day}
            </button>
          ))}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {['All', 'Keynote', 'Technical', 'Non Technical', 'Gaming', 'Workshop'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilterType(cat)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                filterType === cat
                  ? 'bg-slate-800 text-cyan-400 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Slots Grid */}
      <div className="space-y-4">
        {filteredSchedule.map(slot => (
          <div
            key={slot.id}
            className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 font-bold text-xs shrink-0 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{slot.time}</span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                      slot.type === 'Keynote'
                        ? 'bg-amber-500/20 text-amber-300'
                        : slot.type === 'Technical'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : slot.type === 'Gaming'
                        ? 'bg-purple-500/20 text-purple-300'
                        : 'bg-emerald-500/20 text-emerald-300'
                    }`}
                  >
                    {slot.type}
                  </span>
                  <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-500" /> {slot.venue}
                  </span>
                </div>

                <h3 className="text-base font-bold font-display text-white">{slot.title}</h3>
                <p className="text-xs text-slate-400 max-w-2xl">{slot.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
