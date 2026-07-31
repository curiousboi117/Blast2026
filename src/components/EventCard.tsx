import React, { useState } from 'react';
import { Bookmark, MapPin, Calendar, Clock, Trophy, Users, Shield, ArrowRight, Eye, Sparkles, X } from 'lucide-react';
import { EventItem } from '../types';
import { useApp } from '../context/AppContext';

interface EventCardProps {
  event: EventItem;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const { bookmarkedIds, toggleBookmark, openRegistrationWithEvent } = useApp();
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const isBookmarked = bookmarkedIds.includes(event.id);
  const percentFilled = Math.min(100, Math.round((event.seatsBooked / event.seatsTotal) * 100));

  return (
    <>
      <div className="group relative rounded-2xl glass-card overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 flex flex-col h-full">
        {/* Poster Image Header */}
        <div className="relative h-48 w-full overflow-hidden bg-slate-900">
          <img
            src={event.poster}
            alt={event.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Category Pill */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md border ${
                event.category === 'Technical'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                  : event.category === 'Gaming'
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                  : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
              }`}
            >
              {event.category}
            </span>
            {event.isFeatured && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Featured
              </span>
            )}
          </div>

          {/* Bookmark Button */}
          <button
            onClick={e => {
              e.stopPropagation();
              toggleBookmark(event.id);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
              isBookmarked
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30'
                : 'bg-slate-900/70 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
            title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Event'}
          >
            <Bookmark className="w-4 h-4 fill-current" />
          </button>

          {/* Prize Pool Badge Overlay */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-bold">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Prize Pool: {event.prizePool}</span>
          </div>
        </div>

        {/* Card Content Body */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold mb-1">
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-purple-400" />
                {event.type} {event.minTeamSize ? `(${event.minTeamSize}-${event.maxTeamSize} Members)` : ''}
              </span>
              <span className="text-cyan-400/90 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-500/20">
                Fee: {event.registrationFee}
              </span>
            </div>

            <h3 className="text-lg font-bold font-display text-slate-100 group-hover:text-cyan-400 transition-colors line-clamp-1">
              {event.title}
            </h3>

            <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
              {event.shortDescription || event.description}
            </p>
          </div>

          {/* Metadata Grid */}
          <div className="space-y-2 text-xs text-slate-400 border-t border-slate-800/80 pt-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 truncate">
                <Calendar className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">{event.date}</span>
              </span>
              <span className="flex items-center gap-1.5 shrink-0">
                <Clock className="w-3.5 h-3.5 text-purple-400" />
                <span>{event.time}</span>
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{event.venue}</span>
              </span>
            </div>

            {/* Seat fill bar */}
            <div className="pt-1">
              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                <span>Seats Filled</span>
                <span className="font-semibold text-slate-300">
                  {event.seatsBooked} / {event.seatsTotal}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${percentFilled}%` }}
                />
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              onClick={() => setIsDetailOpen(true)}
              className="py-2.5 px-3 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 flex items-center justify-center gap-1.5 transition-all"
            >
              <Eye className="w-3.5 h-3.5 text-slate-400" /> View Rules
            </button>
            <button
              onClick={() => openRegistrationWithEvent(event.id)}
              className="py-2.5 px-3 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-md shadow-cyan-500/20 flex items-center justify-center gap-1 transition-all"
            >
              Register <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Deep Dive Event Detail Modal */}
      {isDetailOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto py-10">
          <div className="relative w-full max-w-2xl glass-panel rounded-3xl border border-cyan-500/30 shadow-2xl overflow-hidden p-6 md:p-8 my-auto">
            <button
              onClick={() => setIsDetailOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Poster Banner */}
            <div className="relative h-56 rounded-2xl overflow-hidden mb-6">
              <img
                src={event.poster}
                alt={event.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {event.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {event.department}
                  </span>
                </div>
                <h2 className="text-2xl font-black font-display text-white">{event.title}</h2>
              </div>
            </div>

            {/* Overview & Rules */}
            <div className="space-y-5 text-sm text-slate-300 max-h-[50vh] overflow-y-auto pr-2">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">Description</h4>
                <p className="text-slate-300 leading-relaxed text-xs md:text-sm">{event.description}</p>
              </div>

              {/* Prize breakdown */}
              <div className="grid grid-cols-3 gap-3 p-3.5 bg-slate-900/80 rounded-xl border border-slate-800 text-center">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">1st Prize</span>
                  <p className="font-bold text-amber-400 text-sm">{event.firstPrize || event.prizePool}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">2nd Prize</span>
                  <p className="font-bold text-slate-300 text-sm">{event.secondPrize || 'Trophy & Certificate'}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">3rd Prize</span>
                  <p className="font-bold text-slate-400 text-sm">{event.thirdPrize || 'Certificate'}</p>
                </div>
              </div>

              {/* Rules List */}
              {event.rules && event.rules.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-2">Rules & Guidelines</h4>
                  <ul className="space-y-1.5 list-disc list-inside text-xs text-slate-300">
                    {event.rules.map((rule, idx) => (
                      <li key={idx}>{rule}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Rounds info */}
              {event.rounds && event.rounds.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">Tournament Rounds</h4>
                  <div className="space-y-1">
                    {event.rounds.map((round, idx) => (
                      <div key={idx} className="p-2 rounded-lg bg-slate-900 text-xs font-medium text-slate-200">
                        {round}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Coordinators */}
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Student Coordinator</span>
                <p className="font-bold text-slate-100">{event.coordinatorName} ({event.coordinatorPhone})</p>
                <p className="text-slate-400">{event.coordinatorEmail}</p>
              </div>
            </div>

            {/* Modal Bottom CTA */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">
                Reg Fee: <strong className="text-white">{event.registrationFee}</strong>
              </span>
              <button
                onClick={() => {
                  setIsDetailOpen(false);
                  openRegistrationWithEvent(event.id);
                }}
                className="px-6 py-2.5 rounded-xl font-bold text-xs text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
              >
                Register Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
