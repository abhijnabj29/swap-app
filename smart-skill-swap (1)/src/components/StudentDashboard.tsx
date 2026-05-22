import { User, UserSkill, Session, Video, Achievement } from '../types';
import { Flame, Star, BookOpen, Clock, Calendar, Bell, Trophy, ArrowRight, PlayCircle, GraduationCap } from 'lucide-react';

interface DashboardProps {
  currentUser: User;
  userSkills: UserSkill[];
  sessions: Session[];
  videos: Video[];
  achievements: Achievement[];
  onStartLesson: (video: Video) => void;
  onNavigateToTab: (tab: string) => void;
  allUsers: User[];
}

export default function StudentDashboard({
  currentUser,
  userSkills,
  sessions,
  videos,
  achievements,
  onStartLesson,
  onNavigateToTab,
  allUsers
}: DashboardProps) {
  
  // Calculate specific student variables
  const teachSkills = userSkills.filter(s => s.userId === currentUser.id && s.type === 'TEACH');
  const learnSkills = userSkills.filter(s => s.userId === currentUser.id && s.type === 'LEARN');
  
  const upcomingSessions = sessions.filter(
    s => (s.teacherId === currentUser.id || s.learnerId === currentUser.id) && s.status === 'Pending'
  );
  
  const completedSessionsCount = sessions.filter(
    s => (s.teacherId === currentUser.id || s.learnerId === currentUser.id) && s.status === 'Completed'
  ).length;

  const continueLessons = videos.filter(v => v.watchedPercent > 0 && v.watchedPercent < 100);
  const recommendedLessons = videos.filter(v => v.watchedPercent === 0);

  // Get active XP level title (Byju's-like gamification ranking)
  const getXPRank = (xp: number) => {
    if (xp >= 1000) return 'Skill Swap Grandmaster';
    if (xp >= 700) return 'Gold Swapper';
    if (xp >= 400) return 'Silver Swapper';
    return 'Novice Swap Scholar';
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Welcome Card */}
        <div className="md:col-span-2 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white flex flex-col justify-between shadow-md relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-4">
            <GraduationCap className="w-64 h-64" />
          </div>
          
          <div className="z-10 flex items-start gap-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-2xl object-cover border-2 border-white/50 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-white/20 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider backdrop-blur-sm">
                  {getXPRank(currentUser.xp)}
                </span>
              </div>
              <h1 className="text-2xl font-bold mt-1.5 font-sans tracking-tight">
                Hey {currentUser.name}, ready to swap?
              </h1>
              <p className="text-blue-100 text-xs mt-1 max-w-md line-clamp-2">
                "{currentUser.bio || 'Your learner bio is empty. Expand details under profile Settings.'}"
              </p>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-blue-100 z-10 font-mono">
            <div>
              <span className="block text-blue-200 text-[10px] uppercase font-bold tracking-wider">TEACHING CORE</span>
              <span className="font-semibold text-white">
                {teachSkills.map(s => s.skillName).join(', ') || 'None Listed'}
              </span>
            </div>
            <div className="h-6 w-[1px] bg-white/20 hidden sm:block"></div>
            <div>
              <span className="block text-blue-200 text-[10px] uppercase font-bold tracking-wider">LEARNING PREFERENCES</span>
              <span className="font-semibold text-white">
                {learnSkills.map(s => s.skillName).join(', ') || 'None Listed'}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Streak Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-colors">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-slate-400 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                DAILY STUDY TRACKER
              </span>
              <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1 flex items-baseline gap-1">
                {currentUser.streak} <span className="text-lg font-bold text-slate-500">Days</span>
              </h2>
            </div>
            <div className="bg-orange-50 dark:bg-orange-950/20 p-2.5 rounded-xl animate-pulse">
              <Flame className="w-8 h-8 text-orange-500 fill-orange-500" />
            </div>
          </div>

          <div className="mt-4">
            <span className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
              Complete any interactive video or tutoring session today to preserve your streak and earn standard bonus XP!
            </span>
          </div>

          <div className="flex gap-1.5 mt-4">
            {[...Array(7)].map((_, i) => {
              const activeDays = currentUser.streak;
              const isFilled = i < (activeDays % 7 || 7);
              return (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-full ${
                    isFilled ? 'bg-orange-500' : 'bg-slate-100 dark:bg-slate-700'
                  }`}
                  title={`${i + 1} day of sequence`}
                ></div>
              );
            })}
          </div>
        </div>

      </div>

      {/* 2. Visual Analytics Hub widget (Simulating recharts with elegant pure SVGs) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Statistics Grid */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
          <div className="flex items-center justify-between pb-4 border-b border-rose-50 dark:border-slate-700/50">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white">Active Learning Analytics</h3>
              <p className="text-[11px] text-slate-400 dark:text-slate-400">Weekly engagement metrics & hours learned</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="flex items-center gap-1.5 text-indigo-500 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block"></span>
                Hours: {currentUser.hoursLearned}
              </span>
              <span className="flex items-center gap-1.5 text-emerald-500 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                XP Points: {currentUser.xp}
              </span>
            </div>
          </div>

          {/* SVG Custom Graph */}
          <div className="h-44 w-full mt-6 relative flex items-end justify-between px-2">
            
            {/* Guide Gridlines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
              <div className="border-b border-slate-400 w-full"></div>
              <div className="border-b border-slate-400 w-full"></div>
              <div className="border-b border-slate-400 w-full"></div>
              <div className="border-b border-slate-400 w-full"></div>
            </div>

            {/* Simulated Data Column Bars */}
            {[
              { day: 'Mon', hours: 1.5, xp: 80 },
              { day: 'Tue', hours: 2.2, xp: 120 },
              { day: 'Wed', hours: 0.8, xp: 40 },
              { day: 'Thu', hours: 3.1, xp: 180 },
              { day: 'Fri', hours: 1.2, xp: 60 },
              { day: 'Sat', hours: 4.5, xp: 240 },
              { day: 'Sun', hours: currentUser.hoursLearned > 12 ? 2.5 : 0, xp: currentUser.hoursLearned > 12 ? 100 : 0 },
            ].map((col, idx) => {
              const maxHours = 5.0;
              const barHeight = `${(col.hours / maxHours) * 80}%`;
              return (
                <div key={idx} className="flex flex-col items-center flex-1 h-full justify-end group cursor-pointer z-10">
                  <div className="w-7 bg-slate-100 dark:bg-slate-700/50 rounded-lg flex flex-col justify-end h-[100px] overflow-hidden relative">
                    <div
                      style={{ height: barHeight }}
                      className="w-full bg-indigo-600 dark:bg-indigo-500 rounded-b-lg group-hover:bg-indigo-400 transition-all duration-300"
                    ></div>
                    <div className="absolute inset-x-0 bottom-0 text-[9px] text-center font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none pb-0.5">
                      {col.hours}h
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mt-2 font-mono">{col.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Gamification Badge Unlocked Grid */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-colors">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-1.5 text-sm">
                <Trophy className="text-yellow-500 w-4.5 h-4.5" />
                Unlocked Badges ({completedSessionsCount > 0 ? '2' : '1'})
              </h3>
              <button
                onClick={() => onNavigateToTab('matcher')}
                className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-0.5"
              >
                More Badges <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-3 mt-4">
              {/* Permanent Badge 1 */}
              <div className="flex items-center gap-3 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/60 dark:border-indigo-950/40 p-3 rounded-xl">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-950 rounded-lg flex items-center justify-center text-xl shadow-inner">
                  🤝
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-800 dark:text-white">Peer Matchmaker</h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-400 leading-snug mt-0.5">
                    Unlocked for establishing connectivity parameters.
                  </p>
                </div>
              </div>

              {/* Conditional Badge 2 */}
              {completedSessionsCount > 0 ? (
                <div className="flex items-center gap-3 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100/60 dark:border-emerald-950/40 p-3 rounded-xl animate-fade-in">
                  <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-950 rounded-lg flex items-center justify-center text-xl shadow-inner">
                     Python Master
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-1">
                      Python Centurion
                    </h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-400 leading-snug mt-0.5">
                      Completed 1 peer swap session in Python.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3 rounded-xl opacity-40">
                  <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-lg flex items-center justify-center text-xl filter grayscale">
                     Python Master
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-slate-500">Python Centurion</h4>
                    <p className="text-[10px] text-slate-400 leading-snug mt-0.5">
                      Complete 1 python review session to unlock badge.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-900/40 -mx-6 -mb-6 p-4 rounded-b-2xl">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-400">NEXT RANK MILESTONE:</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">350 / 1000 XP</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-indigo-600 h-full w-[35%] rounded-full"></div>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Continue Learning & Schedules Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Continue Learning Course Deck */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700/50">
            <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <BookOpen className="text-indigo-600 w-5 h-5" />
              Continue Learning
            </h3>
            <button
              onClick={() => onNavigateToTab('videos')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Browse Library
            </button>
          </div>

          {/* Videos Grid */}
          <div className="space-y-4 mt-4">
            {continueLessons.length > 0 ? (
              continueLessons.map(video => (
                <div
                  key={video.id}
                  onClick={() => onStartLesson(video)}
                  className="flex items-center justify-between p-3 border border-slate-100 dark:border-slate-700/80 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <PlayCircle className="w-10 h-10 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {video.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono mt-1">
                        <span className="bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-500 dark:text-slate-400">
                          {video.skillName}
                        </span>
                        <span>⏱️ {video.durationMinutes} mins</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-24 text-right">
                    <span className="text-[10px] font-mono text-slate-400 block mb-1">
                      {video.watchedPercent}% complete
                    </span>
                    <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${video.watchedPercent}%` }}
                        className="bg-indigo-600 h-full rounded-full"
                      ></div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-center">
                <p className="text-xs text-slate-400">No active progress tutorials found.</p>
                <button
                  onClick={() => onStartLesson(videos[0])}
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Start Lesson {videos[0]?.title.substring(0, 15)}...
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Recommended Course Pill header */}
            <span className="text-[10px] uppercase font-bold text-slate-4 tracking-wider block pt-2">
              Highly Recommended Tutorials Based on Profile
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recommendedLessons.slice(0, 2).map(video => (
                <div
                  key={video.id}
                  onClick={() => onStartLesson(video)}
                  className="border border-slate-100 dark:border-slate-700/80 p-4 rounded-xl hover:border-indigo-300 dark:hover:border-indigo-900 hover:bg-slate-50 dark:hover:bg-slate-700/30 cursor-pointer transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase font-mono">
                      {video.skillName}
                    </span>
                    <h4 className="font-bold text-xs mt-2 text-slate-800 dark:text-white line-clamp-2">
                      {video.title}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-3 font-mono pt-2 border-t border-slate-50 dark:border-slate-700/40">
                    <span>⏱️ {video.durationMinutes} mins</span>
                    <span className="text-rose-500 flex items-center gap-0.5">👍 {video.likes} likes</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Class Sessions schedules */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-colors">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700/50">
              <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-1.5 text-sm">
                <Calendar className="text-rose-500 w-4.5 h-4.5" />
                Upcoming Swap Sessions
              </h3>
              <button
                onClick={() => onNavigateToTab('schedules')}
                className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Schedule Block
              </button>
            </div>

            <div className="space-y-3 mt-4">
              {upcomingSessions.length > 0 ? (
                upcomingSessions.map(sess => {
                  const isTeacher = sess.teacherId === currentUser.id;
                  const otherParty = allUsers.find(u => u.id === (isTeacher ? sess.learnerId : sess.teacherId));
                  const formattedTime = new Date(sess.scheduledTime).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  });

                  return (
                    <div
                      key={sess.id}
                      className="p-3 bg-rose-50/40 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800 rounded-xl"
                    >
                      <div className="flex justify-between items-start">
                        <span className="bg-rose-100 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wide uppercase font-mono">
                          {isTeacher ? 'Tutoring Slot' : 'Attending Slot'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          ⏱️ {sess.durationMinutes} mins
                        </span>
                      </div>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-white mt-2">
                        {sess.skillName}
                      </h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                        Partner: <b>{otherParty?.name || 'Peer Swapper'}</b>
                      </p>
                      
                      <div className="flex items-center gap-2 mt-3 pt-2 text-[10px] text-slate-500 border-t border-slate-100 dark:border-slate-800 font-mono">
                        <span>📅 {formattedTime}</span>
                      </div>
                      {sess.roomId && (
                        <a
                          href={sess.roomId}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2.5 w-full bg-slate-900 dark:bg-indigo-900/40 hover:bg-slate-800 hover:text-white text-slate-300 transition-colors py-1.5 text-center text-[10px] font-bold rounded-lg block"
                        >
                          Launch Simulated VideoRoom
                        </a>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="p-4 bg-slate-50 dark:bg-slate-900/20 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-center text-slate-400">
                  <p className="text-xs">No pending swap bookings.</p>
                  <button
                    onClick={() => onNavigateToTab('matcher')}
                    className="mt-2.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Calculate Matches & Schedule ➜
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-50/50 dark:bg-slate-900/40 p-3.5 border border-slate-100 dark:border-slate-800 rounded-xl mt-4">
            <span className="text-[9px] font-bold uppercase text-slate-4 dark:text-slate-500 tracking-wider">
              Swap Exchange Policy
            </span>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-snug mt-1">
              Every 1 hour of tutoring you complete yields you 1 credit hour which you can redeem to attend secondary workshops.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
