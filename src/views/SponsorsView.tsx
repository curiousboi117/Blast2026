import React, { useState } from 'react';
import { Award, ExternalLink, Sparkles, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SponsorsView: React.FC = () => {
  const { sponsors, showToast } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  const handleSponsorRequest = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Sponsorship request submitted for ${companyName}. Our team will contact ${contactEmail}.`);
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase tracking-widest">
          INDUSTRY PARTNERS
        </span>
        <h1 className="text-4xl sm:text-5xl font-black font-display text-white">
          Sponsors & <span className="text-amber-400">Partners</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          BLAST 2026 is proud to partner with leading technology pioneers, developer communities, and industry innovators.
        </p>
      </div>

      {/* Sponsors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sponsors.map(sp => (
          <div key={sp.id} className="p-6 rounded-3xl glass-card border border-slate-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {sp.category}
                </span>
              </div>
              <img src={sp.logo} alt={sp.name} referrerPolicy="no-referrer" className="w-16 h-16 rounded-2xl object-cover border border-slate-700" />
              <h3 className="text-xl font-bold font-display text-white">{sp.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{sp.description}</p>
            </div>

            <a
              href={sp.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 pt-2"
            >
              Visit Website <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>

      {/* Sponsorship Prospectus Callout */}
      <div className="p-8 rounded-3xl glass-panel border border-cyan-500/30 text-center space-y-4 max-w-2xl mx-auto">
        <Sparkles className="w-8 h-8 text-cyan-400 mx-auto" />
        <h3 className="text-2xl font-bold font-display text-white">Interested in Sponsoring BLAST 2026?</h3>
        <p className="text-xs text-slate-400">
          Connect with 2,500+ top engineering talent and showcase your brand on campus.
        </p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs uppercase tracking-wider"
        >
          Become a Sponsor
        </button>
      </div>

      {/* Sponsor Pitch Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md glass-panel rounded-3xl p-6 border border-cyan-500/30 space-y-4">
            <h3 className="text-lg font-bold text-white">Sponsorship Prospectus</h3>
            <form onSubmit={handleSponsorRequest} className="space-y-3">
              <input
                type="text"
                required
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                placeholder="Company / Organization Name"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              />
              <input
                type="email"
                required
                value={contactEmail}
                onChange={e => setContactEmail(e.target.value)}
                placeholder="Official Email Address"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white"
              />
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2 rounded-xl bg-slate-900 text-slate-400 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold"
                >
                  Submit Prospectus
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
