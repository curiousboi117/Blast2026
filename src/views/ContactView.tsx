import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Bus, Navigation, Clock } from 'lucide-react';
import { SYMPOSIUM_DETAILS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const ContactView: React.FC = () => {
  const { showToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Your message has been sent to the RVSIT BLAST 2026 team!');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase tracking-widest">
          GET IN TOUCH
        </span>
        <h1 className="text-4xl font-black font-display text-white">
          Contact <span className="text-cyan-400">RVSIT Helpdesk</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Have queries about registration, accommodation, or event rules? Reach out to student and faculty conveners.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div className="p-8 rounded-3xl glass-panel border border-slate-800 space-y-6">
          <h3 className="text-xl font-bold font-display text-white">Send Us a Direct Message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Alex Parker"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="alex@college.edu"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Message / Query</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="How can we help you?"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white outline-none focus:border-cyan-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-bold text-xs text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        </div>

        {/* Location & Contact Info */}
        <div className="space-y-6">
          <div className="p-8 rounded-3xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-xl font-bold font-display text-white">Campus Information</h3>
            <div className="space-y-3 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span><strong>RVS Institute of Technology</strong><br />{SYMPOSIUM_DETAILS.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                <span>+91 98765 43210 (AI&DS) • +91 91234 56789 (AI&ML)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>blast2026@rvsit.ac.in</span>
              </p>
            </div>
          </div>

          {/* Transport Guide */}
          <div className="p-6 rounded-3xl glass-card border border-slate-800 space-y-3">
            <h4 className="text-sm font-bold text-cyan-400 flex items-center gap-2">
              <Bus className="w-4 h-4" /> Campus Bus Route & Connectivity
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Free college shuttle buses available from Dindigul Central Bus Stand & Railway Station every 15 minutes between 07:00 AM and 09:30 AM on 28th & 29th August.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
