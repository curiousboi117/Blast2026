import React, { useState, useEffect } from 'react';
import { X, Users, User, Building, Mail, Phone, Hash, Calendar, CheckCircle2, AlertCircle, Sparkles, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { TicketPassModal } from './TicketPassModal';
import { Registration } from '../types';

export const RegistrationModal: React.FC = () => {
  const {
    isRegistrationModalOpen,
    setIsRegistrationModalOpen,
    registrationTargetEventId,
    events,
    workshops,
    addRegistration,
    user,
    setActivePassRegistration
  } = useApp();

  const [registrationType, setRegistrationType] = useState<'Individual' | 'Team'>('Individual');
  
  // Primary Participant State
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [college, setCollege] = useState(user?.college || 'RVS Institute of Technology');
  const [department, setDepartment] = useState(user?.department || 'Artificial Intelligence & Data Science');
  const [yearOfStudy, setYearOfStudy] = useState(user?.yearOfStudy || '3rd Year');
  const [registerNumber, setRegisterNumber] = useState(user?.registerNumber || '');

  // Team State
  const [teamName, setTeamName] = useState('');
  const [teamMembers, setTeamMembers] = useState([
    { fullName: '', email: '', phone: '', registerNumber: '' },
    { fullName: '', email: '', phone: '', registerNumber: '' }
  ]); // Start with 2 additional members (Total 3 including primary lead)

  // Event & Workshop selection
  const [selectedEventIds, setSelectedEventIds] = useState<string[]>([]);
  const [selectedWorkshopIds, setSelectedWorkshopIds] = useState<string[]>([]);

  const [formError, setFormError] = useState<string | null>(null);
  const [generatedPass, setGeneratedPass] = useState<Registration | null>(null);

  useEffect(() => {
    if (registrationTargetEventId) {
      if (events.some(e => e.id === registrationTargetEventId)) {
        setSelectedEventIds([registrationTargetEventId]);
      } else if (workshops.some(w => w.id === registrationTargetEventId)) {
        setSelectedWorkshopIds([registrationTargetEventId]);
      }
    }
  }, [registrationTargetEventId, events, workshops]);

  if (!isRegistrationModalOpen) return null;

  const handleAddTeamMember = () => {
    if (teamMembers.length < 4) { // Max 4 extra members = Total 5 including team lead
      setTeamMembers([...teamMembers, { fullName: '', email: '', phone: '', registerNumber: '' }]);
    }
  };

  const handleRemoveTeamMember = (index: number) => {
    if (teamMembers.length > 2) { // Keep min 2 extra members = Total 3 including team lead
      setTeamMembers(teamMembers.filter((_, i) => i !== index));
    }
  };

  const handleUpdateMember = (index: number, field: string, val: string) => {
    const updated = [...teamMembers];
    updated[index] = { ...updated[index], [field]: val };
    setTeamMembers(updated);
  };

  const toggleEventSelection = (id: string) => {
    setSelectedEventIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleWorkshopSelection = (id: string) => {
    setSelectedWorkshopIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Validation
    if (!fullName.trim() || !email.trim() || !phone.trim() || !college.trim() || !registerNumber.trim()) {
      setFormError('Please fill in all primary participant details.');
      return;
    }

    if (selectedEventIds.length === 0 && selectedWorkshopIds.length === 0) {
      setFormError('Please select at least one Event or Workshop to participate in.');
      return;
    }

    if (registrationType === 'Team') {
      if (!teamName.trim()) {
        setFormError('Please enter your Team Name.');
        return;
      }

      const totalTeamCount = 1 + teamMembers.length; // Lead + extra members
      if (totalTeamCount < 3 || totalTeamCount > 5) {
        setFormError('Team registration requires a minimum of 3 and maximum of 5 members.');
        return;
      }

      for (let i = 0; i < teamMembers.length; i++) {
        const m = teamMembers[i];
        if (!m.fullName.trim() || !m.email.trim() || !m.registerNumber.trim()) {
          setFormError(`Please complete all details for Team Member ${i + 2}.`);
          return;
        }
      }
    }

    // Submit registration
    const newRegistration = addRegistration({
      registrationType,
      primaryParticipant: {
        fullName,
        email,
        phone,
        college,
        department,
        yearOfStudy,
        registerNumber
      },
      teamName: registrationType === 'Team' ? teamName : undefined,
      teamMembers: registrationType === 'Team' ? teamMembers : undefined,
      selectedEvents: selectedEventIds,
      selectedWorkshops: selectedWorkshopIds
    });

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // Ignore if confetti fails
    }

    setGeneratedPass(newRegistration);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto py-10">
        <div className="relative w-full max-w-3xl glass-panel rounded-3xl border border-cyan-500/30 shadow-2xl overflow-hidden p-6 md:p-8 my-auto">
          <button
            onClick={() => setIsRegistrationModalOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Official Registration Portal
            </span>
            <h2 className="text-2xl md:text-3xl font-black font-display text-white">
              Register for BLAST <span className="text-cyan-400">2026</span>
            </h2>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              National Level Symposium • RVS Institute of Technology • Deadline: <span className="text-cyan-300 font-semibold">28th Aug 2026</span>
            </p>
          </div>

          {/* Registration Type Toggle */}
          <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-800 mb-6">
            <button
              type="button"
              onClick={() => setRegistrationType('Individual')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                registrationType === 'Individual'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <User className="w-4 h-4" /> Individual Registration
            </button>
            <button
              type="button"
              onClick={() => setRegistrationType('Team')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                registrationType === 'Team'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" /> Team Registration (Min 3 - Max 5)
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Primary Student Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <User className="w-4 h-4 text-cyan-400" /> Participant Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="e.g. Alex Parker"
                    className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500 rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="alex@college.edu"
                    className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500 rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500 rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">College Name * (Open to any college)</label>
                  <input
                    type="text"
                    required
                    value={college}
                    onChange={e => setCollege(e.target.value)}
                    placeholder="e.g. RVS Institute of Technology"
                    className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500 rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Department & Branch *</label>
                  <input
                    type="text"
                    required
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                    placeholder="e.g. AI & Data Science / CSE"
                    className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500 rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Register / Roll Number *</label>
                  <input
                    type="text"
                    required
                    value={registerNumber}
                    onChange={e => setRegisterNumber(e.target.value)}
                    placeholder="e.g. 921323104088"
                    className="w-full bg-slate-900/80 border border-slate-800 focus:border-cyan-500 rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Team Members Section if Team selected */}
            {registrationType === 'Team' && (
              <div className="space-y-4 pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Users className="w-4 h-4 text-purple-400" /> Team Roster (Total {1 + teamMembers.length} Members)
                  </h3>
                  <span className="text-xs text-purple-400 font-semibold">Min 3 • Max 5 Members</span>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Team Name *</label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={e => setTeamName(e.target.value)}
                    placeholder="e.g. Neural Nexus"
                    className="w-full bg-slate-900/80 border border-slate-800 focus:border-purple-500 rounded-xl px-3.5 py-2 text-sm text-slate-100 placeholder-slate-600 outline-none"
                  />
                </div>

                {/* Additional Team Members list */}
                <div className="space-y-3">
                  {teamMembers.map((member, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 relative">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-cyan-400">Member {idx + 2}</span>
                        {teamMembers.length > 2 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveTeamMember(idx)}
                            className="text-[11px] text-rose-400 hover:underline"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          placeholder="Full Name"
                          value={member.fullName}
                          onChange={e => handleUpdateMember(idx, 'fullName', e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100"
                        />
                        <input
                          type="email"
                          placeholder="Email"
                          value={member.email}
                          onChange={e => handleUpdateMember(idx, 'email', e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100"
                        />
                        <input
                          type="text"
                          placeholder="Register No"
                          value={member.registerNumber}
                          onChange={e => handleUpdateMember(idx, 'registerNumber', e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {teamMembers.length < 4 && (
                  <button
                    type="button"
                    onClick={handleAddTeamMember}
                    className="w-full py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-cyan-500/30 transition-all"
                  >
                    + Add Team Member ({1 + teamMembers.length} / 5)
                  </button>
                )}
              </div>
            )}

            {/* Event & Workshop Selection Checkboxes */}
            <div className="space-y-4 pt-2 border-t border-slate-800">
              <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" /> Select Events & Workshops to Join
              </h3>

              <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                <p className="text-xs font-bold text-cyan-400 uppercase">Symposium Events</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {events.map(ev => {
                    const isSelected = selectedEventIds.includes(ev.id);
                    return (
                      <label
                        key={ev.id}
                        onClick={() => toggleEventSelection(ev.id)}
                        className={`flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300'
                            : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {}}
                            className="rounded accent-cyan-500"
                          />
                          <span className="font-bold truncate">{ev.title}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono ml-2 shrink-0">{ev.category}</span>
                      </label>
                    );
                  })}
                </div>

                <p className="text-xs font-bold text-purple-400 uppercase mt-4">Hands-On Workshops</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {workshops.map(ws => {
                    const isSelected = selectedWorkshopIds.includes(ws.id);
                    return (
                      <label
                        key={ws.id}
                        onClick={() => toggleWorkshopSelection(ws.id)}
                        className={`flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-purple-950/40 border-purple-500 text-purple-300'
                            : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {}}
                            className="rounded accent-purple-500"
                          />
                          <span className="font-bold truncate">{ws.title}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono ml-2 shrink-0">{ws.fee}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Error Banner */}
            {formError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 hover:from-cyan-300 hover:to-purple-300 shadow-xl shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" /> Generate Official BLAST 2026 Pass
              </button>
              <p className="text-[11px] text-slate-500 text-center mt-2">
                Instant registration pass with QR code generated immediately upon submission. No online payment required.
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Generated Pass Modal */}
      {generatedPass && (
        <TicketPassModal
          registration={generatedPass}
          onClose={() => {
            setGeneratedPass(null);
            setIsRegistrationModalOpen(false);
          }}
        />
      )}
    </>
  );
};
