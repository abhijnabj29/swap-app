import { User, Skill, UserSkill, Match, Session, Feedback, Notification, Video, ChatMessage, Achievement } from './types';

export const initialUsers: User[] = [
  {
    id: 1,
    name: "Aarav Mehta",
    email: "aarav@skillswap.com",
    role: "User",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120",
    bio: "Full Stack Developer. Code enthusiast. Always keen on sharing Python fundamentals and exploring modern frontend React frameworks.",
    overallRating: 4.8,
    streak: 8,
    xp: 650,
    hoursLearned: 12.5,
    status: 'Active',
    availability: "Weekdays 6 PM - 8 PM"
  },
  {
    id: 2,
    name: "Sneha Sharma",
    email: "sneha@skillswap.com",
    role: "User",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120",
    bio: "UX Researcher. Love designing accessible, high-converting layouts. Keen to learn Python for digital analytical processing.",
    overallRating: 4.9,
    streak: 15,
    xp: 980,
    hoursLearned: 24.0,
    status: 'Active',
    availability: "Saturdays 10 AM - 4 PM"
  },
  {
    id: 3,
    name: "Rohan Das",
    email: "rohan@skillswap.com",
    role: "User",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
    bio: "Data Analyst. Master of Pandas, Numpy, and SQL databases. Wanting to learn UI branding, Figma, and basic Tailwind css.",
    overallRating: 4.6,
    streak: 4,
    xp: 320,
    hoursLearned: 6.0,
    status: 'Active',
    availability: "Weekends 1 PM - 5 PM"
  },
  {
    id: 4,
    name: "Sarah Jenkins",
    email: "sarah@skillswap.com",
    role: "User",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120",
    bio: "C++ veteran & embedded systems engineer. Wanting to acquire practical Python scripting skills for scripting custom tests.",
    overallRating: 4.7,
    streak: 7,
    xp: 490,
    hoursLearned: 9.5,
    status: 'Active',
    availability: "Tues/Thurs 5 PM - 8 PM"
  },
  {
    id: 5,
    name: "Vikram Malhotra",
    email: "vikram@admin.com",
    role: "Admin",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120",
    bio: "Platform Administrator. Managing skill catalog databases, user authentication audits, and system infrastructure performance.",
    overallRating: 5.0,
    streak: 1,
    xp: 1200,
    hoursLearned: 0.0,
    status: 'Active',
    availability: "Always Active"
  }
];

export const initialSkills: Skill[] = [
  { id: 1, name: "Python Scripting", category: "Programming" },
  { id: 2, name: "Next.js App Routing", category: "Frontend Development" },
  { id: 3, name: "React Frontend", category: "Web Development" },
  { id: 4, name: "Static Web Hosting & Vercel", category: "Cloud Hosting" },
  { id: 5, name: "C++ Embedded Engines", category: "Systems" },
  { id: 6, name: "Tailwind UI & Figma", category: "Design" },
  { id: 7, name: "Figma UI/UX", category: "Design" },
  { id: 8, name: "Machine Learning Basics", category: "Artificial Intelligence" }
];

export const initialUserSkills: UserSkill[] = [
  // Aarav
  { id: 1, userId: 1, skillId: 1, skillName: "Python Scripting", skillLevel: "Advanced", type: "TEACH" },
  { id: 2, userId: 1, skillId: 2, skillName: "Next.js App Routing", skillLevel: "Beginner", type: "LEARN" },
  
  // Sneha
  { id: 3, userId: 2, skillId: 6, skillName: "Tailwind UI & Figma", skillLevel: "Advanced", type: "TEACH" },
  { id: 4, userId: 2, skillId: 1, skillName: "Python Scripting", skillLevel: "Beginner", type: "LEARN" },
  
  // Rohan
  { id: 5, userId: 3, skillId: 8, skillName: "Machine Learning Basics", skillLevel: "Advanced", type: "TEACH" },
  { id: 6, userId: 3, skillId: 6, skillName: "Tailwind UI & Figma", skillLevel: "Intermediate", type: "LEARN" },
  
  // Sarah
  { id: 7, userId: 4, skillId: 5, skillName: "C++ Embedded Engines", skillLevel: "Advanced", type: "TEACH" },
  { id: 8, userId: 4, skillId: 1, skillName: "Python Scripting", skillLevel: "Beginner", type: "LEARN" }
];

