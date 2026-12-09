import React, { useEffect, useRef, useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { WorkspaceView } from '../types';
import { Avatar } from './Avatar';
import { Icon } from './Icon';

interface NavItem {
  id: WorkspaceView;
  label: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: 'dashboard' },
  { id: 'skills', label: 'My Skill Cards', icon: 'style' },
  { id: 'projects', label: 'Projects', icon: 'folder_code' },
  { id: 'certifications', label: 'Certifications', icon: 'workspace_premium' },
  { id: 'achievements', label: 'Achievements', icon: 'military_tech' },
  { id: 'journey', label: 'Learning Journey', icon: 'route' },
  { id: 'endorsements', label: 'Endorsements', icon: 'recommend' },
  { id: 'public-profile', label: 'Public Profile', icon: 'public' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export const WorkspaceShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    state,
    activeView,
    setActiveView,
    setScreen,
    searchQuery,
    setSearchQuery,
    openSkillDetail,
    markNotificationRead,
    markAllNotificationsRead,
    toggleTheme,
  } = usePassport();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const q = searchQuery.trim().toLowerCase();
  const matchedSkills = q
    ? state.skills
        .filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.subtitle.toLowerCase().includes(q) ||
            s.category.toLowerCase().includes(q)
        )
        .slice(0, 4)
    : [];
  const matchedProjects = q
    ? state.projects
        .filter(
          (p) =>
            p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
        )
        .slice(0, 3)
    : [];
  const matchedCerts = q
    ? state.certifications
        .filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.issuer.toLowerCase().includes(q) ||
            c.credentialId.toLowerCase().includes(q)
        )
        .slice(0, 3)
    : [];

  const hasSearchResults =
    matchedSkills.length > 0 || matchedProjects.length > 0 || matchedCerts.length > 0;

  const handleNavClick = (view: WorkspaceView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const SidebarContent = () => (
    <>
      <div className="p-gutter-md flex flex-col gap-gutter-lg">
        {/* Brand */}
        <button
          type="button"
          onClick={() => setScreen('landing')}
          title="Return to Skill Card Home"
          className="flex items-center gap-gutter-sm px-2 py-1 text-light-on-surface dark:text-dark-on-surface hover:opacity-85 transition-opacity text-left"
        >
          <span className="w-7 h-7 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <Icon name="badge" className="text-body-md" />
          </span>
          <span className="font-headline text-headline-sm tracking-tight">Skill Card</span>
        </button>

        {/* Primary Navigation */}
        <nav className="flex flex-col gap-1" aria-label="Sidebar navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center justify-between px-3 py-2 rounded font-label text-label-lg transition-colors duration-150 text-left ${
                  isActive
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
                }`}
              >
                <span className="flex items-center gap-gutter-sm min-w-0">
                  <Icon name={item.icon} filled={isActive} className="text-headline-sm shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === 'skills' && (
                  <span
                    className={`font-mono text-mono-sm px-1.5 py-0.5 rounded-full tabular-nums shrink-0 ${
                      isActive
                        ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {state.skills.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Identity Footer */}
      <div className="p-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
        <button
          type="button"
          onClick={() => handleNavClick('public-profile')}
          className="w-full flex items-center gap-gutter-sm p-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors text-left"
        >
          <Avatar
            src={state.profile.avatarUrl}
            name={state.profile.name}
            className="w-9 h-9"
          />
          <div className="min-w-0">
            <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
              {state.profile.name}
            </p>
            <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              @{state.profile.handle}
            </p>
          </div>
        </button>
      </div>
    </>
  );

  return (
    <div className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased min-h-screen flex">
      {/* Persistent Desktop Left Sidebar */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-60 lg:shrink-0 min-h-screen bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-r border-light-outline-variant dark:border-dark-outline-variant justify-between sticky top-0 h-screen overflow-y-auto">
        <SidebarContent />
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-black/45"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <aside className="w-64 h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-r border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between overflow-y-auto">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Workspace Column */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header Bar */}
        <header className="no-print sticky top-0 z-20 h-16 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-light-outline-variant dark:border-dark-outline-variant px-gutter-md lg:px-gutter-xl flex items-center justify-between gap-gutter-md">
          <div ref={searchRef} className="relative flex items-center gap-gutter-sm flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
            >
              <Icon name="menu" className="text-headline-md" />
            </button>

            <label className="relative flex items-center w-full">
              <span className="sr-only">Search skills, projects, or certifications</span>
              <Icon
                name="search"
                className="absolute left-3 text-light-on-surface-variant dark:text-dark-on-surface-variant text-headline-sm pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills, projects, or certs..."
                className="w-full pl-9 pr-3 py-1.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container-low focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary outline-none transition-colors"
              />
            </label>

            {/* Quick Global Search Dropdown */}
            {searchFocused && q.length > 0 && (
              <div className="absolute left-0 right-0 top-12 z-40 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md shadow-lg overflow-hidden">
                {!hasSearchResults ? (
                  <p className="p-gutter-md font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No matching skills, projects, or certifications for “{searchQuery}”.
                  </p>
                ) : (
                  <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant max-h-80 overflow-y-auto">
                    {matchedSkills.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-1 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Skill Cards
                        </p>
                        {matchedSkills.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              openSkillDetail(s.id);
                            }}
                            className="w-full px-2 py-1.5 rounded hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container flex items-center justify-between text-left"
                          >
                            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                              {s.name}
                            </span>
                            <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                              {s.proficiency}%
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                    {matchedProjects.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-1 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Projects
                        </p>
                        {matchedProjects.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              setActiveView('projects');
                            }}
                            className="w-full px-2 py-1.5 rounded hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container flex items-center justify-between text-left"
                          >
                            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                              {p.title}
                            </span>
                            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {p.completedAt}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                    {matchedCerts.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-1 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Certifications
                        </p>
                        {matchedCerts.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              setSearchFocused(false);
                              setActiveView('certifications');
                            }}
                            className="w-full px-2 py-1.5 rounded hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container flex items-center justify-between text-left"
                          >
                            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                              {c.title}
                            </span>
                            <span className="font-mono text-mono-sm text-success shrink-0 ml-2">
                              {c.status}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            {/* Notifications */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
              >
                <Icon name="notifications" className="text-headline-sm" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-11 w-80 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md shadow-lg overflow-hidden z-40">
                  <div className="px-gutter-md py-2.5 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                    <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                      Notifications
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant max-h-80 overflow-y-auto">
                    {state.notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                          setActiveView(n.targetView);
                        }}
                        className={`w-full text-left p-gutter-md hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors flex flex-col gap-1 ${
                          !n.read ? 'bg-light-primary-container/20 dark:bg-dark-primary-container/20' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                            {n.title}
                          </span>
                          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                            {n.timeAgo}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {n.detail}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Help */}
            <button
              type="button"
              aria-label="Help and documentation"
              onClick={() => setHelpOpen(true)}
              className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
            >
              <Icon name="help" className="text-headline-sm" />
            </button>

            {/* User Menu */}
            <div ref={userRef} className="relative ml-1">
              <button
                type="button"
                onClick={() => setUserMenuOpen((o) => !o)}
                aria-label="Open account menu"
                className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Avatar
                  src={state.profile.avatarUrl}
                  name={state.profile.name}
                  className="w-9 h-9"
                />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-11 w-56 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md shadow-lg overflow-hidden z-40">
                  <div className="px-gutter-md py-2.5 border-b border-light-outline-variant dark:border-dark-outline-variant">
                    <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                      {state.profile.name}
                    </p>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      skillcard.app/@{state.profile.handle}
                    </p>
                  </div>
                  <div className="p-1 flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        setActiveView('public-profile');
                      }}
                      className="px-3 py-2 rounded text-left font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container flex items-center gap-2"
                    >
                      <Icon name="public" className="text-body-lg" />
                      <span>Public Profile</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        toggleTheme();
                      }}
                      className="px-3 py-2 rounded text-left font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container flex items-center gap-2"
                    >
                      <Icon
                        name={state.theme === 'dark' ? 'light_mode' : 'dark_mode'}
                        className="text-body-lg"
                      />
                      <span>{state.theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        setActiveView('settings');
                      }}
                      className="px-3 py-2 rounded text-left font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container flex items-center gap-2"
                    >
                      <Icon name="settings" className="text-body-lg" />
                      <span>Passport Settings</span>
                    </button>
                    <div className="my-1 border-t border-light-outline-variant dark:border-dark-outline-variant" />
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        setScreen('landing');
                      }}
                      className="px-3 py-2 rounded text-left font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container flex items-center gap-2"
                    >
                      <Icon name="home" className="text-body-lg" />
                      <span>Landing Page</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main View Content */}
        <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Help Modal */}
      {helpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/45"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setHelpOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg shadow-xl overflow-hidden">
            <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Skill Card Guide
              </h2>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                aria-label="Close help"
                className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                <Icon name="close" className="text-headline-sm" />
              </button>
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-md font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <p>
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  1. Inspect & Edit Cards:
                </strong>{' '}
                Click any Skill Card to view linked repositories, certifications, and peer
                endorsements or update your proficiency score.
              </p>
              <p>
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  2. Verify Credentials:
                </strong>{' '}
                Add or verify certifications in the Certifications tab to elevate connected Skill
                Cards to Verified status.
              </p>
              <p>
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  3. Share Your Passport:
                </strong>{' '}
                Use Share Profile or Public Profile to copy your public URL, display your QR code,
                or export a print-ready PDF.
              </p>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setHelpOpen(false)}
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg"
                >
                  Got it
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
