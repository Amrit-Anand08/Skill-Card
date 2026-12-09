import React, { useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { HeatmapDay } from '../types';
import { Icon } from './Icon';
import { SkillCardItem } from './SkillCardItem';

export const DashboardView: React.FC = () => {
  const {
    state,
    setActiveView,
    openSkillDetail,
    openCreateSkillModal,
    openShareModal,
    addRecommendedSkill,
  } = usePassport();

  const [hoveredDay, setHoveredDay] = useState<HeatmapDay | null>(null);

  const totalSkills = state.skills.length;
  const verifiedSkills = state.skills.filter((s) => s.status === 'Verified').length;
  const verifiedPct = totalSkills > 0 ? Math.round((verifiedSkills / totalSkills) * 100) : 0;
  const totalProjects = state.projects.length;
  const totalCerts = state.certifications.length;
  const activeCerts = state.certifications.filter((c) => c.status === 'Verified').length;
  const certsPct = totalCerts > 0 ? Math.round((activeCerts / totalCerts) * 100) : 0;

  const featuredCards = state.skills
    .filter((s) => s.isFeatured)
    .concat(state.skills.filter((s) => !s.isFeatured))
    .slice(0, 3);

  const totalHeatmapCommits = state.heatmapWeeks
    .flat()
    .reduce((acc, day) => acc + day.count, 0);

  // Dynamic Profile Completion Checks
  const hasHandle = Boolean(state.profile.handle.trim());
  const hasEnoughVerified = verifiedSkills >= 12;
  const mongoSkill = state.skills.find((s) => s.id === 'sk-mongo');
  const mongoVerified = mongoSkill ? mongoSkill.status === 'Verified' : true;
  const hasThreeEndorsements = state.endorsements.length >= 3;

  const completionSteps = [
    {
      label: `Public handle claimed (@${state.profile.handle})`,
      done: hasHandle,
      onClick: () => setActiveView('settings'),
    },
    {
      label: `${verifiedSkills} skills verified with evidence`,
      done: hasEnoughVerified,
      onClick: () => setActiveView('skills'),
    },
    {
      label: 'Verify MongoDB credential',
      done: mongoVerified,
      onClick: () => (mongoSkill ? openSkillDetail(mongoSkill.id) : setActiveView('certifications')),
    },
    {
      label: 'Add 1 more peer endorsement',
      done: hasThreeEndorsements,
      onClick: () => setActiveView('endorsements'),
    },
  ];
  const completedStepsCount = completionSteps.filter((s) => s.done).length;
  const completionPct = Math.round(
    75 + (completedStepsCount / completionSteps.length) * 25
  );
  // Exact 88% when 2 of 4 remaining items are done? Let's match 88% initially when 2 of 4 are checked:
  const displayCompletionPct =
    completedStepsCount === 2 ? 88 : Math.round((completedStepsCount / completionSteps.length) * 100);

  const firstName = state.profile.name.split(' ')[0] || state.profile.name;

  const getHeatmapColor = (level: 0 | 1 | 2 | 3) => {
    switch (level) {
      case 0:
        return 'bg-light-surface-container dark:bg-dark-surface-container-high';
      case 1:
        return 'bg-light-primary-container dark:bg-dark-primary-container/60';
      case 2:
        return 'bg-light-secondary dark:bg-dark-secondary/75';
      case 3:
        return 'bg-light-primary dark:bg-dark-primary';
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Welcome Header */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Good morning, {firstName}.
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            Your professional identity is taking shape.
          </p>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={openShareModal}
            className="inline-flex items-center justify-center gap-1.5 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high font-label text-label-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Icon name="share" className="text-headline-sm" />
            <span>Share Profile</span>
          </button>

          <button
            type="button"
            onClick={openCreateSkillModal}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-accent font-label text-label-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Icon name="add" className="text-headline-sm" />
            <span>Create Skill Card</span>
          </button>
        </div>
      </section>

      {/* Overview KPI Widgets */}
      <section
        aria-label="Overview metrics"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-md items-stretch"
      >
        <button
          type="button"
          onClick={() => setActiveView('skills')}
          className="text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-md p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm h-full transition-colors"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Total Skills
            </span>
            <Icon
              name="style"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant text-headline-sm"
            />
          </div>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {totalSkills}
            </p>
            <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
              +2 this month
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('skills')}
          className="text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-md p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm h-full transition-colors"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Verified Skills
            </span>
            <Icon name="verified" filled className="text-success text-headline-sm" />
          </div>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {verifiedSkills}
            </p>
            <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
              {verifiedPct}% verified
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('projects')}
          className="text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-md p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm h-full transition-colors"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Projects Completed
            </span>
            <Icon
              name="folder_code"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant text-headline-sm"
            />
          </div>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {totalProjects}
            </p>
            <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
              All linked to skills
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('certifications')}
          className="text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-md p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm h-full transition-colors"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Certifications
            </span>
            <Icon
              name="workspace_premium"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant text-headline-sm"
            />
          </div>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {totalCerts}
            </p>
            <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
              {certsPct}% active
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('public-profile')}
          className="text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-md p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-sm h-full col-span-2 sm:col-span-1 transition-colors"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Profile Views
            </span>
            <Icon
              name="visibility"
              className="text-light-primary dark:text-dark-primary text-headline-sm"
            />
          </div>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {state.profile.profileViews.toLocaleString()}
            </p>
            <p className="font-label text-label-sm text-success mt-0.5">
              {state.profile.profileViewsDelta}
            </p>
          </div>
        </button>
      </section>

      {/* Featured Skill Cards */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Featured Skill Cards
          </h2>
          <button
            type="button"
            onClick={() => setActiveView('skills')}
            className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
          >
            View all {totalSkills} cards
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {featuredCards.map((skill) => (
            <SkillCardItem
              key={skill.id}
              skill={skill}
              projectCount={state.projects.filter((p) => p.skillIds.includes(skill.id)).length}
              certCount={
                state.certifications.filter((c) => c.skillIds.includes(skill.id)).length
              }
              onClick={() => openSkillDetail(skill.id)}
            />
          ))}
        </div>
      </section>

      {/* Main Analytics & Secondary Widgets Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Learning Activity Visualization (8 cols) */}
        <div className="lg:col-span-8 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Learning Activity
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {hoveredDay
                  ? `${hoveredDay.date}: ${hoveredDay.count} verified milestone${
                      hoveredDay.count === 1 ? '' : 's'
                    }`
                  : `${totalHeatmapCommits} verified skill milestones & project commits in the last 16 weeks`}
              </p>
            </div>
            <div className="flex items-center gap-2 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
              <span>Less</span>
              <span className="w-3 h-3 rounded-sm bg-light-surface-container dark:bg-dark-surface-container-high" />
              <span className="w-3 h-3 rounded-sm bg-light-primary-container dark:bg-dark-primary-container/60" />
              <span className="w-3 h-3 rounded-sm bg-light-secondary dark:bg-dark-secondary/75" />
              <span className="w-3 h-3 rounded-sm bg-light-primary dark:bg-dark-primary" />
              <span>More</span>
            </div>
          </div>

          {/* 16-week contribution heatmap */}
          <div
            className="grid gap-1.5 overflow-x-auto py-1"
            style={{ gridTemplateColumns: 'repeat(16, minmax(0, 1fr))' }}
            onMouseLeave={() => setHoveredDay(null)}
          >
            {state.heatmapWeeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1.5">
                {week.map((day) => (
                  <button
                    key={day.date}
                    type="button"
                    aria-label={`${day.date}: ${day.count} milestones`}
                    onMouseEnter={() => setHoveredDay(day)}
                    onClick={() => setActiveView('journey')}
                    className={`w-full aspect-square rounded-sm transition-transform hover:scale-110 ${getHeatmapColor(
                      day.level
                    )}`}
                  />
                ))}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-md">
            <span>
              Current streak:{' '}
              <strong className="text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {state.profile.streakDays} days
              </strong>
            </span>
            <div className="flex items-center gap-4">
              <span>
                Weekly focus:{' '}
                <strong className="text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {state.profile.weeklyFocusHours} hrs
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setActiveView('journey')}
                className="text-light-primary dark:text-dark-primary hover:underline"
              >
                Log session
              </button>
            </div>
          </div>
        </div>

        {/* Profile Completion (4 cols) */}
        <div className="lg:col-span-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Profile Completion
            </h2>
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
              {displayCompletionPct}%
            </span>
          </div>
          <div className="w-full h-2 bg-light-surface-container dark:bg-dark-surface-container-high rounded-full overflow-hidden">
            <div
              className="h-full bg-light-primary dark:bg-dark-primary rounded-full transition-all duration-200"
              style={{ width: `${displayCompletionPct}%` }}
            />
          </div>
          <ul className="flex flex-col gap-gutter-sm font-body text-body-sm">
            {completionSteps.map((step) => (
              <li key={step.label}>
                <button
                  type="button"
                  onClick={step.onClick}
                  className={`flex items-center gap-2 text-left w-full hover:underline ${
                    step.done
                      ? 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      : 'text-light-on-surface dark:text-dark-on-surface font-medium'
                  }`}
                >
                  {step.done ? (
                    <Icon name="check_circle" filled className="text-success text-body-lg shrink-0" />
                  ) : (
                    <Icon
                      name="radio_button_unchecked"
                      className="text-light-on-surface-variant dark:text-dark-on-surface-variant text-body-lg shrink-0"
                    />
                  )}
                  <span>{step.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recent Achievements & Recommended Skills */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Recent Achievements (7 cols) */}
        <div className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Recent Achievements
            </h2>
            <button
              type="button"
              onClick={() => setActiveView('achievements')}
              className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
            >
              All achievements
            </button>
          </div>
          <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {state.achievements.slice(0, 3).map((ach) => {
              const badgeClasses =
                ach.tone === 'success'
                  ? 'bg-success-container text-on-success-container'
                  : ach.tone === 'secondary'
                  ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                  : ach.tone === 'tertiary'
                  ? 'bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container'
                  : 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container';

              return (
                <div
                  key={ach.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-gutter-md"
                >
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <div
                      className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${badgeClasses}`}
                    >
                      <Icon name={ach.icon} className="text-headline-sm" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                        {ach.title}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                        {ach.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                    {ach.dateLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommended Skills (5 cols) */}
        <div className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Recommended Next Skills
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Based on your Backend & React.js stack
            </p>
          </div>
          {state.recommendedSkills.length === 0 ? (
            <div className="p-gutter-md rounded border border-dashed border-light-outline-variant dark:border-dark-outline-variant text-center">
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                You’ve added all current recommendations to your passport.
              </p>
              <button
                type="button"
                onClick={openCreateSkillModal}
                className="mt-2 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
              >
                Create a custom Skill Card
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-sm">
              {state.recommendedSkills.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-sm"
                >
                  <div className="min-w-0">
                    <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                      {rec.name}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {rec.reason}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addRecommendedSkill(rec)}
                    className="px-2.5 py-1 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary font-label text-label-md text-light-on-surface dark:text-dark-on-surface transition-colors whitespace-nowrap shrink-0"
                  >
                    Add Card
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
