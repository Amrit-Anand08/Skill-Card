import React from 'react';
import { AchievementsView } from './components/AchievementsView';
import { CertificationsView } from './components/CertificationsView';
import { CreateSkillCardModal } from './components/CreateSkillCardModal';
import { DashboardView } from './components/DashboardView';
import { EndorsementsView } from './components/EndorsementsView';
import { LandingPage } from './components/LandingPage';
import { LearningJourneyView } from './components/LearningJourneyView';
import { MySkillCardsView } from './components/MySkillCardsView';
import { ProjectsView } from './components/ProjectsView';
import { PublicProfileView } from './components/PublicProfileView';
import { SettingsView } from './components/SettingsView';
import { ShareProfileModal } from './components/ShareProfileModal';
import { SkillCardDetailModal } from './components/SkillCardDetailModal';
import { ToastContainer } from './components/ToastContainer';
import { WorkspaceShell } from './components/WorkspaceShell';
import { PassportProvider, usePassport } from './context/PassportContext';

const AppRouter: React.FC = () => {
  const { screen, activeView } = usePassport();

  const renderWorkspaceView = () => {
    switch (activeView) {
      case 'overview':
        return <DashboardView />;
      case 'skills':
        return <MySkillCardsView />;
      case 'projects':
        return <ProjectsView />;
      case 'certifications':
        return <CertificationsView />;
      case 'achievements':
        return <AchievementsView />;
      case 'journey':
        return <LearningJourneyView />;
      case 'endorsements':
        return <EndorsementsView />;
      case 'public-profile':
        return <PublicProfileView />;
      case 'settings':
        return <SettingsView />;
    }
  };

  return (
    <>
      {screen === 'landing' ? (
        <LandingPage />
      ) : (
        <WorkspaceShell>{renderWorkspaceView()}</WorkspaceShell>
      )}
      <SkillCardDetailModal />
      <CreateSkillCardModal />
      <ShareProfileModal />
      <ToastContainer />
    </>
  );
};

export default function App() {
  return (
    <PassportProvider>
      <AppRouter />
    </PassportProvider>
  );
}
