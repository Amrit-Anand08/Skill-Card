import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_PASSPORT_STATE } from '../data/seedData';
import {
  Achievement,
  AppScreen,
  Certification,
  Endorsement,
  LearningSession,
  PassportState,
  Project,
  RecommendedSkill,
  SkillCard,
  UserProfile,
  WorkspaceView,
} from '../types';

const STORAGE_KEY = 'skillcard_passport_v1';

interface ToastMessage {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'warning';
}

interface PassportContextValue {
  state: PassportState;
  screen: AppScreen;
  activeView: WorkspaceView;
  searchQuery: string;
  selectedSkillId: string | null;
  isCreateSkillOpen: boolean;
  isShareModalOpen: boolean;
  toasts: ToastMessage[];
  setScreen: (screen: AppScreen) => void;
  setActiveView: (view: WorkspaceView) => void;
  navigateToWorkspace: (view?: WorkspaceView) => void;
  setSearchQuery: (query: string) => void;
  openSkillDetail: (skillId: string) => void;
  closeSkillDetail: () => void;
  openCreateSkillModal: () => void;
  closeCreateSkillModal: () => void;
  openShareModal: () => void;
  closeShareModal: () => void;
  showToast: (message: string, tone?: 'success' | 'info' | 'warning') => void;
  dismissToast: (id: string) => void;
  createSkillCard: (input: Omit<SkillCard, 'id' | 'code' | 'updatedAt' | 'updatedTimestamp'>) => SkillCard;
  updateSkillCard: (id: string, updates: Partial<SkillCard>) => void;
  deleteSkillCard: (id: string) => void;
  addRecommendedSkill: (rec: RecommendedSkill) => void;
  addProject: (input: Omit<Project, 'id'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addCertification: (input: Omit<Certification, 'id'>) => void;
  verifyCertification: (id: string) => void;
  deleteCertification: (id: string) => void;
  addAchievement: (input: Omit<Achievement, 'id'>) => void;
  addEndorsement: (input: Omit<Endorsement, 'id' | 'dateLabel'>) => void;
  logLearningSession: (input: Omit<LearningSession, 'id' | 'dateLabel'>) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  toggleTheme: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetDemoData: () => void;
}

const PassportContext = createContext<PassportContextValue | null>(null);

function loadInitialState(): PassportState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PassportState>;
      if (parsed && Array.isArray(parsed.skills) && parsed.profile) {
        return {
          ...INITIAL_PASSPORT_STATE,
          ...parsed,
          profile: {
            ...INITIAL_PASSPORT_STATE.profile,
            ...parsed.profile,
          },
        };
      }
    }
  } catch {
    // Fallback to initial seeded state if localStorage is unavailable or malformed
  }
  return INITIAL_PASSPORT_STATE;
}

