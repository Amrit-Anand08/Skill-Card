import React, { useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { Achievement } from '../types';
import { Icon } from './Icon';

export const AchievementsView: React.FC = () => {
  const { state, addAchievement, openSkillDetail } = usePassport();
  const [filter, setFilter] = useState<'All' | Achievement['category']>('All');
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<Achievement['category']>('Milestone');

  const categories: ('All' | Achievement['category'])[] = [
    'All',
    'Verification',
    'Project',
    'Endorsement',
    'Milestone',
  ];

  const filtered = state.achievements.filter((a) =>
    filter === 'All' ? true : a.category === filter
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addAchievement({
      title: title.trim(),
      subtitle: subtitle.trim() || 'Recorded in digital skill passport',
      dateLabel: 'Today',
      category,
      icon:
        category === 'Verification'
          ? 'verified'
          : category === 'Project'
          ? 'rocket_launch'
          : category === 'Endorsement'
          ? 'recommend'
          : 'military_tech',
      tone:
        category === 'Verification'
          ? 'success'
          : category === 'Endorsement'
          ? 'secondary'
          : 'primary',
    });
    setTitle('');
    setSubtitle('');
    setShowModal(false);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Achievements
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            Verified milestones, shipped launches, and credential confirmations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-accent transition-colors font-label text-label-lg whitespace-nowrap shrink-0 w-fit"
        >
          <Icon name="add" className="text-headline-sm" />
          <span>Log Achievement</span>
        </button>
      </section>

      <div className="flex flex-wrap items-center gap-gutter-sm pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-full font-label text-label-md transition-colors ${
              filter === cat
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg divide-y divide-light-outline-variant dark:divide-dark-outline-variant shadow-sm">
        {filtered.map((ach) => {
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
              className="p-gutter-lg flex items-center justify-between gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <div
                  className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${badgeClasses}`}
                >
                  <Icon name={ach.icon} className="text-headline-sm" />
                </div>
                <div className="min-w-0">
                  <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {ach.title}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {ach.subtitle} · {ach.category}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {ach.skillId && (
                  <button
                    type="button"
                    onClick={() => openSkillDetail(ach.skillId!)}
                    className="hidden sm:inline-flex font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                  >
                    Inspect Skill
                  </button>
                )}
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {ach.dateLabel}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/45"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg shadow-xl overflow-hidden">
            <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Log Achievement
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                <Icon name="close" className="text-headline-sm" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Title *
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Published Open Source Benchmark Suite"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Context / Linked Skill
                </span>
                <input
                  type="text"
                  placeholder="e.g. Linked to Java Programming"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Category
                </span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Achievement['category'])}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                >
                  <option value="Milestone">Milestone</option>
                  <option value="Project">Project</option>
                  <option value="Verification">Verification</option>
                  <option value="Endorsement">Endorsement</option>
                </select>
              </label>

              <div className="flex justify-end gap-gutter-sm pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-accent font-label text-label-lg"
                >
                  Save Achievement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
