import React from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NotFoundView: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-6">
      <div className="w-16 h-16 rounded-3xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-3xl font-black">
        404
      </div>
      <h1 className="text-4xl font-black font-display text-white">Lost in the Cyber Void</h1>
      <p className="text-xs text-slate-400 max-w-sm">
        The symposium page you are searching for does not exist or has moved to a new temporal coordinate.
      </p>
      <button
        onClick={() => setCurrentView('home')}
        className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" /> Return to BLAST 2026 Home
      </button>
    </div>
  );
};
