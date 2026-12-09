import React from 'react';
import { SkillCard, SkillTone } from '../types';
import { Icon } from './Icon';

interface SkillCardItemProps {
  skill: SkillCard;
  projectCount: number;
  certCount: number;
  viewMode?: 'grid' | 'list';
  onClick: () => void;
}

export function getToneIconClasses(tone: SkillTone): string {
  switch (tone) {
    case 'primary':
      return 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container';
    case 'secondary':
      return 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container';
    case 'tertiary':
      return 'bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container';
    default:
      return 'bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface';
  }
}

export const SkillCardItem: React.FC<SkillCardItemProps> = ({
  skill,
  projectCount,
  certCount,
  viewMode = 'grid',
  onClick,
}) => {
  const isVerified = skill.status === 'Verified';

  if (viewMode === 'list') {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group w-full text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-lg p-gutter-md lg:px-gutter-lg shadow-sm transition-colors duration-150 flex flex-col md:flex-row md:items-center justify-between gap-gutter-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
      >
        <div className="flex items-center gap-gutter-sm min-w-0 md:w-64 shrink-0">
          <div
            className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${getToneIconClasses(
              skill.tone
            )}`}
          >
            <Icon name={skill.icon} className="text-headline-md" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors truncate">
                {skill.name}
              </h2>
            </div>
            <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {skill.subtitle} · {skill.code}
            </p>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 items-center gap-gutter-md min-w-0">
          <div className="sm:col-span-5 flex flex-col gap-1">
            <div className="flex items-center justify-between text-label-md">
              <span className="font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {skill.level} · {skill.years.toFixed(1)} yrs
              </span>
              <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {skill.proficiency}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-light-surface-container dark:bg-dark-surface-container-high rounded-full overflow-hidden">
              <div
                className="h-full bg-light-primary dark:bg-dark-primary rounded-full"
                style={{ width: `${skill.proficiency}%` }}
              />
            </div>
          </div>

          <div className="sm:col-span-4 font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {projectCount} project{projectCount === 1 ? '' : 's'} · {certCount} cert
            {certCount === 1 ? '' : 's'}
          </div>

          <div className="sm:col-span-3 flex items-center justify-between sm:justify-end gap-gutter-sm">
            {isVerified ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0 whitespace-nowrap">
                <Icon name="verified" filled className="text-body-sm" />
                <span>Verified</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm shrink-0 whitespace-nowrap">
                <Icon name="schedule" className="text-body-sm" />
                <span>In Progress</span>
              </span>
            )}
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
              {skill.updatedAt}
            </span>
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-lg p-gutter-lg shadow-sm transition-colors duration-150 flex flex-col justify-between gap-gutter-md h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
    >
      <div className="flex items-start justify-between gap-gutter-sm w-full">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <div
            className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${getToneIconClasses(
              skill.tone
            )}`}
          >
            <Icon name={skill.icon} className="text-headline-md" />
          </div>
          <div className="min-w-0">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors truncate">
              {skill.name}
            </h2>
            <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {skill.subtitle}
            </p>
          </div>
        </div>
        {isVerified ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0 whitespace-nowrap">
            <Icon name="verified" filled className="text-body-sm" />
            <span>Verified</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm shrink-0 whitespace-nowrap">
            <Icon name="schedule" className="text-body-sm" />
            <span>In Progress</span>
          </span>
        )}
      </div>

      <div className="flex flex-col gap-gutter-sm w-full">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {skill.level} · {skill.years.toFixed(1)} yrs
          </span>
          <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {skill.proficiency}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-light-surface-container dark:bg-dark-surface-container-high rounded-full overflow-hidden">
          <div
            className="h-full bg-light-primary dark:bg-dark-primary rounded-full transition-all duration-200"
            style={{ width: `${skill.proficiency}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant w-full">
        <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {projectCount} project{projectCount === 1 ? '' : 's'} · {certCount} cert
          {certCount === 1 ? '' : 's'}
        </span>
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          {skill.updatedAt}
        </span>
      </div>
    </button>
  );
};
