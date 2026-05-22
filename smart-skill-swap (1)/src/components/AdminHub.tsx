import React, { useState } from 'react';
import { User, Skill, Session, Video, Feedback } from '../types';
import { ShieldAlert, Users, Calendar, Award, Star, Trash2, Ban, PlusCircle, Volume2, ShieldCheck, Play } from 'lucide-react';

interface AdminHubProps {
  currentUser: User;
  allUsers: User[];
  skillsList: Skill[];
  sessions: Session[];
  videos: Video[];
  feedbacks: Feedback[];
  onToggleBlockUser: (userId: number) => void;
  onAddSkill: (name: string, category: string) => void;
  onAddVideo: (title: string, skillName: string, duration: number) => void;
  onDeleteVideo: (videoId: number) => void;
  onSendAnnouncement: (title: string, desc: string) => void;
}

export default function AdminHub({
  currentUser,
  allUsers,
  skillsList,
  sessions,
  videos,
  feedbacks,
  onToggleBlockUser,
  onAddSkill,
  onAddVideo,
  onDeleteVideo,
  onSendAnnouncement
}: AdminHubProps) {
  const [activeSection, setActiveSection] = useState<'users' | 'skills' | 'sessions' | 'videos' | 'feedback'>('users');

  // Input states for creation
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('Programming');
  
  const [newVideoTitle, setNewVideoTitle] = useState('');
  const [newVideoSkill, setNewVideoSkill] = useState(skillsList[0]?.name || 'Python Scripting');
  const [newVideoDuration, setNewVideoDuration] = useState(15);

  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementDesc, setAnnouncementDesc] = useState('');

  // Computations
  const activeUsersCount = allUsers.filter(u => u.status === 'Active' && u.role !== 'Admin').length;
  const blockedUsersCount = allUsers.filter(u => u.status === 'Blocked').length;
  const totalHoursTutored = sessions
    .filter(s => s.status === 'Completed')
    .reduce((acc, current) => acc + (current.durationMinutes / 60), 0);

  const handleSubmitSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    onAddSkill(newSkillName.trim(), newSkillCategory);
    setNewSkillName('');
  };

  const handleSubmitVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVideoTitle.trim()) return;
    onAddVideo(newVideoTitle.trim(), newVideoSkill, Number(newVideoDuration));
    setNewVideoTitle('');
  };

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementTitle.trim() || !announcementDesc.trim()) return;
    onSendAnnouncement(announcementTitle.trim(), announcementDesc.trim());
    setAnnouncementTitle('');
    setAnnouncementDesc('');
    alert("Administrative broadcast dispatched to all terminal notification queues!");
  };

  return (
    <div className="bg-slate-950 text-slate-100 rounded-2xl p-6 border border-slate-900 shadow-xl space-y-6">
      
      {/* 1. Admin Header Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between pb-6 border-b border-indigo-950 gap-4">
        <div>
          <span className="bg-cyan-500/10 text-cyan-400 text-[10px] font-bold border border-cyan-500/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
            Security Status: Secure Root Access
          </span>
          <h2 className="text-xl font-bold mt-2 flex items-center gap-2 text-white">
            <ShieldAlert className="text-cyan-500 w-5 h-5" />
            ADMINISTRATIVE DECISION COMMAND CENTER
          </h2>
        </div>

        {/* Local Admin Views Navigation */}
        <div className="flex bg-slate-900 p-1 rounded-xl self-start lg:self-center border border-slate-800">
          {(['users', 'skills', 'sessions', 'videos', 'feedback'] as const).map(section => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg uppercase tracking-wider transition-all ${
                activeSection === section
                  ? 'bg-cyan-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {section}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Platform Telemetry Metrics row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl">
          <span className="text-slate-500 text-[9px] uppercase tracking-wider font-bold block mb-1">
            Total Profile Nodes
          </span>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            <span className="text-xl font-extrabold text-white">{allUsers.length}</span>
            <span className="text-[10px] text-emerald-400 font-mono">({activeUsersCount} Active)</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl">
          <span className="text-slate-500 text-[9px] uppercase tracking-wider font-bold block mb-1">
            Subject Database Counts
          </span>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-400" />
            <span className="text-xl font-extrabold text-white">{skillsList.length}</span>
            <span className="text-[10px] text-slate-400">Main Categories</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl">
          <span className="text-slate-500 text-[9px] uppercase tracking-wider font-bold block mb-1">
            Completed Tutor Hours
          </span>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-400" />
            <span className="text-xl font-extrabold text-white">{totalHoursTutored.toFixed(1)}h</span>
            <span className="text-[10px] text-indigo-300 font-mono">({sessions.length} Swaps)</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl">
          <span className="text-slate-500 text-[9px] uppercase tracking-wider font-bold block mb-1">
            Abusive Profile holds
          </span>
          <div className="flex items-center gap-2">
            <Ban className="w-5 h-5 text-rose-500" />
            <span className="text-xl font-extrabold text-rose-500">{blockedUsersCount}</span>
            <span className="text-[10px] text-slate-400">Blocked Profiles</span>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Core dynamic content listings for activeSection */}
        <div className="xl:col-span-2">
          
          {activeSection === 'users' && (
            <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-850 p-5 space-y-4">
              <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-widest">
                Linked Profiles Directory
              </h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 font-mono text-[10px] uppercase text-slate-500">
                    <tr>
                      <th className="p-3">Profile ID</th>
                      <th className="p-3">Full Student Name</th>
                      <th className="p-3">Email link</th>
                      <th className="p-3">Access Level</th>
                      <th className="p-3">Activity Status</th>
                      <th className="p-3 text-right">Moderations Log</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 font-sans">
                    {allUsers.map(user => {
                      const isBlocked = user.status === 'Blocked';
                      return (
                        <tr key={user.id} className="hover:bg-slate-950/45 transition-colors">
                          <td className="p-3 font-mono text-cyan-500 font-bold">#{user.id}01</td>
                          <td className="p-3 font-bold">{user.name}</td>
                          <td className="p-3 font-mono text-slate-400">{user.email}</td>
                          <td className="p-3 font-mono">{user.role}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                              isBlocked
                                ? 'bg-rose-500/10 text-rose-450 border border-rose-500/25'
                                : 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/25'
                            }`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            {user.role !== 'Admin' && (
                              <button
                                onClick={() => onToggleBlockUser(user.id)}
                                className={`px-2 py-1 text-[10px] font-bold rounded-lg border ${
                                  isBlocked
                                    ? 'bg-emerald-500/10 hover:bg-emerald-500/25 text-emerald-300 border-emerald-500/30'
                                    : 'bg-rose-500/10 hover:bg-rose-500/25 text-rose-300 border-rose-500/30'
                                }`}
                              >
                                {isBlocked ? 'Unlock Profile' : 'Lock Account'}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'skills' && (
            <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-850 p-5 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-widest">
                  Live Exchange Categories
                </h3>
                <span className="text-xs text-slate-400 font-mono">Catalog Count: {skillsList.length}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillsList.map(skill => (
                  <div key={skill.id} className="bg-slate-950 p-3.5 border border-slate-850 rounded-lg flex justify-between items-center">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-cyan-400 font-mono">{skill.category}</span>
                      <h4 className="font-bold text-xs mt-1 text-white">{skill.name}</h4>
                    </div>
                  </div>
                ))}
              </div>

              {/* Form creation */}
              <form onSubmit={handleSubmitSkill} className="border-t border-slate-850 pt-4 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">New Subject Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kotlin Android Apps"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white font-sans"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Cluster Area</label>
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value)}
                    className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white font-sans"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Software Development">Software Development</option>
                    <option value="Design">Design</option>
                    <option value="Ai Basics">Ai Basics</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="sm:col-span-3 mt-2 bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1"
                >
                  <PlusCircle className="w-4 h-4" />
                  Publish Category to Database
                </button>
              </form>
            </div>
          )}

          {activeSection === 'sessions' && (
            <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-850 p-5 space-y-4">
              <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-widest">
                Tutoring Session Logs
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 font-mono text-[10px] uppercase text-slate-500">
                    <tr>
                      <th className="p-3">Session Hash</th>
                      <th className="p-3">Topic Area</th>
                      <th className="p-3">Teacher ID</th>
                      <th className="p-3">Learner ID</th>
                      <th className="p-3">Duration minutes</th>
                      <th className="p-3">Completion State</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 font-sans">
                    {sessions.map(sess => (
                      <tr key={sess.id}>
                        <td className="p-3 font-mono text-cyan-500">#SWAP-S{sess.id}</td>
                        <td className="p-3 font-bold">{sess.skillName}</td>
                        <td className="p-3 font-mono">User #{sess.teacherId}</td>
                        <td className="p-3 font-mono">User #{sess.learnerId}</td>
                        <td className="p-3 font-mono">{sess.durationMinutes} mins</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            sess.status === 'Completed'
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                              : sess.status === 'Pending'
                              ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                              : 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
                          }`}>
                            {sess.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'videos' && (
            <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-850 p-5 space-y-4">
              <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-widest">
                Educational Course Material
              </h3>

              <div className="space-y-3">
                {videos.map(v => (
                  <div key={v.id} className="bg-slate-950 border border-slate-850 p-3.5 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Play className="w-4 h-4 text-cyan-500" />
                      <div>
                        <h4 className="font-bold text-xs text-white">{v.title}</h4>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono mt-0.5">
                          <span>{v.skillName}</span>
                          <span>•</span>
                          <span>⏱️ {v.durationMinutes} mins</span>
                          <span>•</span>
                          <span>⭐ {v.likes} recommendation ratings</span>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => onDeleteVideo(v.id)}
                      className="p-1.5 hover:bg-rose-500/25 hover:text-rose-350 text-slate-500 rounded-lg transition-all"
                      title="Delete Video"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Form creation */}
              <form onSubmit={handleSubmitVideo} className="border-t border-slate-850 pt-4 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Course Video Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Advanced SQLite setup"
                    value={newVideoTitle}
                    onChange={(e) => setNewVideoTitle(e.target.value)}
                    className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white font-sans"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Duration mins</label>
                  <input
                    type="number"
                    required
                    min={2}
                    max={120}
                    value={newVideoDuration}
                    onChange={(e) => setNewVideoDuration(Number(e.target.value))}
                    className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white font-mono"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Category Subject Mapping</label>
                  <select
                    value={newVideoSkill}
                    onChange={(e) => setNewVideoSkill(e.target.value)}
                    className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-white font-sans"
                  >
                    {skillsList.map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="sm:col-span-3 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1"
                >
                  <PlusCircle className="w-4 h-4" />
                  Publish Video to Swapper playlists
                </button>
              </form>
            </div>
          )}

          {activeSection === 'feedback' && (
            <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-850 p-5 space-y-4">
              <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-widest">
                Student Feedback & Quality Monitors
              </h3>

              <div className="space-y-3">
                {feedbacks.map(f => (
                  <div key={f.id} className="bg-slate-950 border border-slate-850 p-4 rounded-lg space-y-2.5">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase font-mono block">Feedback for User Swap Session #{f.sessionId}</span>
                        <div className="flex items-center gap-1 text-xs text-yellow-300 font-bold mt-1">
                          <Star className="w-3.5 h-3.5 fill-yellow-300" />
                          Teaching Quality: {f.ratingTeaching}/5
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2.5 text-[9px] font-mono border-l border-slate-800 pl-4">
                        <div className="text-center">
                          <span className="text-slate-500 block">COMM</span>
                          <span className="font-bold text-white">{f.ratingCommunication}/5</span>
                        </div>
                        <div className="text-center">
                          <span className="text-slate-500 block">PUNCT</span>
                          <span className="font-bold text-white">{f.ratingPunctuality}/5</span>
                        </div>
                        <div className="text-center">
                          <span className="text-slate-500 block">KNOWL</span>
                          <span className="font-bold text-white">{f.ratingKnowledge}/5</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-400 text-xs italic">
                      "{f.comment}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Dispatch Announcements Column sidebar */}
        <div className="bg-slate-900 border border-slate-850 rounded-xl p-5 space-y-4 max-h-[480px]">
          <div className="flex items-center gap-1.5 text-cyan-400 uppercase tracking-widest text-xs font-bold font-mono">
            <Volume2 className="w-4.5 h-4.5" />
            Global Broadcaster
          </div>
          <p className="text-[11px] text-slate-500 leading-normal">
            Dispatch announcements directly into all user notifications databases. This triggers immediately on client dashboard refreshes.
          </p>

          <form onSubmit={handleBroadcast} className="space-y-4 mt-2">
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Subject Header</label>
              <input
                type="text"
                required
                placeholder="e.g. Schedule Maintenance Warning"
                value={announcementTitle}
                onChange={(e) => setAnnouncementTitle(e.target.value)}
                className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-100 font-sans"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Body Notice</label>
              <textarea
                required
                rows={4}
                placeholder="Database servers will undergo maintenance at UTC Sunday 4 AM."
                value={announcementDesc}
                onChange={(e) => setAnnouncementDesc(e.target.value)}
                className="w-full text-xs bg-slate-950 border border-slate-800 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-100 font-sans resize-none"
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-xs font-bold py-2.5 rounded-lg shadow-md transition-colors"
            >
              Dispatch System Announcement
            </button>
          </form>

          <div className="p-3.5 bg-cyan-500/5 border border-cyan-500/10 rounded-lg text-[10px] text-cyan-300 leading-relaxed font-mono">
            <b>Console notice:</b> Triggered announcements are piped through local storage transaction logs and sync state.
          </div>
        </div>

      </div>

    </div>
  );
}
