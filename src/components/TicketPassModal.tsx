import React from 'react';
import { X, Download, Printer, QrCode, CheckCircle2, ShieldCheck, MapPin, Calendar, Award } from 'lucide-react';
import { Registration } from '../types';
import { SYMPOSIUM_DETAILS } from '../data/mockData';

interface TicketPassModalProps {
  registration: Registration | null;
  onClose: () => void;
}

export const TicketPassModal: React.FC<TicketPassModalProps> = ({ registration, onClose }) => {
  if (!registration) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-panel rounded-3xl border border-cyan-500/30 shadow-2xl overflow-hidden p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Printable Pass Container */}
        <div id="printable-pass" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-xl">
          {/* Top Decorative Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 uppercase mb-1">
                OFFICIAL SYMPOSIUM PASS
              </span>
              <h3 className="text-2xl font-black font-display tracking-tight text-white flex items-center gap-2">
                BLAST <span className="text-cyan-400">2026</span>
              </h3>
              <p className="text-xs text-slate-400">{SYMPOSIUM_DETAILS.college}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-500">Pass Serial</span>
              <p className="font-mono text-sm font-bold text-cyan-400">{registration.id}</p>
            </div>
          </div>

          {/* Participant Info Grid */}
          <div className="grid grid-cols-2 gap-4 my-5 py-3 bg-slate-950/60 rounded-xl p-4 border border-slate-800/80">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Participant Name</p>
              <p className="font-bold text-slate-100 text-sm">{registration.primaryParticipant.fullName}</p>
            </div>

            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Registration Type</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-400">
                {registration.registrationType} {registration.teamName ? `(${registration.teamName})` : ''}
              </span>
            </div>

            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">College & Dept</p>
              <p className="text-xs text-slate-300 font-medium truncate">
                {registration.primaryParticipant.college}
              </p>
              <p className="text-[11px] text-slate-400">{registration.primaryParticipant.department}</p>
            </div>

            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">Register No / Year</p>
              <p className="text-xs text-slate-300 font-medium">
                {registration.primaryParticipant.registerNumber} ({registration.primaryParticipant.yearOfStudy})
              </p>
            </div>
          </div>

          {/* Schedule & Venue Info */}
          <div className="flex items-center justify-between text-xs text-slate-300 bg-cyan-950/20 border border-cyan-500/20 rounded-xl p-3 mb-5">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>28th & 29th Aug 2026</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-purple-400" />
              <span>RVSIT Campus, Dindigul</span>
            </div>
          </div>

          {/* QR Code & Verification Watermark */}
          <div className="flex items-center justify-between border-t border-slate-800 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-white p-1 rounded-lg flex items-center justify-center">
                {/* Simulated QR Code SVG */}
                <QrCode className="w-full h-full text-slate-950" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 text-xs font-bold text-emerald-400">
                  <ShieldCheck className="w-4 h-4" /> Validated Pass
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Show QR code at check-in counter</p>
                <p className="text-[10px] text-cyan-400/80 font-mono mt-0.5">AUTH-KEY: RVSIT-BLAST-2026-VERIFIED</p>
              </div>
            </div>

            <div className="text-right">
              <div className="w-12 h-12 rounded-full border border-cyan-500/30 flex items-center justify-center bg-cyan-500/10 ml-auto">
                <Award className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 mt-6">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl font-semibold text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-2 transition-all"
          >
            <Printer className="w-4 h-4" /> Print / Save PDF
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white shadow-lg shadow-cyan-500/20 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
