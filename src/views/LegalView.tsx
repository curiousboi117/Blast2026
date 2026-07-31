import React from 'react';

export const LegalView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-slate-300 text-xs leading-relaxed">
      <h1 className="text-3xl font-black font-display text-white">Privacy Policy & Terms of Service</h1>
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-cyan-400">1. Registration Data Usage</h3>
        <p>
          Data collected during registration for BLAST 2026 (including participant names, emails, roll numbers, and college affiliations) is strictly used for event coordination, pass verification, and certificate generation by RVS Institute of Technology.
        </p>
        <h3 className="text-base font-bold text-cyan-400">2. Code of Conduct</h3>
        <p>
          All delegates must maintain professional decorum, respect campus infrastructure, and adhere to competition rules set forth by event coordinators. Plagiarism or unfair practices lead to disqualification.
        </p>
      </div>
    </div>
  );
};