export const initialVideos: Video[] = [
  {
    id: 1,
    title: "1. Understanding Next.js App Router & Layouts",
    url: "https://www.youtube.com/embed/grEKMHGYYdw",
    durationMinutes: 12,
    skillName: "Next.js App Routing",
    likes: 42,
    watchedPercent: 80,
    isCompleted: false
  },
  {
    id: 2,
    title: "2. Server Components vs Client Components",
    url: "https://www.youtube.com/embed/v7q6m4g6Z-M",
    durationMinutes: 15,
    skillName: "Next.js App Routing",
    likes: 68,
    watchedPercent: 30,
    isCompleted: false
  },
  {
    id: 3,
    title: "3. Deploying static websites with Vercel and Netlify CDNs",
    url: "https://www.youtube.com/embed/xS6Y1b8_X3g",
    durationMinutes: 20,
    skillName: "Static Web Hosting & Vercel",
    likes: 95,
    watchedPercent: 100,
    isCompleted: true
  },
  {
    id: 4,
    title: "4. Global Edge Caching & Edge Middleware Recipes",
    url: "https://www.youtube.com/embed/Y0TOfv64_Ew",
    durationMinutes: 25,
    skillName: "Static Web Hosting & Vercel",
    likes: 110,
    watchedPercent: 0,
    isCompleted: false
  },
  {
    id: 5,
    title: "5. Python Variables, Lists, and Pandas Slicing",
    url: "https://www.youtube.com/embed/rfscVS0vtbw",
    durationMinutes: 18,
    skillName: "Python Scripting",
    likes: 128,
    watchedPercent: 0,
    isCompleted: false
  }
];

export const initialSessions: Session[] = [
  {
    id: 1,
    matchId: 101,
    teacherId: 1, // Aarav
    learnerId: 2, // Sneha
    skillName: "Python Scripting",
    scheduledTime: "2026-05-25T18:00:00Z",
    endTime: "2026-05-25T19:00:00Z",
    durationMinutes: 60,
    status: "Completed",
    roomId: "https://meet.google.com/abc-xyz-123"
  },
  {
    id: 2,
    matchId: 102,
    teacherId: 4, // Sarah
    learnerId: 1, // Aarav
    skillName: "C++ Embedded Engines",
    scheduledTime: "2026-05-28T17:00:00Z",
    endTime: "2026-05-28T18:30:00Z",
    durationMinutes: 90,
    status: "Pending",
    roomId: "https://meet.google.com/cpp-swap-session"
  }
];

export const initialFeedbacks: Feedback[] = [
  {
    id: 1,
    sessionId: 1,
    feedbackFromId: 2, // Sneha gave review to Aarav
    ratedUserId: 1, // Aarav
    ratingTeaching: 5,
    ratingCommunication: 5,
    ratingPunctuality: 4,
    ratingKnowledge: 5,
    comment: "Aarav is an awesome mentor! Explained Python list comprehensions and dictionaries in such a simple, visual manner. Understood immediately."
  }
];

export const initialNotifications: Notification[] = [
  {
    id: 1,
    userId: 1,
    title: "💡 Perfect Match Found!",
    description: "Sarah Jenkins is offering C++ Embedded Engines and wants to learn Python Scripting. Get matched now!",
    isRead: false,
    type: 'match',
    createdAt: "2026-05-22T10:00:00Z"
  },
  {
    id: 2,
    userId: 1,
    title: "📅 Upcoming Session Reminder",
    description: "Your C++ tutoring session with Sarah is scheduled for May 28 at 5:00 PM.",
    isRead: false,
    type: 'session',
    createdAt: "2026-05-22T12:30:00Z"
  }
];

export const initialAchievements: Achievement[] = [
  {
    id: "active_learner",
    name: "Active Learner Badge",
    description: "Awarded for completing your first peer-matching video lesson.",
    badgeName: "🛡️ Swift Explorer",
    requirement: "Complete 1 session"
  },
  {
    id: "python_master",
    name: "Python Guru",
    description: "Taught 3 or more users how to structure Python projects.",
    badgeName: "🐍 Python Centurion",
    requirement: "Teach Python (3 Swaps)"
  },
  {
    id: "mentor_supreme",
    name: "Top-Tier Mentor",
    description: "Earn 5-star ratings continuously for teaching communication.",
    badgeName: "🎓 Grandmaster Tutor",
    requirement: "Maintain Rating >= 4.8"
  },
  {
    id: "streak_god",
    name: "7-Day Learning Streak",
    description: "Keep the momentum! Unlocked for study activity 7 days in a row.",
    badgeName: "🔥 Unstoppable Fire",
    requirement: "Streak >= 7 days"
  }
];

export const initialChatMessages: ChatMessage[] = [
  {
    id: 1,
    senderId: 4, // Sarah
    receiverId: 1, // Aarav
    messageText: "Hi Aarav! Saw that we matched perfectly. I can teach you C++ compiler optimization techniques if you can help me write Python scripts to parser log outputs.",
    createdAt: "2026-05-22T11:00:00Z"
  },
  {
    id: 2,
    senderId: 1, // Aarav
    receiverId: 4, // Sarah
    messageText: "Hi Sarah! That sounds like an amazing exchange. I would love to understand C++ stack allocations and pointers. I am absolutely up to tutor you in Python standard library and pandas!",
    createdAt: "2026-05-22T11:15:00Z"
  }
];
