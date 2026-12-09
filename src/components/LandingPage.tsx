import React, { useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { ELENA_AVATAR_URL, MARCUS_AVATAR_URL } from '../data/seedData';
import { Avatar } from './Avatar';
import { Icon } from './Icon';

type InfoModalTopic = 'verification' | 'privacy' | 'terms' | 'signin' | null;

export const LandingPage: React.FC = () => {
  const {
    state,
    navigateToWorkspace,
    openCreateSkillModal,
    openSkillDetail,
    toggleTheme,
    updateProfile,
    showToast,
  } = usePassport();

  const [infoTopic, setInfoTopic] = useState<InfoModalTopic>(null);
  const [signInName, setSignInName] = useState(state.profile.name);
  const [signInHandle, setSignInHandle] = useState(state.profile.handle);

  const featuredJava = state.skills.find((s) => s.id === 'sk-java') ?? state.skills[0];
  const featuredReact = state.skills.find((s) => s.id === 'sk-react') ?? state.skills[1];
  const featuredDsa = state.skills.find((s) => s.id === 'sk-dsa') ?? state.skills[2];
  const featuredUiUx = state.skills.find((s) => s.id === 'sk-uiux') ?? state.skills[3];

  const countProjects = (skillId?: string) =>
    skillId ? state.projects.filter((p) => p.skillIds.includes(skillId)).length : 0;
  const countCerts = (skillId?: string) =>
    skillId ? state.certifications.filter((c) => c.skillIds.includes(skillId)).length : 0;

  const handleGetStarted = () => {
    navigateToWorkspace('overview');
  };

  const handleCreateFirstCard = () => {
    navigateToWorkspace('skills');
    window.setTimeout(() => openCreateSkillModal(), 80);
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedHandle = signInHandle.trim().replace(/^@/, '').toLowerCase() || 'amrit';
    if (
      signInName.trim() !== state.profile.name ||
      cleanedHandle !== state.profile.handle
    ) {
      updateProfile({
        name: signInName.trim() || 'Amrit Sharma',
        handle: cleanedHandle,
      });
    }
    setInfoTopic(null);
    showToast(`Signed in as @${cleanedHandle}`);
    navigateToWorkspace('overview');
  };

  return (
    <div className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased min-h-screen flex flex-col">
      {/* Top Marketing Navigation */}
      <header className="sticky top-0 z-30 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-lg">
          <a
            href="#top"
            className="flex items-center gap-gutter-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center">
              <Icon name="badge" className="text-headline-sm" />
            </span>
            <span className="font-headline text-headline-sm tracking-tight">Skill Card</span>
          </a>

          <nav
            className="hidden md:flex items-center gap-gutter-xl"
            aria-label="Main navigation"
          >
            <a
              href="#features"
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              Product
            </a>
            <a
              href="#showcase"
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              Explore Skills
            </a>
            <a
              href="#how-it-works"
              className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-9 h-9 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
            >
              <Icon
                name={state.theme === 'dark' ? 'light_mode' : 'dark_mode'}
                className="text-headline-sm"
              />
            </button>
            <button
              type="button"
              onClick={() => setInfoTopic('signin')}
              className="hidden sm:inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container font-label text-label-lg transition-colors whitespace-nowrap shrink-0"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={handleGetStarted}
              className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors font-label text-label-lg whitespace-nowrap shrink-0"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface">
          <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-xs px-2.5 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant w-fit">
                <Icon
                  name="verified"
                  filled
                  className="text-light-primary dark:text-dark-primary text-body-sm"
                />
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  A digital passport for your skills
                </span>
              </div>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                Your Skills Deserve an Identity.
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                Turn scattered repositories, certificates, and project milestones into verifiable
                digital Skill Cards. Built for engineers, designers, and builders who want their
                capabilities to speak with precision.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={handleCreateFirstCard}
                  className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors font-label text-label-lg whitespace-nowrap shrink-0"
                >
                  <span>Create Your Skill Card</span>
                  <Icon name="arrow_forward" className="text-headline-sm" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateToWorkspace('public-profile')}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors font-label text-label-lg whitespace-nowrap shrink-0"
                >
                  Explore Profiles
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <div className="flex items-center gap-1.5">
                  <Icon name="check_circle" filled className="text-success text-body-lg" />
                  <span className="font-label text-label-md">Verified credentials</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Icon name="check_circle" filled className="text-success text-body-lg" />
                  <span className="font-label text-label-md">Shareable public URL</span>
                </div>
              </div>
            </div>

            {/* Hero Visual Preview: Digital Skill Passport Card */}
            <div className="lg:col-span-6">
              <div className="bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
                <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-lg">
                  {/* Passport Header */}
                  <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-md">
                    <button
                      type="button"
                      onClick={() => navigateToWorkspace('public-profile')}
                      className="flex items-center gap-gutter-sm text-left group min-w-0"
                    >
                      <Avatar
                        src={state.profile.avatarUrl}
                        name={state.profile.name}
                        className="w-11 h-11"
                      />
                      <div className="min-w-0">
                        <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors truncate">
                          {state.profile.name}
                        </p>
                        <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                          skillcard.app/@{state.profile.handle}
                        </p>
                      </div>
                    </button>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
                      <Icon name="verified" filled className="text-body-sm" />
                      <span>Verified Identity</span>
                    </span>
                  </div>

                  {/* Featured Skill Card Inside Preview */}
                  {featuredJava && (
                    <button
                      type="button"
                      onClick={() => {
                        navigateToWorkspace('skills');
                        openSkillDetail(featuredJava.id);
                      }}
                      className="text-left bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-md p-gutter-md flex flex-col gap-gutter-md transition-colors"
                    >
                      <div className="flex items-start justify-between gap-gutter-sm">
                        <div className="flex items-center gap-gutter-sm">
                          <div className="w-10 h-10 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                            <Icon name={featuredJava.icon} className="text-headline-md" />
                          </div>
                          <div>
                            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                              {featuredJava.name}
                            </h2>
                            <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {featuredJava.subtitle} · {featuredJava.years.toFixed(1)} yrs
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container dark:bg-dark-surface-container-high px-2 py-0.5 rounded-sm tabular-nums shrink-0">
                          ID: {featuredJava.code}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Proficiency: {featuredJava.level}
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                            {featuredJava.proficiency}%
                          </span>
                        </div>
                        <div className="w-full h-2 bg-light-surface-container dark:bg-dark-surface-container-high rounded-full overflow-hidden">
                          <div
                            className="h-full bg-light-primary dark:bg-dark-primary rounded-full"
                            style={{ width: `${featuredJava.proficiency}%` }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                        <div>
                          <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Projects
                          </p>
                          <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                            6 shipped
                          </p>
                        </div>
                        <div>
                          <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Certifications
                          </p>
                          <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                            2 verified
                          </p>
                        </div>
                        <div>
                          <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            Endorsements
                          </p>
                          <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                            14 peers
                          </p>
                        </div>
                      </div>
                    </button>
                  )}

                  {/* Secondary Mini Cards Row */}
                  <div className="grid grid-cols-2 gap-gutter-sm">
                    {featuredReact && (
                      <button
                        type="button"
                        onClick={() => {
                          navigateToWorkspace('skills');
                          openSkillDetail(featuredReact.id);
                        }}
                        className="text-left p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary bg-light-surface-container-lowest dark:bg-dark-surface-container flex items-center justify-between gap-2 min-w-0 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                            {featuredReact.name}
                          </p>
                          <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                            Frontend · 7 projects
                          </p>
                        </div>
                        <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                          {featuredReact.proficiency}%
                        </span>
                      </button>
                    )}

                    {featuredDsa && (
                      <button
                        type="button"
                        onClick={() => {
                          navigateToWorkspace('skills');
                          openSkillDetail(featuredDsa.id);
                        }}
                        className="text-left p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary bg-light-surface-container-lowest dark:bg-dark-surface-container flex items-center justify-between gap-2 min-w-0 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                            Algorithms
                          </p>
                          <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                            Core CS · 4 projects
                          </p>
                        </div>
                        <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                          {featuredDsa.proficiency}%
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="py-16 md:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
        >
          <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl">
            <div className="max-w-2xl mb-12">
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface mb-3 text-balance">
                From scattered proof to one structured identity
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Every skill in your passport connects directly to real code, verified credentials,
                and peer endorsements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-9 h-9 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <Icon name="person_add" className="text-headline-sm" />
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  Build your identity
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Claim your handle and structure your engineering or design discipline.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-9 h-9 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <Icon name="style" className="text-headline-sm" />
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  Showcase your skills
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Create dedicated Skill Cards with proficiency, duration, and focus areas.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-9 h-9 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <Icon name="verified_user" className="text-headline-sm" />
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  Prove your achievements
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Attach GitHub repositories, live demos, and issuer-verified certificates.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="w-9 h-9 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                  <Icon name="share" className="text-headline-sm" />
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  Share your identity
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Send one clean link or QR code to hiring managers and collaborators.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="py-16 md:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface"
        >
          <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl">
            <div className="max-w-2xl mb-12">
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface mb-3 text-balance">
                Built for credibility, not resume fluff
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Every feature is designed to surface evidence of what you can actually build.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {[
                {
                  icon: 'fingerprint',
                  title: 'Digital Skill Identity',
                  desc: 'A structured professional passport that replaces static bullet-point resumes.',
                  view: 'overview' as const,
                },
                {
                  icon: 'view_agenda',
                  title: 'Interactive Skill Cards',
                  desc: 'Collectible cards for each capability with proficiency depth and timeline history.',
                  view: 'skills' as const,
                },
                {
                  icon: 'workspace_premium',
                  title: 'Verified Certifications',
                  desc: 'Store credential IDs, issue dates, and direct verification links alongside skills.',
                  view: 'certifications' as const,
                },
                {
                  icon: 'folder_code',
                  title: 'Project Showcase',
                  desc: 'Link shipped repositories and live deployments directly to the skills they prove.',
                  view: 'projects' as const,
                },
                {
                  icon: 'trending_up',
                  title: 'Skill Progress Tracking',
                  desc: 'Track learning milestones and weekly practice without childish gamification.',
                  view: 'journey' as const,
                },
                {
                  icon: 'public',
                  title: 'Public Shareable Profile',
                  desc: 'Publish at skillcard.app/@handle with one-click PDF export and QR sharing.',
                  view: 'public-profile' as const,
                },
              ].map((feat) => (
                <button
                  key={feat.title}
                  type="button"
                  onClick={() => navigateToWorkspace(feat.view)}
                  className="text-left p-gutter-lg border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col gap-gutter-sm transition-colors"
                >
                  <Icon
                    name={feat.icon}
                    className="text-light-primary dark:text-dark-primary text-headline-md"
                  />
                  <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {feat.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {feat.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Example Skill Card Showcase */}
        <section
          id="showcase"
          className="py-16 md:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
        >
          <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12">
              <div>
                <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface mb-2">
                  Collectible Skill Cards
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Distinct visual identities for every discipline, unified by one readable system.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateToWorkspace('public-profile')}
                className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <span>View sample profile</span>
                <Icon name="arrow_outward" className="text-headline-sm" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {[featuredReact, featuredDsa, featuredUiUx]
                .filter((c): c is NonNullable<typeof c> => Boolean(c))
                .map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      navigateToWorkspace('skills');
                      openSkillDetail(card.id);
                    }}
                    className="group text-left bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md h-full transition-colors"
                  >
                    <div className="flex items-start justify-between gap-gutter-sm w-full">
                      <div className="flex items-center gap-gutter-sm min-w-0">
                        <div
                          className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${
                            card.tone === 'secondary'
                              ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                              : card.tone === 'tertiary'
                              ? 'bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container'
                              : 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                          }`}
                        >
                          <Icon name={card.icon} className="text-headline-md" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors truncate">
                            {card.name}
                          </h3>
                          <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                            {card.subtitle}
                          </p>
                        </div>
                      </div>
                      {card.status === 'Verified' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
                          <Icon name="verified" filled className="text-body-sm" />
                          <span>Verified</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm shrink-0">
                          <Icon name="schedule" className="text-body-sm" />
                          <span>In Progress</span>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-gutter-sm w-full">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {card.level} · {card.years.toFixed(1)} yrs
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                          {card.proficiency}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-light-surface-container dark:bg-dark-surface-container-high rounded-full overflow-hidden">
                        <div
                          className="h-full bg-light-primary dark:bg-dark-primary rounded-full"
                          style={{ width: `${card.proficiency}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant w-full">
                      <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {countProjects(card.id)} projects · {countCerts(card.id)} certs
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {card.updatedAt}
                      </span>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface">
          <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-8">
              Trusted by builders and hiring leads
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <blockquote className="p-gutter-lg border border-light-outline-variant dark:border-dark-outline-variant rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col justify-between gap-gutter-md">
                <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
                  “Instead of scanning a two-page PDF, I can click directly into a candidate’s
                  Distributed Systems card and inspect the exact repositories and benchmarks behind
                  it.”
                </p>
                <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <Avatar src={MARCUS_AVATAR_URL} name="Marcus Vance" className="w-10 h-10" />
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      Marcus Vance
                    </p>
                    <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Engineering Manager, Northstar Cloud
                    </p>
                  </div>
                </footer>
              </blockquote>

              <blockquote className="p-gutter-lg border border-light-outline-variant dark:border-dark-outline-variant rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col justify-between gap-gutter-md">
                <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
                  “Skill Card gives my craft a clear home. Keeping my design systems work, code
                  prototypes, and peer endorsements in one passport feels genuinely professional.”
                </p>
                <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <Avatar src={ELENA_AVATAR_URL} name="Elena Rostova" className="w-10 h-10" />
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      Elena Rostova
                    </p>
                    <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Principal Product Designer, Atelier Systems
                    </p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-24 bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <div className="max-w-3xl mx-auto px-gutter-md text-center flex flex-col items-center gap-gutter-lg">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
              Build your digital skill passport today
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
              Start with your top three skills, link your shipped work, and publish your Skill Card
              profile in minutes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md">
              <button
                type="button"
                onClick={handleCreateFirstCard}
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-accent font-label text-label-lg transition-colors whitespace-nowrap shrink-0"
              >
                Create Your Skill Card
              </button>
              <button
                type="button"
                onClick={() => navigateToWorkspace('overview')}
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high font-label text-label-lg transition-colors whitespace-nowrap shrink-0"
              >
                View Demo Passport
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Professional Footer */}
      <footer className="bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant dark:border-dark-outline-variant py-12">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-7 h-7 rounded bg-light-primary text-light-on-primary flex items-center justify-center">
              <Icon name="badge" className="text-body-md" />
            </span>
            <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Skill Card
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant ml-2">
              © 2026 Skill Card Inc.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <a href="#features" className="hover:text-light-on-surface dark:hover:text-dark-on-surface">
              Product
            </a>
            <a href="#showcase" className="hover:text-light-on-surface dark:hover:text-dark-on-surface">
              Explore Skills
            </a>
            <button
              type="button"
              onClick={() => setInfoTopic('verification')}
              className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              Verification
            </button>
            <button
              type="button"
              onClick={() => setInfoTopic('privacy')}
              className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setInfoTopic('terms')}
              className="hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              Terms
            </button>
          </div>
        </div>
      </footer>

      {/* Sign In / Info Modal */}
      {infoTopic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/45 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInfoTopic(null);
          }}
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg shadow-xl overflow-hidden">
            <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {infoTopic === 'signin'
                  ? 'Sign In to Skill Card'
                  : infoTopic === 'verification'
                  ? 'Skill Verification Standard'
                  : infoTopic === 'privacy'
                  ? 'Privacy & Local Control'
                  : 'Terms of Service'}
              </h2>
              <button
                type="button"
                onClick={() => setInfoTopic(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
              >
                <Icon name="close" className="text-headline-sm" />
              </button>
            </div>

            {infoTopic === 'signin' ? (
              <form onSubmit={handleSignInSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Open your Skill Passport workspace. Customize your name or handle below, or
                  continue directly as Amrit Sharma.
                </p>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Display Name
                  </span>
                  <input
                    type="text"
                    required
                    value={signInName}
                    onChange={(e) => setSignInName(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Passport Handle
                  </span>
                  <div className="flex items-center rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
                    <span className="px-3 py-2 font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant border-r border-light-outline-variant dark:border-dark-outline-variant">
                      skillcard.app/@
                    </span>
                    <input
                      type="text"
                      required
                      value={signInHandle}
                      onChange={(e) => setSignInHandle(e.target.value)}
                      className="flex-1 px-3 py-2 bg-transparent text-body-md text-light-on-surface dark:text-dark-on-surface outline-none"
                    />
                  </div>
                </label>
                <div className="flex items-center justify-end gap-gutter-sm pt-2">
                  <button
                    type="button"
                    onClick={() => setInfoTopic(null)}
                    className="px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-accent font-label text-label-lg"
                  >
                    Enter Workspace
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-gutter-lg flex flex-col gap-gutter-md">
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                  {infoTopic === 'verification'
                    ? 'Every Skill Card becomes Verified when backed by concrete evidence: a confirmed issuer credential ID, shipped repository links, or peer endorsement.'
                    : infoTopic === 'privacy'
                    ? 'Your Skill Card passport state is stored locally in your browser. You decide whether proficiency scores, activity heatmaps, and contact details appear on your public passport view.'
                    : 'Skill Card is designed for engineers, designers, and technical builders to organize authentic capabilities, shipped projects, and verified credentials.'}
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setInfoTopic(null)}
                    className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
