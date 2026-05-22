export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type SkillType = 'TEACH' | 'LEARN';
export type SessionStatus = 'Pending' | 'Ongoing' | 'Completed' | 'Cancelled';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'User';
  avatar: string;
  bio: string;
  overallRating: number;
  streak: number;
  xp: number;
  hoursLearned: number;
  status: 'Active' | 'Blocked';
  availability: string; // e.g., "Weekends 2 PM - 5 PM"
}

export interface Skill {
  id: number;
  name: string;
  category: string;
}

export interface UserSkill {
  id: number;
  userId: number;
  skillId: number;
  skillName: string;
  skillLevel: SkillLevel;
  type: SkillType;
}

export interface Match {
  id: number;
  userAId: number;
  userBId: number;
  skillAtoTeachB: string; // User A teaches to B
  skillBtoTeachA: string; // User B teaches to A
  matchPercentage: number;
  compatibilityScore: number;
  skillLevelMatch: 'High' | 'Medium' | 'Low';
  availabilityMatch: 'Optimal' | 'Compatible' | 'Conflict';
}

export interface Session {
  id: number;
  matchId: number;
  teacherId: number;
  learnerId: number;
  skillName: string;
  scheduledTime: string;
  endTime: string;
  durationMinutes: number;
  status: SessionStatus;
  roomId?: string; // Virtual meeting room
}

export interface Feedback {
  id: number;
  sessionId: number;
  feedbackFromId: number;
  ratedUserId: number;
  ratingTeaching: number;
  ratingCommunication: number;
  ratingPunctuality: number;
  ratingKnowledge: number;
  comment: string;
}

export interface Notification {
  id: number;
  userId: number;
  title: string;
  description: string;
  isRead: boolean;
  type: 'match' | 'session' | 'message' | 'achievement' | 'announcement';
  createdAt: string;
}

export interface Video {
  id: number;
  title: string;
  url: string;
  durationMinutes: number;
  skillName: string;
  likes: number;
  watchedPercent: number; // For demo progress
  isCompleted: boolean;
}

export interface progressRecord {
  id: number;
  userId: number;
  skillName: string;
  progressPercent: number;
  hours: number;
}

export interface ChatMessage {
  id: number;
  senderId: number;
  receiverId: number;
  messageText: string;
  createdAt: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  badgeName: string;
  unlockedAt?: string;
  requirement: string;
}
