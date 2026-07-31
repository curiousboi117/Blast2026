import React from 'react';
import { Building, Award, Sparkles, MapPin, CheckCircle2, GraduationCap, Star } from 'lucide-react';
import { SYMPOSIUM_DETAILS } from '../data/mockData';
import hodImg from "../assets/faculty/hod.jpg";
import principalImg from "../assets/faculty/principal.jpg";

export const AboutView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-blue-600/10 text-blue-400 border border-blue-500/30 uppercase tracking-widest">
          ABOUT BLAST 2026
        </span>
        <h1 className="text-4xl sm:text-5xl font-black font-display text-white">
          Where Innovation Meets <span className="text-blue-500">Competition</span>
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          RVS Institute of Technology is proud to host the national level symposium BLAST 2026, bringing together 2,500+ brilliant minds from engineering and technical institutions across the nation.
        </p>
      </div>

      {/* College & Department Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-3xl glass-panel border border-blue-500/20 space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
            <Building className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold font-display text-white">RVS Institute of Technology</h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            RVS Institute of Technology (RVSIT) is a premier engineering institution known for state-of-the-art research laboratories, industry partnerships, and academic excellence in emerging technologies.
          </p>
          <div className="flex items-center gap-2 text-xs text-blue-400 font-semibold pt-2">
            <MapPin className="w-4 h-4" /> RVS Institute of Technology Arupadai Veedu, Trichy Rd, Campus, Kannampalayam, Coimbatore, Tamil Nadu 641402
          </div>
        </div>

        <div className="p-8 rounded-3xl glass-panel border border-blue-500/20 space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold font-display text-white">Departments of AI&DS and AI&ML</h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            The Departments of Artificial Intelligence & Data Science (Nexaura) and Artificial Intelligence & Machine Learning (Zynex) stand at the forefront of AI research, cloud computing, and real-world system deployments.
          </p>
          <div className="flex items-center gap-2 text-xs text-blue-400 font-semibold pt-2">
            <Award className="w-4 h-4" /> Accredited Laboratories & High-Performance AI Computing Clusters
          </div>
        </div>
      </div>

      {/* RVS Leadership & Convenors Grid */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h3 className="text-3xl font-black font-display text-white">Symposium Leadership & Dignitaries</h3>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            Under the visionary guidance of the campus principal and research leaders of RVS Institute of Technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Principal */}
          <div className="p-6 rounded-3xl glass-card border border-blue-500/20 text-center space-y-4 hover:border-blue-500 transition-all shadow-xl group">
            <div className="relative w-24 h-24 mx-auto">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                alt="Dr. S. VIJAYAN"
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-2xl object-cover mx-auto border-2 border-blue-500/40 shadow-lg group-hover:scale-105 transition-transform"
              />
              <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-1.5 rounded-full shadow-lg">
                <GraduationCap className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white text-lg">Dr. S. VIJAYAN</h4>
              <p className="text-xs text-blue-400 font-bold">B.E., M.E., Ph.D.</p>
              <p className="text-xs text-slate-300 font-semibold mt-1">Principal</p>
              <p className="text-[11px] text-slate-400 mt-0.5">RVS Technical Campus - Coimbatore</p>
            </div>
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-center gap-1">
              <Star className="w-3.5 h-3.5 text-blue-400 fill-current" />
              <span>Patron & Chief Academic Mentor</span>
            </div>
          </div>

          {/* Dean R&D & HOD */}
          <div className="p-6 rounded-3xl glass-card border border-blue-500/20 text-center space-y-4 hover:border-blue-500 transition-all shadow-xl group">
            <div className="relative w-24 h-24 mx-auto">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
                alt="Dr. S. R. Mugunthan"
                referrerPolicy="no-referrer"
                className="w-24 h-24 rounded-2xl object-cover mx-auto border-2 border-blue-500/40 shadow-lg group-hover:scale-105 transition-transform"
              />
              <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-1.5 rounded-full shadow-lg">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white text-lg">Dr. S. R. Mugunthan</h4>
              <p className="text-xs text-blue-400 font-bold">B.E.(CSE)., M.E(CSE)., Ph.D.</p>
              <p className="text-xs text-slate-300 font-semibold mt-1">Dean Research & Development (R&D)</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Professor & Head of the Department</p>
            </div>
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-center gap-1">
              <Star className="w-3.5 h-3.5 text-blue-400 fill-current" />
              <span>Symposium General Chairman</span>
            </div>
          </div>

          {/* Department Associations */}
          <div className="p-6 rounded-3xl glass-card border border-blue-500/20 text-center space-y-4 hover:border-blue-500 transition-all shadow-xl flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-lg">Nexaura & Zynex Associations</h4>
              <p className="text-xs text-slate-300">Student & Faculty Organising Committees</p>
              <div className="space-y-2 text-left pt-2">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                  <span className="font-bold text-white">Nexaura</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-blue-600/20 text-blue-400 font-bold">AI & DS Dept</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                  <span className="font-bold text-white">Zynex</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-sky-600/20 text-sky-400 font-bold">AI & ML Dept</span>
                </div>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Faculty & Student Convenors Team</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
