import React, { useState } from 'react';
import { MessageSquare, Phone, Send, X, ArrowUp, Sparkles, HelpCircle } from 'lucide-react';
import { SYMPOSIUM_DETAILS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const FloatingHelp: React.FC = () => {
  const { setCurrentView, showToast } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Hello! Welcome to BLAST 2026. How can I assist you with events, workshops, or venue directions?' }
  ]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userText = query.trim();
    setQuery('');
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);

    // Simulated instant AI answer
    setTimeout(() => {
      let botResponse = 'Thanks for reaching out! You can register directly through the Registration page or view the interactive Schedule.';
      const lower = userText.toLowerCase();

      if (lower.includes('date') || lower.includes('when')) {
        botResponse = 'BLAST 2026 will be held on 28th & 29th August 2026 at RVS Institute of Technology campus.';
      } else if (lower.includes('prize') || lower.includes('money')) {
        botResponse = 'The total prize pool across technical, non-technical, and gaming events exceeds ₹1,50,000!';
      } else if (lower.includes('payment') || lower.includes('fee')) {
        botResponse = 'Registration is free of online payment hassles. You receive an official pass ID instantly upon submission.';
      } else if (lower.includes('bgmi') || lower.includes('valorant')) {
        botResponse = 'BGMI Squad battle takes place on Day 1 (28th Aug), and Valorant 5v5 LAN tournament takes place on Day 2 (29th Aug).';
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Back to Top Floating Button */}
      <button
        onClick={scrollToTop}
        className="p-3 rounded-full glass-panel border border-cyan-500/30 text-slate-300 hover:text-white hover:border-cyan-400 shadow-lg shadow-black/50 transition-all hover:scale-110"
        title="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Floating Chat Popover */}
      {isOpen && (
        <div className="w-80 sm:w-96 glass-panel rounded-3xl border border-cyan-500/40 shadow-2xl overflow-hidden p-4 mb-2 animate-fadeIn">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">BLAST 2026 AI Assistant</h4>
                <p className="text-[10px] text-slate-400">RVSIT Helpdesk • Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-56 overflow-y-auto my-3 space-y-2 pr-1 text-xs">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-2xl max-w-[85%] leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-cyan-500 text-slate-950 font-medium ml-auto rounded-br-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 mr-auto rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Quick contact buttons */}
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => {
                showToast('Connecting to Student Helpline: +91 98765 43210');
              }}
              className="flex-1 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-300 font-semibold flex items-center justify-center gap-1"
            >
              <Phone className="w-3 h-3 text-cyan-400" /> Phone Helpline
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                setCurrentView('contact');
              }}
              className="flex-1 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-300 font-semibold flex items-center justify-center gap-1"
            >
              <HelpCircle className="w-3 h-3 text-purple-400" /> FAQ & Map
            </button>
          </div>

          {/* Chat Form */}
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Main Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-xs shadow-xl shadow-cyan-500/30 flex items-center gap-2 transition-all hover:scale-105"
      >
        <MessageSquare className="w-4 h-4" />
        <span>Helpdesk</span>
      </button>
    </div>
  );
};
