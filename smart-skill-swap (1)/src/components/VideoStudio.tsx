import { useState, useEffect } from 'react';
import { User, Video } from '../types';
import { Play, Pause, FastForward, CheckCircle, Heart, Star, BookOpen, Edit3, Save, Sparkles } from 'lucide-react';

interface VideoStudioProps {
  currentUser: User;
  videos: Video[];
  onCompleteLesson: (videoId: number, notes: string) => void;
  onLikeVideo: (videoId: number) => void;
}

export default function VideoStudio({
  currentUser,
  videos,
  onCompleteLesson,
  onLikeVideo
}: VideoStudioProps) {
  const [selectedVideo, setSelectedVideo] = useState<Video>(videos[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [percent, setPercent] = useState(selectedVideo.watchedPercent);
  const [studyNotes, setStudyNotes] = useState('');
  const [savedNotes, setSavedNotes] = useState<string[]>([]);
  const [userRating, setUserRating] = useState<number>(5);

  // Sync state if selected video transitions
  useEffect(() => {
    setPercent(selectedVideo.watchedPercent);
    setIsPlaying(false);
    setStudyNotes('');
  }, [selectedVideo]);

  // Simulate video playback ticker
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setPercent(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 1; // Increment progress
        });
      }, 800); // Progress ticking speed
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleFastForward = () => {
    setPercent(prev => Math.min(prev + 15, 100));
  };

  const handleSaveNotes = () => {
    if (!studyNotes.trim()) return;
    setSavedNotes(prev => [...prev, `${selectedVideo.title}: ${studyNotes.trim()}`]);
    setStudyNotes('');
  };

  const handleMarkComplete = () => {
    onCompleteLesson(selectedVideo.id, studyNotes);
    setPercent(100);
    setIsPlaying(false);
  };

  const isCompleted = percent >= 100 || selectedVideo.isCompleted;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* List of Videos left column */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-white uppercase tracking-wider text-xs flex items-center gap-1.5 px-1">
          <BookOpen className="text-indigo-500 w-4 h-4" />
          Skill Tutorial Playlists ({videos.length})
        </h3>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm p-4 space-y-3 transition-colors">
          {videos.map(v => {
            const isCurrent = v.id === selectedVideo.id;
            return (
              <div
                key={v.id}
                onClick={() => setSelectedVideo(v)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                  isCurrent
                    ? 'bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900/60 text-indigo-900 dark:text-indigo-200 shadow-xs'
                    : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/40 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div>
                  <span className="text-[9px] font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-950 px-1.5 py-0.5 rounded tracking-wide uppercase font-mono">
                    {v.skillName}
                  </span>
                  <h4 className="font-bold text-xs mt-1 leading-snug line-clamp-1">{v.title}</h4>
                </div>
                
                <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                  <span>⏱️ {v.durationMinutes} mins</span>
                  <div className="flex items-center gap-1">
                    <span>{v.watchedPercent}% watched</span>
                    {v.isCompleted && (
                      <span className="text-emerald-500 text-xs">✓</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Video Player & Studypad columns */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Core Screen */}
        <div className="bg-slate-900 border border-slate-950 rounded-2xl overflow-hidden shadow-md flex flex-col h-[320px] justify-between relative group">
          {/* Simulated Screen Body */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-radial from-slate-800 to-slate-900/40 p-4">
            
            <div className="text-center z-10 p-6 max-w-sm rounded-2xl bg-slate-950/40 backdrop-blur-xs border border-white/5 shadow-xl">
              <span className="text-[10px] text-indigo-400 font-extrabold uppercase tracking-widest font-mono">
                Byju's Interactive Learning Environment
              </span>
              <h2 className="text-sm font-bold text-white mt-1.5 line-clamp-2">
                {selectedVideo.title}
              </h2>
              <p className="text-[10px] text-slate-400 mt-1 leading-normal font-mono">
                {isPlaying ? '▶️ ACTIVE STREAM TRANSMITTING...' : '⏸️ MEDIA STREAM PAUSED'}
              </p>
            </div>

            {/* Video center action overlay button */}
            {!isPlaying && percent < 100 && (
              <button
                onClick={() => setIsPlaying(true)}
                className="mt-6 w-12 h-12 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg transform hover:scale-115 transition-all outline-none"
              >
                <Play className="w-6 h-6 fill-white ml-0.5" />
              </button>
            )}

            {isCompleted && (
              <div className="mt-6 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-4 py-1.5 rounded-full text-xs font-bold font-sans flex items-center gap-1 animate-pulse">
                <CheckCircle className="w-4 h-4 fill-emerald-500/10" />
                Lesson Completed
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-950/60 backdrop-blur-xs z-15 flex items-center justify-between border-t border-slate-900 w-full mt-auto">
            {/* Play controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={percent >= 100}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors outline-none disabled:opacity-30"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4.5 h-4.5" /> : <Play className="w-4.5 h-4.5" />}
              </button>
              
              <button
                onClick={handleFastForward}
                disabled={percent >= 100}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors outline-none disabled:opacity-30"
                title="Fast Forward 15%"
              >
                <FastForward className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Status Progress parameters */}
            <div className="flex-1 mx-4">
              <div className="w-full bg-slate-800 h-2 rounded-full relative overflow-hidden">
                <div
                  style={{ width: `${percent}%` }}
                  className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                ></div>
              </div>
              <div className="flex justify-between items-center text-[9px] font-mono mt-1 text-slate-400">
                <span>
                  {Math.floor((percent / 100) * selectedVideo.durationMinutes)}:00 / {selectedVideo.durationMinutes}:00 minutes
                </span>
                <span>{percent}% loaded</span>
              </div>
            </div>

            {/* Likes score count */}
            <button
              onClick={() => onLikeVideo(selectedVideo.id)}
              className="flex items-center gap-1 text-[11px] font-bold text-rose-450 hover:text-rose-500 font-mono transition-colors"
            >
              <Heart className="w-4 h-4 fill-rose-500" />
              {selectedVideo.likes}
            </button>
          </div>
        </div>

        {/* Study doubtful note pads */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4 transition-colors">
            <h4 className="font-bold text-slate-800 dark:text-white text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Edit3 className="text-amber-500 w-4.5 h-4.5" />
              Aesthetic Lecture Swappad
            </h4>
            
            <div className="space-y-4">
              <textarea
                placeholder="Draft doubt summaries, definitions, or code syntax here..."
                value={studyNotes}
                onChange={(e) => setStudyNotes(e.target.value)}
                rows={4}
                className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white"
              ></textarea>

              <div className="flex justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  className="flex items-center gap-1.5 px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-700/40 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-xl shadow-xs transition-all"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Note
                </button>
                <button
                  onClick={handleMarkComplete}
                  disabled={percent < 100 && percent > 0 ? false : isCompleted}
                  className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-100 disabled:text-slate-400 dark:disabled:bg-slate-900 hover:text-white text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                >
                  Mark Completed (+50 XP)
                </button>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-4 dark:text-slate-500">
                Swapped Doubts Notebook
              </span>
              
              <div className="space-y-2.5 max-h-[140px] overflow-y-auto pr-2 scrollbar-thin">
                {savedNotes.length > 0 ? (
                  savedNotes.map((note, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl font-sans text-xs text-slate-600 dark:text-slate-300 shadow-inner"
                    >
                      {note}
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 leading-normal">
                    You haven't logged any research doubts. Typed notes can easily be shared inside the Peer Swap Chat windows!
                  </p>
                )}
              </div>
            </div>

            <div className="p-3.5 bg-indigo-500/5 dark:bg-indigo-950/20 border border-indigo-200/50 dark:border-indigo-900/60 rounded-xl flex items-start gap-2 text-xs text-indigo-950 dark:text-indigo-200">
              <Sparkles className="w-4 h-4 text-indigo-500 fill-indigo-500 shrink-0 mt-0.5" />
              <p className="leading-snug text-[10px]">
                <b>Tutor Tip:</b> Click Play, write down core keywords, then mark as finished to instantly increase progress state!
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
