export type SkillCategory =
  | 'Backend'
  | 'Frontend'
  | 'Computer Science'
  | 'Database'
  | 'Design';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type SkillTone = 'primary' | 'secondary' | 'tertiary' | 'neutral';

export type VerificationStatus = 'Verified' | 'In Progress';

export interface SkillCard {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: SkillCategory;
  level: SkillLevel;
  years: number;
  proficiency: number;
  status: VerificationStatus;
  icon: string;
  tone: SkillTone;
  updatedAt: string;
  updatedTimestamp: number;
  isCore?: boolean;
  isFeatured?: boolean;
  summary: string;
  highlights: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  role: string;
  status: 'Shipped' | 'Active';
  completedAt: string;
  repoUrl: string;
  liveUrl?: string;
  skillIds: string[];
  metrics: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  credentialId: string;
  issuedAt: string;
  expiresAt?: string;
  status: 'Verified' | 'Pending';
  verifyUrl: string;
  skillIds: string[];
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  category: 'Verification' | 'Project' | 'Endorsement' | 'Milestone';
  icon: string;
  tone: 'success' | 'primary' | 'secondary' | 'tertiary';
  skillId?: string;
}

export interface Endorsement {
  id: string;
  authorName: string;
  authorRole: string;
  authorCompany: string;
  authorAvatar?: string;
  quote: string;
  skillIds: string[];
  dateLabel: string;
}

export interface LearningSession {
  id: string;
  title: string;
  skillId: string;
  hours: number;
  dateLabel: string;
  notes: string;
  type: 'Project Build' | 'Practice' | 'Coursework' | 'Code Review';
}

export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3;
}

export interface RecommendedSkill {
  id: string;
  name: string;
  reason: string;
  category: SkillCategory;
  subtitle: string;
  icon: string;
  tone: SkillTone;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timeAgo: string;
  read: boolean;
  targetView: WorkspaceView;
}

export interface UserProfile {
  name: string;
  handle: string;
  headline: string;
  location: string;
  bio: string;
  avatarUrl: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  profileViews: number;
  profileViewsDelta: string;
  streakDays: number;
  weeklyFocusHours: number;
  showProficiencyScores: boolean;
  showActivityHeatmap: boolean;
  showContactEmail: boolean;
}

export type AppScreen = 'landing' | 'workspace';

export type WorkspaceView =
  | 'overview'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'achievements'
  | 'journey'
  | 'endorsements'
  | 'public-profile'
  | 'settings';

export interface PassportState {
  profile: UserProfile;
  skills: SkillCard[];
  projects: Project[];
  certifications: Certification[];
  achievements: Achievement[];
  endorsements: Endorsement[];
  learningSessions: LearningSession[];
  heatmapWeeks: HeatmapDay[][];
  recommendedSkills: RecommendedSkill[];
  notifications: NotificationItem[];
  theme: 'light' | 'dark';
}
