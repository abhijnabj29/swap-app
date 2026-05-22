import React, { useState, useEffect } from 'react';
import { User, Skill, UserSkill, Match, Session, Feedback, Notification, Video, ChatMessage, Achievement } from './types';
import {
  initialUsers,
  initialSkills,
  initialUserSkills,
  initialVideos,
  initialSessions,
  initialFeedbacks,
  initialNotifications,
  initialAchievements,
  initialChatMessages,
} from './data';

// Component Imports
import StudentDashboard from './components/StudentDashboard';
import SkillMatcher from './components/SkillMatcher';
import VideoStudio from './components/VideoStudio';
import PeerChat from './components/PeerChat';
import AdminHub from './components/AdminHub';
import DevHub from './components/DevHub';

// Theme & Icons
import {
  Sun,
  Moon,
  LogOut,
  Bell,
  Code2,
  Tv,
  Users2,
  LayoutDashboard,
  ShieldAlert,
  Sparkles,
  KeyRound,
  FileCheck,
  CalendarCheck,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export default function App() {
  // -------------------------------------------------------------
  // REACTIVE IN-MEMORY DB STATES (PERSISTED VIA LOCALSTORAGE)
  // -------------------------------------------------------------
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('swap_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('swap_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [skills, setSkills] = useState<Skill[]>(() => {
    const saved = localStorage.getItem('swap_skills');
    return saved ? JSON.parse(saved) : initialSkills;
  });

  const [userSkills, setUserSkills] = useState<UserSkill[]>(() => {
    const saved = localStorage.getItem('swap_user_skills');
    return saved ? JSON.parse(saved) : initialUserSkills;
  });

  const [videos, setVideos] = useState<Video[]>(() => {
    const saved = localStorage.getItem('swap_videos');
    return saved ? JSON.parse(saved) : initialVideos;
  });

  const [sessions, setSessions] = useState<Session[]>(() => {
    const saved = localStorage.getItem('swap_sessions');
    return saved ? JSON.parse(saved) : initialSessions;
  });

  const [feedbacks, setFeedbacks] = useState<Feedback[]>(() => {
    const saved = localStorage.getItem('swap_feedbacks');
    return saved ? JSON.parse(saved) : initialFeedbacks;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('swap_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('swap_chat_messages');
    return saved ? JSON.parse(saved) : initialChatMessages;
  });

  // Keep LocalStorage synchronized
  useEffect(() => {
    localStorage.setItem('swap_users', JSON.stringify(users));
    localStorage.setItem('swap_skills', JSON.stringify(skills));
    localStorage.setItem('swap_user_skills', JSON.stringify(userSkills));
    localStorage.setItem('swap_videos', JSON.stringify(videos));
    localStorage.setItem('swap_sessions', JSON.stringify(sessions));
    localStorage.setItem('swap_feedbacks', JSON.stringify(feedbacks));
    localStorage.setItem('swap_notifications', JSON.stringify(notifications));
    localStorage.setItem('swap_chat_messages', JSON.stringify(chatMessages));
  }, [users, skills, userSkills, videos, sessions, feedbacks, notifications, chatMessages]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('swap_theme', theme);
  }, [theme]);

  // Auth States
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('swap_current_active_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [authScreen, setAuthScreen] = useState<'login' | 'register' | 'forgot'>('login');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Sign In values
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Sign Up values
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regTeachSkill, setRegTeachSkill] = useState('Python Scripting');
  const [regLearnSkill, setRegLearnSkill] = useState('React & Next.js');

  // Selected Active Tab in main Layout
  const [activeTab, setActiveTab ] = useState<string>('dashboard');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [selectedPeerChatId, setSelectedPeerChatId] = useState<number | null>(null);

  // Notification overlay dropdown toggle
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);

  // Unread Alert filters
  const unreadCount = notifications.filter(n => n.userId === currentUser?.id && !n.isRead).length;

  // -------------------------------------------------------------
  // USER ACTIONS & CONTROLLERS
  // -------------------------------------------------------------

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = loginEmail.trim().toLowerCase();
    
    // Find inside User state database
    const existing = users.find(u => u.email.toLowerCase() === cleanEmail);
    
    if (!existing) {
      alert("Invalid login credentials mapping our database records. Try again or register!");
      return;
    }

    if (existing.status === 'Blocked') {
      alert("This account is blocked by administrative privileges. Please contact security support.");
      return;
    }

    // Set logged-in active user
    setCurrentUser(existing);
    localStorage.setItem('swap_current_active_user', JSON.stringify(existing));
    
    // Default Tab routing based on role
    if (existing.role === 'Admin') {
      setActiveTab('admin');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (regPass !== regConfirm) {
      alert("Form confirmation error: Password values do not match.");
      return;
    }

    const cleanEmail = regEmail.trim().toLowerCase();
    const alreadyExists = users.some(u => u.email.toLowerCase() === cleanEmail);
    if (alreadyExists) {
      alert("Conflict: Email profile is already registered. Please login!");
      return;
    }

    // Provision new user index
    const newId = users.length + 1;
    const newUserObj: User = {
      id: newId,
      name: regName.trim(),
      email: cleanEmail,
      role: 'User',
      avatar: `https://images.unsplash.com/photo-${1500000000000 + newId * 100000}?auto=format&fit=crop&q=80&w=120`,
      bio: `Studying ${regLearnSkill}. Keen on offering insights for ${regTeachSkill}. Let's exchange skill sets!`,
      overallRating: 5.0,
      streak: 1,
      xp: 100,
      hoursLearned: 0.0,
      status: 'Active',
      availability: 'Weekends 2 PM - 6 PM'
    };

    // Provision Skills associations in 3NF table
    const teachSkillObj = skills.find(s => s.name === regTeachSkill);
    const learnSkillObj = skills.find(s => s.name === regLearnSkill);

    const newSkillsAssociations: UserSkill[] = [];
    if (teachSkillObj) {
      newSkillsAssociations.push({
        id: userSkills.length + 1,
        userId: newId,
        skillId: teachSkillObj.id,
        skillName: teachSkillObj.name,
        skillLevel: 'Intermediate',
        type: 'TEACH'
      });
    }
    if (learnSkillObj) {
      newSkillsAssociations.push({
        id: userSkills.length + 2,
        userId: newId,
        skillId: learnSkillObj.id,
        skillName: learnSkillObj.name,
        skillLevel: 'Beginner',
        type: 'LEARN'
      });
    }

    setUsers(prev => [...prev, newUserObj]);
    setUserSkills(prev => [...prev, ...newSkillsAssociations]);

    // Dispatch welcome notification
    const welcomeNotice: Notification = {
      id: notifications.length + 1,
      userId: newId,
      title: "🚀 Welcome to Smart Skill Swap!",
      description: `Complete introductory video lectures or schedule swap tutoring sessions with our matched peers. +100 welcome XP credited!`,
      isRead: false,
      type: 'announcement',
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [welcomeNotice, ...prev]);

    alert("User registration perfect! Please Login now.");
    setAuthScreen('login');
    setLoginEmail(cleanEmail);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSuccess(true);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('swap_current_active_user');
    setLoginEmail('');
    setLoginPass('');
    setAuthScreen('login');
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // User tutoring scheduled appointments
  const handleBookSession = (
    matchId: number,
    teacherId: number,
    learnerId: number,
    skillName: string,
    startTime: string,
    endTime: string
  ) => {
    // Calculative booking duration
    const sTime = new Date(startTime);
    const eTime = new Date(endTime);
    const diffMin = Math.round((eTime.getTime() - sTime.getTime()) / 60000);

    const newSess: Session = {
      id: sessions.length + 1,
      matchId,
      teacherId,
      learnerId,
      skillName,
      scheduledTime: startTime,
      endTime,
      durationMinutes: diffMin,
      status: 'Pending',
      roomId: `https://meet.google.com/meet-swap-${sessions.length + 1}`
    };

    setSessions(prev => [...prev, newSess]);

    // Add alert notifications for both teacher and learner
    const teacherNotice: Notification = {
      id: notifications.length + 1,
      userId: teacherId,
      title: "📅 New Tutoring Booking Received!",
      description: `Student scheduled a swap lesson for ${skillName}. Date: ${sTime.toLocaleDateString()}.`,
      isRead: false,
      type: 'session',
      createdAt: new Date().toISOString()
    };
    const learnerNotice: Notification = {
      id: notifications.length + 2,
      userId: learnerId,
      title: "📅 Swapper Lesson Class scheduled!",
      description: `We successfully locked your session with your matched mentor. VideoRoom room is generated!`,
      isRead: false,
      type: 'session',
      createdAt: new Date().toISOString()
    };

    setNotifications(prev => [teacherNotice, learnerNotice, ...prev]);
    alert("Session Scheduled Successfully! Check 'Home Dashboard' or local directories.");
    setActiveTab('dashboard');
  };

  // Simulated peer chat communications
  const handleSendMessage = (receiverId: number, text: string) => {
    const newMsg: ChatMessage = {
      id: chatMessages.length + 1,
      senderId: currentUser!.id,
      receiverId,
      messageText: text,
      createdAt: new Date().toISOString()
    };

    setChatMessages(prev => [...prev, newMsg]);

    // Send a push alert to receiver
    const alertId = notifications.length + 1;
    const peerNotice: Notification = {
      id: alertId,
      userId: receiverId,
      title: `💬 Query Message from ${currentUser!.name}`,
      description: `"${text.substring(0, 50)}..."`,
      isRead: false,
      type: 'message',
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [peerNotice, ...prev]);

    // Simulated Peer response chatbot trigger! (Makes presentation/testing feel SO alive!)
    setTimeout(() => {
      const peerObj = users.find(u => u.id === receiverId);
      const isFrontend = text.toLowerCase().includes('react') || text.toLowerCase().includes('next') || text.toLowerCase().includes('tailwind') || text.toLowerCase().includes('hook');
      const responseText = isFrontend
        ? `Wow, Aarav! This React state architecture is pristine. The persistent hooks synchronized with LocalStorage are genius. We can test this inside our next frontend review session!`
        : `Thanks for the details! I just checked your skill profile and the compatible timing matches perfectly. Let's schedule our Zoom or GMeet lesson for this weekend!`;

      const botMsg: ChatMessage = {
        id: chatMessages.length + 2,
        senderId: receiverId,
        receiverId: currentUser!.id,
        messageText: responseText,
        createdAt: new Date().toISOString()
      };
      setChatMessages(prev => [...prev, botMsg]);

      const botNotice: Notification = {
        id: notifications.length + 3,
        userId: currentUser!.id,
        title: `💬 Reply Message from ${peerObj?.name || 'Swapper Partner'}`,
        description: `"${responseText.substring(0, 50)}..."`,
        isRead: false,
        type: 'message',
        createdAt: new Date().toISOString()
      };
      setNotifications(prev => [botNotice, ...prev]);
    }, 3000);
  };

  // Video completion callback (Triggers xp, streak gains, badge awards)
  const handleCompleteLesson = (videoId: number, notesText: string) => {
    // 1. Mark video complete
    setVideos(prev => prev.map(v => v.id === videoId ? { ...v, watchedPercent: 100, isCompleted: true } : v));

    // 2. Increment active student credentials
    setUsers(prev => prev.map(u => {
      if (u.id === currentUser!.id) {
        const streakBonus = u.streak + 1;
        const xpBonus = u.xp + 100;
        const hourBonus = Number((u.hoursLearned + 0.5).toFixed(1));
        const updated = { ...u, streak: streakBonus, xp: xpBonus, hoursLearned: hourBonus };
        
        // Sync header state
        setCurrentUser(updated);
        localStorage.setItem('swap_current_active_user', JSON.stringify(updated));
        return updated;
      }
      return u;
    }));

    // 3. Dispatch accomplishment notifications
    const awardNotice: Notification = {
      id: notifications.length + 2,
      userId: currentUser!.id,
      title: "🏅 Lecture Accomplished!",
      description: `You completed training lecture study. +100 XP gained, learning levels indexed in database.`,
      isRead: false,
      type: 'achievement',
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [awardNotice, ...prev]);

    // Save notes as simulated feedback
    if (notesText.trim()) {
      const newFeedback: Feedback = {
        id: feedbacks.length + 1,
        sessionId: 101 + feedbacks.length,
        feedbackFromId: currentUser!.id,
        ratedUserId: 3, // Rohan Das fallback
        ratingTeaching: 5,
        ratingCommunication: 5,
        ratingPunctuality: 5,
        ratingKnowledge: 5,
        comment: `User Study Notes logged: ${notesText}`
      };
      setFeedbacks(prev => [newFeedback, ...prev]);
    }

    alert("Awesome work! Lecture progress committed to local state structure. +100 XP Gained!");
  };

  const handleLikeVideo = (videoId: number) => {
    setVideos(prev => prev.map(v => v.id === videoId ? { ...v, likes: v.likes + 1 } : v));
  };

  // -------------------------------------------------------------
  // ADMINISTRATIVE OVERRIDES & COMMAND OPERATIONS
  // -------------------------------------------------------------

  const handleToggleBlockUser = (userId: number) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'Active' ? 'Blocked' : 'Active';
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  const handleAddSkill = (name: string, category: string) => {
    const newS: Skill = {
      id: skills.length + 1,
      name,
      category
    };
    setSkills(prev => [...prev, newS]);
    alert(`Published new skill category "${name}" to the dynamic library index!`);
  };

  const handleAddVideo = (title: string, skillName: string, duration: number) => {
    const newV: Video = {
      id: videos.length + 1,
      title,
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      durationMinutes: duration,
      skillName,
      likes: 1,
      watchedPercent: 0,
      isCompleted: false
    };
    setVideos(prev => [...prev, newV]);
    alert(`Success: Course material published to active users.`);
  };

  const handleDeleteVideo = (videoId: number) => {
    setVideos(prev => prev.filter(v => v.id !== videoId));
  };

  const handleSendAnnouncement = (title: string, desc: string) => {
    const announceNotices: Notification[] = users.map((u, i) => ({
      id: notifications.length + 1 + i,
      userId: u.id,
      title: `📢 Announcement: ${title}`,
      description: desc,
      isRead: false,
      type: 'announcement',
      createdAt: new Date().toISOString()
    }));

    setNotifications(prev => [...announceNotices, ...prev]);
  };

  const handleMarkNotificationsRead = () => {
    setNotifications(prev => prev.map(n => n.userId === currentUser?.id ? { ...n, isRead: true } : n));
  };

  // Layout Shortcuts triggers
  const handleStartLessonDirectly = (video: Video) => {
    setSelectedVideo(video);
    setActiveTab('videos');
  };

  const handleStartChatDirectly = (peerId: number) => {
    setSelectedPeerChatId(peerId);
    setActiveTab('chat');
  };

  // -------------------------------------------------------------
  // LAYOUT RENDER (UNAUTHENTICATED VS AUTHENTICATED)
  // -------------------------------------------------------------

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 transition-colors font-sans select-none">
        
        {/* Sign In Screen */}
        {authScreen === 'login' && (
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl space-y-6 transition-all duration-300">
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-extrabold text-lg mx-auto shadow-md">
                🎓
              </div>
              <h1 className="text-2xl font-bold font-sans tracking-tight text-slate-800 dark:text-white mt-4">
                Smart Skill Swap
              </h1>
              <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">
                Collaborative Peer Exchange & Code Laboratory
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="aarav@skillswap.com (User) or vikram@admin.com (Admin)"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700/85 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white mt-1.5"
                />
              </div>

              <div>
                <div className="flex justify-between items-baseline">
                  <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">
                    Password Code
                  </label>
                  <button
                    type="button"
                    onClick={() => { setAuthScreen('forgot'); setForgotSuccess(false); }}
                    className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Forgot Credentials?
                  </button>
                </div>
                <input
                  type="password"
                  required
                  placeholder="Type anything (Password is mock bypassed)"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700/85 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white mt-1.5"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md transition-all text-sm mt-2 flex items-center justify-center gap-1.5"
              >
                <KeyRound className="w-4 h-4" />
                Sign In & Boot Sync
              </button>
            </form>

            <div className="text-center pt-2">
              <button
                onClick={() => setAuthScreen('register')}
                className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-indigo-600 transition-colors"
              >
                No account? Register standard student parameters
              </button>
            </div>

            {/* Quick-links for sandbox login shortcut */}
            <div className="bg-slate-50 dark:bg-slate-950/40 p-4 border border-slate-100 dark:border-slate-800/80 rounded-2xl">
              <span className="text-[8px] uppercase font-extrabold tracking-widest text-slate-4 dark:text-slate-500">
                Sandbox Rapid Logins
              </span>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <button
                  onClick={() => { setLoginEmail('aarav@skillswap.com'); setLoginPass('abc'); }}
                  className="p-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-[10px] font-bold rounded-lg text-left truncate flex items-center gap-1.5 dark:text-slate-300"
                >
                  👤 Student Aarav
                </button>
                <button
                  onClick={() => { setLoginEmail('vikram@admin.com'); setLoginPass('abc'); }}
                  className="p-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-[10px] font-bold rounded-lg text-left truncate flex items-center gap-1.5 dark:text-slate-300"
                >
                  ⚙️ Admin Vikram
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Register Screen */}
        {authScreen === 'register' && (
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl space-y-6 transition-all duration-300 select-all">
            <div className="text-center animate-fade-in">
              <h1 className="text-xl font-bold font-sans tracking-tight text-slate-800 dark:text-white">
                Create Student Exchange Node
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Establish credentials used for peer matches
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4 text-xs">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase">Your Named Alias</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aarav Mehta"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white mt-1"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-450 uppercase">Email Link Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. aarav@skillswap.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-slate-450 uppercase block">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white mt-1"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-450 uppercase block">Confirm password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={regConfirm}
                    onChange={(e) => setRegConfirm(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-[10px] font-bold text-indigo-500 uppercase block">I want to TEACH</label>
                  <select
                    value={regTeachSkill}
                    onChange={(e) => setRegTeachSkill(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-2 mt-1 focus:outline-none text-slate-700 dark:text-slate-350"
                  >
                    {skills.map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-indigo-500 uppercase block">I want to LEARN</label>
                  <select
                    value={regLearnSkill}
                    onChange={(e) => setRegLearnSkill(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-2 mt-1 focus:outline-none text-slate-700 dark:text-slate-350"
                  >
                    {skills.map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md transition-all text-sm mt-3 flex items-center justify-center gap-1.5"
              >
                <FileCheck className="w-4 h-4" />
                Initialize Exchange Profile
              </button>
            </form>

            <div className="text-center">
              <button
                onClick={() => setAuthScreen('login')}
                className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-indigo-600 transition-colors"
              >
                Have an account? Sign In here
              </button>
            </div>
          </div>
        )}

        {/* Forgot Password Screen */}
        {authScreen === 'forgot' && (
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl space-y-6 transition-all duration-300">
            <div className="text-center">
              <h1 className="text-xl font-bold font-sans tracking-tight text-slate-800 dark:text-white">
                Retrieve credentials
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Validate email parameter for MD5 hash resets
              </p>
            </div>

            {forgotSuccess ? (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900 rounded-2xl text-center space-y-3">
                <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto" />
                <h3 className="font-bold text-sm text-emerald-850 dark:text-emerald-200">Database query matched!</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                  Your local MD5 password parameters have been reset! Standard passwords bypass blocks dynamically in this sandbox execution.
                </p>
                <button
                  type="button"
                  onClick={() => setAuthScreen('login')}
                  className="mt-2 text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Return to Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">
                    Confirm Registered Email Link
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. aarav@skillswap.com"
                    className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white mt-1.5"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md transition-all text-sm mt-1"
                >
                  Reset parameters
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setAuthScreen('login')}
                    className="text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors"
                  >
                    Back to login window
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>
    );
  }

  // -------------------------------------------------------------
  // HOME LAYOUT FOR AUTHENTICATED NODES (COSMIC SLATE / LIGHT)
  // -------------------------------------------------------------

  const isAdmin = currentUser.role === 'Admin';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors font-sans selection:bg-indigo-500/20 select-all">
      
      {/* Dynamic Main App Header Panel */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-850 px-6 py-3.5 flex justify-between items-center transition-colors">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-600 text-white rounded-xl font-black text-sm shadow-md shadow-indigo-600/10">
            📊
          </div>
          <div>
            <h1 className="text-sm font-bold font-sans tracking-tight text-slate-800 dark:text-white">
              Smart Skill Swap
            </h1>
            <span className="text-[10px] text-indigo-500 dark:text-indigo-400 font-bold block uppercase tracking-wider leading-none mt-0.5">
              IN COLLABORATIVE STUDY
            </span>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-4">
          
          {/* Developer Export quick link */}
          <button
            onClick={() => setActiveTab('devhub')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border z-10 transition-all font-semibold text-xs text-indigo-600 dark:text-indigo-300 border-indigo-200 dark:border-indigo-900/60 leading-none ${
              activeTab === 'devhub' ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900' : 'bg-transparent hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20'
            }`}
            title="Access React & Next.js frontend templates and hosting deployments"
          >
            <Code2 className="w-4 h-4 text-indigo-500" />
            <span className="hidden sm:inline">Frontend & Dev Lab</span>
          </button>

          {/* Light/Dark Mode toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 outline-none"
            title="Toggle aesthetic light/dark palettes"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {/* Notifications Dropdown Tray */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotificationsDropdown(!showNotificationsDropdown);
                handleMarkNotificationsRead();
              }}
              className="p-2 text-slate-400 hover:text-indigo-500 transition-colors rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 outline-none relative"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
              )}
            </button>

            {showNotificationsDropdown && (
              <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl shadow-xl overflow-hidden z-50 animate-scale-up">
                <div className="p-4 border-b border-rose-50 dark:border-slate-755/50 flex justify-between items-baseline bg-slate-50/50 dark:bg-slate-900/20">
                  <span className="font-extrabold text-xs text-slate-800 dark:text-white uppercase">System Notifications</span>
                  <span className="text-[10px] font-mono text-slate-400">Unread: {unreadCount}</span>
                </div>
                
                <div className="divide-y divide-slate-100 dark:divide-slate-700/50 max-h-[300px] overflow-y-auto scrollbar-thin">
                  {notifications.filter(n => n.userId === currentUser.id).length > 0 ? (
                    notifications
                      .filter(n => n.userId === currentUser.id)
                      .map(notice => (
                        <div key={notice.id} className="p-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/20 transition-colors space-y-1">
                          <h5 className="font-bold text-xs text-slate-800 dark:text-white flex items-center gap-1">
                            {notice.title}
                          </h5>
                          <p className="text-[10px] text-slate-400 dark:text-slate-400 leading-normal">{notice.description}</p>
                          <span className="block text-[8px] font-mono text-slate-400 mt-1">
                            {new Date(notice.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      ))
                  ) : (
                    <div className="p-6 text-center text-slate-400 text-xs">
                      No active system notifications on log holds.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-[1.5px] bg-slate-200 dark:bg-slate-850"></div>

          {/* Active User node display */}
          <div className="flex items-center gap-2.5">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              referrerPolicy="no-referrer"
              className="w-8.5 h-8.5 rounded-xl object-cover border border-slate-100 dark:border-slate-800 shadow-inner"
            />
            <div className="hidden md:block">
              <span className="font-bold text-xs block leading-none">{currentUser.name}</span>
              <span className="text-[9px] font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-950 px-1.5 py-0.5 rounded uppercase mt-1 inline-block">
                {currentUser.role} Node
              </span>
            </div>
            
            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-rose-500 transition-colors rounded-xl hover:bg-rose-50/40 dark:hover:bg-rose-950/20 ml-2"
              title="Terminate Secure Session Connection"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>

        </div>
      </header>

      {/* Primary Layout Wrapper */}
      <div className="flex-1 w-full max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar Nav panels */}
        <aside className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 shadow-sm space-y-2 transition-colors">
            <span className="text-[9px] font-extrabold uppercase text-slate-4 tracking-widest px-2.5 block pb-1 border-b border-slate-100 dark:border-slate-800">
              Navigation Terminals
            </span>

            {/* Standard User Dashboard options */}
            {!isAdmin && (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'dashboard'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <LayoutDashboard className="w-4.5 h-4.5" />
                  Byju's Study Hub
                </button>

                <button
                  onClick={() => setActiveTab('matcher')}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'matcher'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <Sparkles className="w-4.5 h-4.5 text-yellow-500" />
                  Intelligent Peer Matcher
                </button>

                <button
                  onClick={() => setActiveTab('videos')}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'videos'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <Tv className="w-4.5 h-4.5 text-rose-500" />
                  Playlists Classroom
                </button>

                <button
                  onClick={() => setActiveTab('chat')}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'chat'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <Users2 className="w-4.5 h-4.5 text-blue-500" />
                  Peer Swap Conversations
                </button>
              </>
            )}

            {/* Admin Override options */}
            {isAdmin && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'admin'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <ShieldAlert className="w-4.5 h-4.5 text-cyan-400" />
                Root Administration Hub
              </button>
            )}

            {/* Developer Hub Link */}
            <button
              onClick={() => setActiveTab('devhub')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'devhub'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Code2 className="w-4.5 h-4.5 text-emerald-500" />
              Frontend & Dev Lab
            </button>

          </div>

          {/* Quick Stats sidebar widget */}
          {!isAdmin && (
            <div className="bg-gradient-to-br from-indigo-900/10 to-violet-900/10 border border-indigo-100 dark:border-indigo-950/40 rounded-2xl p-4 text-xs space-y-3">
              <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest block">Credits Balance</span>
              <div className="flex justify-between items-baseline">
                <span className="text-slate-500">Lesson Rewards Points:</span>
                <span className="font-extrabold text-indigo-600 dark:text-indigo-300 font-mono">{currentUser.xp} XP</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-slate-500">Streak Periodicity:</span>
                <span className="font-extrabold text-orange-500 font-mono">🔥 {currentUser.streak} Days</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-slate-500">Approved Tutor Rating:</span>
                <span className="font-extrabold text-yellow-500 font-mono">⭐ {currentUser.overallRating.toFixed(1)} / 5</span>
              </div>
            </div>
          )}
        </aside>

        {/* Selected navigation container */}
        <main className="lg:col-span-3">
          
          {activeTab === 'dashboard' && currentUser.role !== 'Admin' && (
            <StudentDashboard
              currentUser={currentUser}
              userSkills={userSkills}
              sessions={sessions}
              videos={videos}
              achievements={initialAchievements}
              onStartLesson={handleStartLessonDirectly}
              onNavigateToTab={setActiveTab}
              allUsers={users}
            />
          )}

          {activeTab === 'matcher' && currentUser.role !== 'Admin' && (
            <SkillMatcher
              currentUser={currentUser}
              allUsers={users}
              userSkills={userSkills}
              skillsList={skills}
              onBookSession={handleBookSession}
              onStartChat={handleStartChatDirectly}
              sessions={sessions}
            />
          )}

          {activeTab === 'videos' && currentUser.role !== 'Admin' && (
            <VideoStudio
              currentUser={currentUser}
              videos={videos}
              onCompleteLesson={handleCompleteLesson}
              onLikeVideo={handleLikeVideo}
            />
          )}

          {activeTab === 'chat' && currentUser.role !== 'Admin' && (
            <PeerChat
              currentUser={currentUser}
              allUsers={users}
              messages={chatMessages}
              onSendMessage={handleSendMessage}
              selectedPeerId={selectedPeerChatId}
              onSelectPeer={setSelectedPeerChatId}
            />
          )}

          {activeTab === 'admin' && (
            <AdminHub
              currentUser={currentUser}
              allUsers={users}
              skillsList={skills}
              sessions={sessions}
              videos={videos}
              feedbacks={feedbacks}
              onToggleBlockUser={handleToggleBlockUser}
              onAddSkill={handleAddSkill}
              onAddVideo={handleAddVideo}
              onDeleteVideo={handleDeleteVideo}
              onSendAnnouncement={handleSendAnnouncement}
            />
          )}

          {activeTab === 'devhub' && (
            <DevHub />
          )}

        </main>

      </div>

      {/* Shared visual footer bar */}
      <footer className="py-4 border-t border-slate-200 dark:border-slate-850 text-center text-[10px] text-slate-400 mt-auto transition-colors">
        Smart Skill Swap — A modern frontend peer-to-peer learning and skill exchange platform built with React, Tailwind CSS, and TypeScript.
      </footer>

    </div>
  );
}