export const PassportProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PassportState>(loadInitialState);
  const [screen, setScreen] = useState<AppScreen>('landing');
  const [activeView, setActiveView] = useState<WorkspaceView>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [isCreateSkillOpen, setIsCreateSkillOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const showToast = (message: string, tone: 'success' | 'info' | 'warning' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const navigateToWorkspace = (view: WorkspaceView = 'overview') => {
    setActiveView(view);
    setScreen('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const createSkillCard = (
    input: Omit<SkillCard, 'id' | 'code' | 'updatedAt' | 'updatedTimestamp'>
  ): SkillCard => {
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newCard: SkillCard = {
      ...input,
      id: `sk-${Date.now()}`,
      code: `SC-${randomCode}`,
      updatedAt: 'Dec 2026',
      updatedTimestamp: 20261210,
      isCore: true,
    };

    setState((prev) => ({
      ...prev,
      skills: [newCard, ...prev.skills],
      achievements: [
        {
          id: `ach-${Date.now()}`,
          title: `Created ${newCard.name} Skill Card`,
          subtitle: `${newCard.category} · ${newCard.level} (${newCard.proficiency}%)`,
          dateLabel: 'Today',
          category: 'Milestone',
          icon: newCard.icon,
          tone: 'primary',
          skillId: newCard.id,
        },
        ...prev.achievements,
      ],
    }));

    showToast(`Created Skill Card for ${newCard.name}`);
    return newCard;
  };

  const updateSkillCard = (id: string, updates: Partial<SkillCard>) => {
    setState((prev) => ({
      ...prev,
      skills: prev.skills.map((s) =>
        s.id === id
          ? {
              ...s,
              ...updates,
              updatedAt: 'Dec 2026',
              updatedTimestamp: Date.now(),
            }
          : s
      ),
    }));
    showToast('Skill Card updated');
  };

  const deleteSkillCard = (id: string) => {
    const target = state.skills.find((s) => s.id === id);
    setState((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
      projects: prev.projects.map((p) => ({
        ...p,
        skillIds: p.skillIds.filter((sid) => sid !== id),
      })),
      certifications: prev.certifications.map((c) => ({
        ...c,
        skillIds: c.skillIds.filter((sid) => sid !== id),
      })),
    }));
    if (selectedSkillId === id) {
      setSelectedSkillId(null);
    }
    showToast(`Removed ${target?.name ?? 'Skill Card'}`, 'info');
  };

  const addRecommendedSkill = (rec: RecommendedSkill) => {
    const newCard: SkillCard = {
      id: `sk-${Date.now()}`,
      code: `SC-${Math.floor(1000 + Math.random() * 9000)}`,
      name: rec.name,
      subtitle: rec.subtitle,
      category: rec.category,
      level: 'Intermediate',
      years: 1.0,
      proficiency: 70,
      status: 'In Progress',
      icon: rec.icon,
      tone: rec.tone,
      updatedAt: 'Dec 2026',
      updatedTimestamp: 20261210,
      isCore: true,
      summary: `${rec.reason}. Track milestones, link shipped repositories, and attach certifications.`,
      highlights: ['Added from Recommended Next Skills'],
    };

    setState((prev) => ({
      ...prev,
      skills: [newCard, ...prev.skills],
      recommendedSkills: prev.recommendedSkills.filter((r) => r.id !== rec.id),
      achievements: [
        {
          id: `ach-${Date.now()}`,
          title: `Started ${rec.name} Skill Card`,
          subtitle: rec.reason,
          dateLabel: 'Today',
          category: 'Milestone',
          icon: rec.icon,
          tone: 'primary',
          skillId: newCard.id,
        },
        ...prev.achievements,
      ],
    }));

    showToast(`Added ${rec.name} to My Skill Cards`);
  };

  const addProject = (input: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...input,
      id: `prj-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      projects: [newProject, ...prev.projects],
      achievements: [
        {
          id: `ach-${Date.now()}`,
          title: `Shipped ${newProject.title}`,
          subtitle: `Linked to ${newProject.skillIds.length} Skill Card${newProject.skillIds.length === 1 ? '' : 's'}`,
          dateLabel: 'Today',
          category: 'Project',
          icon: 'rocket_launch',
          tone: 'primary',
        },
        ...prev.achievements,
      ],
    }));
    showToast(`Added project "${newProject.title}"`);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
    showToast('Project updated');
  };

  const deleteProject = (id: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
    showToast('Project removed', 'info');
  };

  const addCertification = (input: Omit<Certification, 'id'>) => {
    const newCert: Certification = {
      ...input,
      id: `cert-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      certifications: [newCert, ...prev.certifications],
      achievements: [
        {
          id: `ach-${Date.now()}`,
          title: `${newCert.title} Added`,
          subtitle: `Issued by ${newCert.issuer}`,
          dateLabel: 'Today',
          category: 'Verification',
          icon: 'workspace_premium',
          tone: newCert.status === 'Verified' ? 'success' : 'secondary',
        },
        ...prev.achievements,
      ],
    }));
    showToast(`Added certification "${newCert.title}"`);
  };

  const verifyCertification = (id: string) => {
    const cert = state.certifications.find((c) => c.id === id);
    if (!cert) return;

    setState((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) =>
        c.id === id ? { ...c, status: 'Verified' } : c
      ),
      skills: prev.skills.map((s) =>
        cert.skillIds.includes(s.id) ? { ...s, status: 'Verified' } : s
      ),
      achievements: [
        {
          id: `ach-${Date.now()}`,
          title: `${cert.title} Verified`,
          subtitle: `Credential ${cert.credentialId} confirmed`,
          dateLabel: 'Today',
          category: 'Verification',
          icon: 'verified',
          tone: 'success',
        },
        ...prev.achievements,
      ],
    }));
    showToast(`Verified credential ${cert.credentialId}`);
  };

  const deleteCertification = (id: string) => {
    setState((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
    showToast('Certification removed', 'info');
  };

  const addAchievement = (input: Omit<Achievement, 'id'>) => {
    setState((prev) => ({
      ...prev,
      achievements: [{ ...input, id: `ach-${Date.now()}` }, ...prev.achievements],
    }));
    showToast('Achievement logged');
  };

  const addEndorsement = (input: Omit<Endorsement, 'id' | 'dateLabel'>) => {
    const newEndorsement: Endorsement = {
      ...input,
      id: `end-${Date.now()}`,
      dateLabel: 'Dec 09, 2026',
    };

    setState((prev) => ({
      ...prev,
      endorsements: [newEndorsement, ...prev.endorsements],
      achievements: [
        {
          id: `ach-${Date.now()}`,
          title: `Endorsed by ${newEndorsement.authorName}`,
          subtitle: `${newEndorsement.authorRole}, ${newEndorsement.authorCompany}`,
          dateLabel: 'Today',
          category: 'Endorsement',
          icon: 'recommend',
          tone: 'secondary',
        },
        ...prev.achievements,
      ],
    }));
    showToast(`Endorsement from ${newEndorsement.authorName} added`);
  };

  const logLearningSession = (input: Omit<LearningSession, 'id' | 'dateLabel'>) => {
    const newSession: LearningSession = {
      ...input,
      id: `ls-${Date.now()}`,
      dateLabel: 'Dec 09, 2026',
    };

    setState((prev) => {
      const updatedWeeks = prev.heatmapWeeks.map((week, wIdx) => {
        if (wIdx !== prev.heatmapWeeks.length - 1) return week;
        return week.map((day, dIdx) => {
          if (dIdx !== week.length - 1) return day;
          const nextCount = day.count + 1;
          const nextLevel: 0 | 1 | 2 | 3 =
            nextCount >= 4 ? 3 : nextCount >= 2 ? 2 : 1;
          return { ...day, count: nextCount, level: nextLevel };
        });
      });

      return {
        ...prev,
        learningSessions: [newSession, ...prev.learningSessions],
        heatmapWeeks: updatedWeeks,
        profile: {
          ...prev.profile,
          weeklyFocusHours: Number((prev.profile.weeklyFocusHours + input.hours).toFixed(1)),
          streakDays: prev.profile.streakDays + (prev.heatmapWeeks[15][6].count === 0 ? 1 : 0),
        },
      };
    });

    showToast(`Logged ${input.hours}h learning session`);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...updates,
      },
    }));
    showToast('Profile settings saved');
  };

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    showToast('All notifications marked read', 'info');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_PASSPORT_STATE);
    showToast('Demo passport data restored', 'info');
  };

  return (
    <PassportContext.Provider
      value={{
        state,
        screen,
        activeView,
        searchQuery,
        selectedSkillId,
        isCreateSkillOpen,
        isShareModalOpen,
        toasts,
        setScreen,
        setActiveView,
        navigateToWorkspace,
        setSearchQuery,
        openSkillDetail: (id) => setSelectedSkillId(id),
        closeSkillDetail: () => setSelectedSkillId(null),
        openCreateSkillModal: () => setIsCreateSkillOpen(true),
        closeCreateSkillModal: () => setIsCreateSkillOpen(false),
        openShareModal: () => setIsShareModalOpen(true),
        closeShareModal: () => setIsShareModalOpen(false),
        showToast,
        dismissToast,
        createSkillCard,
        updateSkillCard,
        deleteSkillCard,
        addRecommendedSkill,
        addProject,
        updateProject,
        deleteProject,
        addCertification,
        verifyCertification,
        deleteCertification,
        addAchievement,
        addEndorsement,
        logLearningSession,
        updateProfile,
        toggleTheme,
        markNotificationRead,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </PassportContext.Provider>
  );
};

export function usePassport(): PassportContextValue {
  const ctx = useContext(PassportContext);
  if (!ctx) {
    throw new Error('usePassport must be used within PassportProvider');
  }
  return ctx;
}
