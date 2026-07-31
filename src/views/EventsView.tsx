import React, { useState } from 'react';
import { Search, Filter, Bookmark, Trophy, Zap, Gamepad2, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventCard } from '../components/EventCard';
import { EventCategory } from '../types';

interface EventsViewProps {
  initialCategory?: EventCategory;
}

export const EventsView: React.FC<EventsViewProps> = ({ initialCategory }) => {
  const { events, bookmarkedIds } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');
  const [searchFilter, setSearchFilter] = useState('');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const filteredEvents = events.filter(ev => {
    if (selectedCategory !== 'All' && ev.category !== selectedCategory) return false;
    if (showBookmarksOnly && !bookmarkedIds.includes(ev.id)) return false;
    if (searchFilter.trim()) {
      const q = searchFilter.toLowerCase();
      return (
        ev.title.toLowerCase().includes(q) ||
        ev.description.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">SYMPOSIUM CATALOG</span>
          <h1 className="text-3xl sm:text-5xl font-black font-display text-white">
            Explore <span className="text-cyan-400">Events & Competitions</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Browse 20+ Technical, Non-Technical, and Gaming challenges with ₹1,50,000+ total prizes.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchFilter}
              onChange={e => setSearchFilter(e.target.value)}
              placeholder="Search events..."
              className="pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 outline-none focus:border-cyan-500 w-44 sm:w-60"
            />
          </div>

          {/* Bookmarks Toggle */}
          <button
            onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              showBookmarksOnly
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 fill-current" /> Bookmarked ({bookmarkedIds.length})
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { label: 'All Events', value: 'All', icon: Compass },
          { label: 'Technical', value: 'Technical', icon: Zap },
          { label: 'Non Technical', value: 'Non Technical', icon: Trophy },
          { label: 'Gaming', value: 'Gaming', icon: Gamepad2 }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = selectedCategory === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => setSelectedCategory(tab.value)}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div className="py-16 text-center glass-panel rounded-3xl border border-slate-800 space-y-3">
          <p className="text-base font-bold text-slate-300">No events found matching your criteria</p>
          <p className="text-xs text-slate-500">Try clearing your search query or switching categories</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchFilter('');
              setShowBookmarksOnly(false);
            }}
            className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};
