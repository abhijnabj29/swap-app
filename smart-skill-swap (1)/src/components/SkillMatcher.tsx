import React, { useState } from 'react';
import { User, UserSkill, Skill, Session } from '../types';
import { Sparkles, Calendar, MessageSquare, ShieldCheck, UserCheck, Search, Filter, HelpCircle } from 'lucide-react';

interface MatcherProps {
  currentUser: User;
  allUsers: User[];
  userSkills: UserSkill[];
  skillsList: Skill[];
  onBookSession: (matchId: number, teacherId: number, learnerId: number, skillName: string, startTime: string, endTime: string) => void;
  onStartChat: (peerId: number) => void;
  sessions: Session[];
}

export default function SkillMatcher({
  currentUser,
  allUsers,
  userSkills,
  skillsList,
  onBookSession,
  onStartChat,
  sessions
}: MatcherProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [activeBookingMatch, setActiveBookingMatch] = useState<any | null>(null);

  // Booking Form States
  const [bookingDate, setBookingDate] = useState('2026-05-25');
  const [bookingStart, setBookingStart] = useState('18:00');
  const [bookingEnd, setBookingEnd] = useState('19:00');

  // Intelligent matching computation algorithm
  const computeMatches = () => {
    const peers = allUsers.filter(u => u.id !== currentUser.id && u.role !== 'Admin' && u.status === 'Active');
    
    // Get current user teaching list
    const myteach = userSkills.filter(s => s.userId === currentUser.id && s.type === 'TEACH').map(s => s.skillId);
    // Get current user learning list
    const mylearn = userSkills.filter(s => s.userId === currentUser.id && s.type === 'LEARN').map(s => s.skillId);

    return peers.map(peer => {
      // Get peer teaching list
      const peerTeach = userSkills.filter(s => s.userId === peer.id && s.type === 'TEACH');
      const peerTeachIds = peerTeach.map(s => s.skillId);
      // Get peer learning list
      const peerLearn = userSkills.filter(s => s.userId === peer.id && s.type === 'LEARN');
      const peerLearnIds = peerLearn.map(s => s.skillId);

      // Calculations
      // Dual match: I teach what they learn AND they teach what I learn
      const dualMatchLearnId = peerLearnIds.find(id => myteach.includes(id));
      const dualMatchTeachId = peerTeachIds.find(id => mylearn.includes(id));

      const dualTeachSkill = skillsList.find(s => s.id === dualMatchLearnId)?.name || '';
      const dualLearnSkill = skillsList.find(s => s.id === dualMatchTeachId)?.name || '';

      let matchPercentage = 50; // Base score for profile linkage
      let compatibilityScore = 70;
      let matchType: 'Dual' | 'One-Way' = 'One-Way';
      let teachSkill = dualTeachSkill || (peerLearn.length > 0 ? skillsList.find(s => s.id === peerLearn[0].skillId)?.name : 'C / C++') || '';
      let learnSkill = dualLearnSkill || (peerTeach.length > 0 ? skillsList.find(s => s.id === peerTeach[0].skillId)?.name : 'Python Programming') || '';

      if (dualMatchLearnId && dualMatchTeachId) {
        matchPercentage = 95;
        compatibilityScore = 98;
        matchType = 'Dual';
      } else if (dualMatchLearnId) {
        matchPercentage = 75;
        compatibilityScore = 80;
        teachSkill = dualTeachSkill;
      } else if (dualMatchTeachId) {
        matchPercentage = 70;
        compatibilityScore = 78;
        learnSkill = dualLearnSkill;
      }

      // Check level congruency
      let levelMatch: 'High' | 'Medium' | 'Low' = 'Medium';
      const myLearnLevel = userSkills.find(s => s.userId === currentUser.id && s.type === 'LEARN')?.skillLevel;
      const peerTeachLevel = userSkills.find(s => s.userId === peer.id && s.type === 'TEACH' && s.skillId === dualMatchTeachId)?.skillLevel;
      
      if (myLearnLevel && peerTeachLevel) {
        if (myLearnLevel === 'Beginner' && peerTeachLevel === 'Advanced') {
          levelMatch = 'High';
          matchPercentage += 3;
        } else if (myLearnLevel === peerTeachLevel) {
          levelMatch = 'Medium';
          matchPercentage += 1;
        } else {
          levelMatch = 'Low';
        }
      }

      // Availabilities congruency rating
      const isOptimalAvail = peer.availability.toLowerCase().includes('weekend') && currentUser.availability.toLowerCase().includes('weekend');
      const availabilityMatch: 'Optimal' | 'Compatible' | 'Conflict' = isOptimalAvail ? 'Optimal' : 'Compatible';
      if (isOptimalAvail) matchPercentage += 2;

      return {
        peer,
        teachSkill, // Skill peer teaches to me (which I want to learn)
        learnSkill, // Skill peer learns from me (which I want to teach)
        matchPercentage: Math.min(matchPercentage, 100),
        compatibilityScore,
        matchType,
        levelMatch,
        availabilityMatch
      };
    });
  };

  const rawMatches = computeMatches();
  
  // Filter matches based on search and filters
  const filteredMatches = rawMatches.filter(m => {
    const matchesSearch = m.peer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.teachSkill.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.learnSkill.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = levelFilter === 'all' || m.levelMatch.toLowerCase() === levelFilter.toLowerCase();
    
    return matchesSearch && matchesLevel;
  });

  // Calculate booking duration on changes
  const calculateDuration = (start: string, end: string) => {
    try {
      const [sh, sm] = start.split(':').map(Number);
      const [eh, em] = end.split(':').map(Number);
      const diff = (eh * 60 + em) - (sh * 60 + sm);
      return diff > 0 ? diff : 0;
    } catch {
      return 60;
    }
  };

  const currentDuration = calculateDuration(bookingStart, bookingEnd);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeBookingMatch) return;
    
    const startStr = `${bookingDate}T${bookingStart}:00Z`;
    const endStr = `${bookingDate}T${bookingEnd}:00Z`;

    if (currentDuration <= 0) {
      alert("End time must be after Start time!");
      return;
    }

    onBookSession(
      activeBookingMatch.peer.id * 10 + 1, // Simulated MatchId
      activeBookingMatch.peer.id, // Teacher (them)
      currentUser.id, // Learner (me)
      activeBookingMatch.teachSkill, // What they teach me
      startStr,
      endStr
    );

    setActiveBookingMatch(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-6 text-white shadow-sm">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-300 fill-yellow-300" />
          Intelligent Swapper Recommendations Engine
        </h2>
        <p className="text-violet-100 text-xs mt-1 leading-relaxed max-w-2xl">
          By matching cross-interest teaching credentials, our matching system links compatible partners based on skill proficiency profiles, tutoring quality indexes, and schedule alignments.
        </p>
      </div>

      {/* Query Tools */}
      <div className="flex flex-col md:flex-row gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors">
        <div className="flex-1 relative">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search matching peers by name or language skill..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white"
          />
        </div>
        
        <div className="flex gap-2">
          <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-xl">
            <Filter className="w-3.5 h-3.5 text-indigo-500" />
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="text-xs font-semibold bg-transparent border-none text-slate-600 dark:text-slate-300 focus:outline-none"
            >
              <option value="all">Compatibility: All Levels</option>
              <option value="high">High Compatibility</option>
              <option value="medium">Medium Compatibility</option>
            </select>
          </div>
        </div>
      </div>

      {/* Matches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMatches.length > 0 ? (
          filteredMatches.map(m => {
            const hasDualExchange = m.matchType === 'Dual';
            return (
              <div
                key={m.peer.id}
                className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-800/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-all relative overflow-hidden"
              >
                {/* Score badge at corner */}
                <div className="absolute top-4 right-4 bg-indigo-50 dark:bg-indigo-950 border border-indigo-100 dark:border-indigo-900 px-2.5 py-1 rounded-lg text-center">
                  <span className="block text-[8px] uppercase tracking-wider font-extrabold text-indigo-400">Match Rate</span>
                  <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">{m.matchPercentage}%</span>
                </div>

                <div className="flex items-start gap-3.5">
                  <img
                    src={m.peer.avatar}
                    alt={m.peer.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover border border-slate-100"
                  />
                  <div className="pr-12">
                    <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-1.5">
                      {m.peer.name}
                      {hasDualExchange && (
                        <span className="bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 text-[8px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider border border-emerald-100 dark:border-emerald-900/40">
                          Dual Swap
                        </span>
                      )}
                    </h3>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono mt-1">
                      <span>⭐ {m.peer.overallRating.toFixed(1)} rating</span>
                      <span>•</span>
                      <span>🔥 {m.peer.streak} day streak</span>
                    </div>
                  </div>
                </div>

                {/* Swap Breakdown Widget */}
                <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl space-y-2 border border-slate-100 dark:border-slate-800/60 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold">THEY WILL TEACH YOU:</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-300">{m.teachSkill}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-slate-800/40">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold">YOU WILL TEACH THEM:</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{m.learnSkill}</span>
                  </div>
                </div>

                {/* Extra matching telemetry descriptors */}
                <div className="grid grid-cols-2 gap-3 mt-4 text-[10px] font-mono border-t border-b border-slate-100 dark:border-slate-700/50 py-2">
                  <div className="flex flex-col">
                    <span className="text-slate-400 uppercase text-[8px]">Skill matches</span>
                    <span className="font-bold text-slate-600 dark:text-slate-300 mt-0.5 flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-indigo-500" />
                      Level Compatibility: {m.levelMatch}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-slate-400 uppercase text-[8px]">Availabilities status</span>
                    <span className="font-bold text-slate-600 dark:text-slate-300 mt-0.5 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      {m.availabilityMatch} Match
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 dark:text-text-400 mt-3.5 line-clamp-2">
                  "{m.peer.bio}"
                </p>

                {/* Actions Button */}
                <div className="grid grid-cols-2 gap-3 mt-4 pt-3">
                  <button
                    onClick={() => onStartChat(m.peer.id)}
                    className="flex items-center justify-center gap-1.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-700/40 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-xl"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-500" />
                    Open Chat
                  </button>
                  <button
                    onClick={() => setActiveBookingMatch(m)}
                    className="flex items-center justify-center gap-1.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Book Swap Session
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-2 text-center p-12 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400">
            <p className="text-sm">No matching peers fit your active query variables.</p>
            <p className="text-xs text-slate-500 mt-1">Try expanding your Teach lists or adjust database searches.</p>
          </div>
        )}
      </div>

      {/* Booking Dialog Modal simulation popup */}
      {activeBookingMatch && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 max-w-md w-full rounded-2xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-700/80 animate-scale-up">
            <div className="bg-indigo-600 p-5 text-white">
              <h3 className="font-bold text-lg flex items-center gap-1.5">
                <Calendar className="w-5 h-5 text-indigo-200" />
                Schedule Peer Skill Swap slot
              </h3>
              <p className="text-xs text-white/80 mt-1">
                Booking a session with <b>{activeBookingMatch.peer.name}</b>.
              </p>
            </div>

            <form onSubmit={handleBookingSubmit} className="p-5 space-y-4">
              
              <div className="p-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400 uppercase text-[9px]">Swap Subject:</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-300">
                    {activeBookingMatch.teachSkill}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 uppercase text-[9px]">Tutor Assigned:</span>
                  <span className="font-bold text-slate-800 dark:text-white">
                    {activeBookingMatch.peer.name}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-4 dark:text-slate-400 uppercase block mb-1">
                  Select Calendar Date
                </label>
                <input
                  type="date"
                  required
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block mb-1">
                    Start Time
                  </label>
                  <input
                    type="time"
                    required
                    value={bookingStart}
                    onChange={(e) => setBookingStart(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block mb-1">
                    End Time
                  </label>
                  <input
                    type="time"
                    required
                    value={bookingEnd}
                    onChange={(e) => setBookingEnd(e.target.value)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-2 font-mono text-xs">
                <span className="text-slate-400 font-bold">CALCULATED DURATION:</span>
                <span className={`font-bold ${currentDuration > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {currentDuration} Minutes
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setActiveBookingMatch(null)}
                  className="py-2.5 bg-slate-100 hover:bg-slate-250 dark:bg-slate-700 dark:hover:bg-slate-650 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl"
                >
                  Cancel Booking
                </button>
                <button
                  type="submit"
                  className="py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-1"
                >
                  <Calendar className="w-4 h-4" />
                  Commit Schedule
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
