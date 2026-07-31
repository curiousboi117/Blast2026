import React, { useState } from 'react';
import { Sparkles, MapPin, Phone, Mail, Send, Shield, ExternalLink, Heart } from 'lucide-react';
import { useApp, AppView } from '../context/AppContext';
import { SYMPOSIUM_DETAILS } from '../data/mockData';

export const Footer: React.FC = () => {
  const { setCurrentView, showToast } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast(`Subscribed! Updates will be sent to ${newsletterEmail}`);
    setNewsletterEmail('');
  };

  const handleNavClick = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800 text-slate-300 pt-16 pb-8 overflow-hidden z-10">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1: Brand & College Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-slate-950 font-black">
                <Sparkles className="w-5 h-5 text-slate-950" />
              </div>
              <div>
                <h3 className="text-2xl font-black font-display text-white tracking-tight">
                  BLAST <span className="text-cyan-400">2026</span>
                </h3>
                <p className="text-xs text-slate-400 font-medium">{SYMPOSIUM_DETAILS.tagline}</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              National Level Technical & Non-Technical Symposium hosted by the Departments of{' '}
              <strong className="text-slate-200">Artificial Intelligence & Data Science (Nexaura)</strong> and{' '}
              <strong className="text-slate-200">Artificial Intelligence & Machine Learning (Zynex)</strong> at RVS Institute of Technology.
            </p>

            <div className="space-y-1.5 text-xs text-slate-400 pt-2">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{SYMPOSIUM_DETAILS.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                <span>+91 98765 43210 / +91 91234 56789</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>blast2026@rvsit.ac.in</span>
              </p>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Navigation</h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Home Landing', view: 'home' as AppView },
                { label: 'About RVSIT', view: 'about' as AppView },
                { label: 'All Events', view: 'events' as AppView },
                { label: 'Workshops', view: 'workshops' as AppView },
                { label: 'Interactive Schedule', view: 'schedule' as AppView },
                { label: 'Registration Pass', view: 'registration' as AppView }
              ].map(item => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNavClick(item.view)}
                    className="hover:text-cyan-400 transition-colors text-slate-400"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Event Tracks */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">Event Categories</h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Technical Events', view: 'technical' as AppView },
                { label: 'Non Technical Events', view: 'non-technical' as AppView },
                { label: 'Gaming Tournaments', view: 'gaming' as AppView },
                { label: 'Participant Dashboard', view: 'dashboard' as AppView },
                { label: 'Sponsors & Partners', view: 'sponsors' as AppView },
                { label: 'FAQ & Venue Map', view: 'faq' as AppView }
              ].map(item => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNavClick(item.view)}
                    className="hover:text-purple-400 transition-colors text-slate-400"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Symposium Newsletter</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to get real-time announcements, lobby credentials, and prize pool updates.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                placeholder="Enter student email..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center gap-1.5 transition-all"
              >
                <Send className="w-3.5 h-3.5" /> Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 BLAST — RVS Institute of Technology. All Rights Reserved.</p>

          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNavClick('legal')}
              className="hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => handleNavClick('legal')}
              className="hover:text-slate-300 transition-colors"
            >
              Terms of Service
            </button>
            <span>•</span>
            <button
              onClick={() => handleNavClick('login')}
              className="hover:text-purple-400 transition-colors"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
