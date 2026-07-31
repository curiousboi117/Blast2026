import React from 'react';
import { Zap, Calendar, MapPin, Award, CheckCircle2, User, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WorkshopsView: React.FC = () => {
  const { workshops, openRegistrationWithEvent } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30 uppercase tracking-widest">
          HANDS-ON LEARNING TRACKS
        </span>
        <h1 className="text-4xl sm:text-5xl font-black font-display text-white">
          Masterclass <span className="text-purple-400">Workshops</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Gain hands-on experience led by industry experts and researchers. Includes official Certificates of Participation signed by RVSIT AI Associations.
        </p>
      </div>

      {/* Workshops Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {workshops.map(ws => {
          const percentFilled = Math.min(100, Math.round((ws.seatsBooked / ws.seatsTotal) * 100));

          return (
            <div
              key={ws.id}
              className="glass-card rounded-3xl overflow-hidden border border-slate-800 hover:border-purple-500/40 transition-all p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Poster & Header */}
                <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-900">
                  <img
                    src={ws.poster}
                    alt={ws.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                    <span className="px-3 py-1 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold backdrop-blur-md">
                      {ws.fee}
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1 backdrop-blur-md">
                      <Award className="w-3 h-3" /> Certificate Included
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-bold font-display text-white">{ws.title}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{ws.description}</p>
                </div>

                {/* Speaker Info Card */}
                <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
                  <img
                    src={ws.speakerImage}
                    alt={ws.speakerName}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border border-purple-500/40"
                  />
                  <div>
                    <h5 className="font-bold text-slate-100 text-xs">{ws.speakerName}</h5>
                    <p className="text-[11px] text-purple-300 font-medium">{ws.speakerRole}</p>
                    <p className="text-[10px] text-slate-400">{ws.speakerCompany}</p>
                  </div>
                </div>

                {/* Key Highlights */}
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-purple-400 mb-2">Key Takeaways</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {ws.highlights.map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                        <span className="text-[11px]">{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Seat Progress & Enrollment CTA */}
              <div className="border-t border-slate-800/80 pt-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" /> {ws.date} ({ws.time})
                  </span>
                  <span className="font-semibold text-slate-300">
                    {ws.seatsBooked}/{ws.seatsTotal} Seats
                  </span>
                </div>

                {/* Seat Meter */}
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-cyan-500"
                    style={{ width: `${percentFilled}%` }}
                  />
                </div>

                <button
                  onClick={() => openRegistrationWithEvent(ws.id)}
                  className="w-full py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 shadow-lg shadow-purple-600/20 flex items-center justify-center gap-2 transition-all"
                >
                  Enroll in Workshop <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
