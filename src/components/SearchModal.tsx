import React from 'react';
import { Search, X, Calendar, MapPin, Trophy, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppView } from '../context/AppContext';

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    events,
    workshops,
    setCurrentView,
    openRegistrationWithEvent
  } = useApp();

  if (!isSearchOpen) return null;

  const query = searchQuery.trim().toLowerCase();

  const filteredEvents = query
    ? events.filter(
        e =>
          e.title.toLowerCase().includes(query) ||
          e.category.toLowerCase().includes(query) ||
          e.description.toLowerCase().includes(query) ||
          e.venue.toLowerCase().includes(query)
      )
    : [];

  const filteredWorkshops = query
    ? workshops.filter(
        w =>
          w.title.toLowerCase().includes(query) ||
          w.speakerName.toLowerCase().includes(query) ||
          w.description.toLowerCase().includes(query)
      )
    : [];

  const handleSelectEvent = (view: AppView, eventId?: string) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setCurrentView(view);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl glass-panel rounded-2xl border border-cyan-500/30 shadow-2xl overflow-hidden p-4 md:p-6">
        {/* Search Bar Input */}
        <div className="relative flex items-center border-b border-slate-800 pb-4">
          <Search className="w-5 h-5 text-cyan-400 mr-3" />
          <input
            type="text"
            autoFocus
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search events, workshops, code sprint, valorant, prizes..."
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-lg outline-none font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1 hover:text-cyan-400 text-slate-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="ml-3 px-2 py-1 rounded-lg text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto mt-4 space-y-4 pr-1">
          {!query && (
            <div className="py-8 text-center text-slate-400">
              <p className="text-sm font-medium">Type to search across BLAST 2026 events and workshops</p>
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {['Code Sprint', 'Valorant', 'Treasure Hunt', 'Paper Presentation', 'AI Tools'].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="px-3 py-1 text-xs rounded-full bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 transition-all"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query && filteredEvents.length === 0 && filteredWorkshops.length === 0 && (
            <div className="py-8 text-center text-slate-400">
              <p className="text-base font-semibold text-slate-300">No matching events found</p>
              <p className="text-xs text-slate-500 mt-1">Try searching for 'Technical', 'Gaming', or 'Workshop'</p>
            </div>
          )}

          {filteredEvents.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">Events ({filteredEvents.length})</h4>
              <div className="space-y-2">
                {filteredEvents.map(ev => (
                  <div
                    key={ev.id}
                    onClick={() => handleSelectEvent('events', ev.id)}
                    className="group flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/40 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={ev.poster}
                        alt={ev.title}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 object-cover rounded-lg border border-slate-700"
                      />
                      <div>
                        <h5 className="font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                          {ev.title}
                        </h5>
                        <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                          <span className="flex items-center gap-1">
                            <Trophy className="w-3 h-3 text-amber-400" /> {ev.prizePool}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-purple-400" /> {ev.venue}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={e => {
                        e.stopPropagation();
                        setIsSearchOpen(false);
                        openRegistrationWithEvent(ev.id);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center gap-1 transition-all"
                    >
                      Register <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredWorkshops.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-2">Workshops ({filteredWorkshops.length})</h4>
              <div className="space-y-2">
                {filteredWorkshops.map(ws => (
                  <div
                    key={ws.id}
                    onClick={() => handleSelectEvent('workshops', ws.id)}
                    className="group flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-purple-500/40 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={ws.poster}
                        alt={ws.title}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 object-cover rounded-lg border border-slate-700"
                      />
                      <div>
                        <h5 className="font-bold text-slate-100 group-hover:text-purple-400 transition-colors">
                          {ws.title}
                        </h5>
                        <p className="text-xs text-slate-400 mt-0.5">Speaker: {ws.speakerName} ({ws.speakerCompany})</p>
                      </div>
                    </div>

                    <button
                      onClick={e => {
                        e.stopPropagation();
                        setIsSearchOpen(false);
                        openRegistrationWithEvent(ws.id);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white flex items-center gap-1 transition-all"
                    >
                      Enroll <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
