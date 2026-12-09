import React, { useEffect, useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { SkillCategory, SkillLevel, SkillTone, VerificationStatus } from '../types';
import { Icon } from './Icon';

const CATEGORIES: SkillCategory[] = [
  'Backend',
  'Frontend',
  'Computer Science',
  'Database',
  'Design',
];

const LEVELS: SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

const ICON_OPTIONS = [
  { icon: 'terminal', label: 'Systems' },
  { icon: 'code', label: 'Code' },
  { icon: 'web', label: 'Frontend' },
  { icon: 'hub', label: 'Algorithms' },
  { icon: 'dns', label: 'APIs' },
  { icon: 'database', label: 'Database' },
  { icon: 'design_services', label: 'Design' },
  { icon: 'cloud_done', label: 'Cloud' },
];

const TONES: { value: SkillTone; label: string }[] = [
  { value: 'primary', label: 'Indigo' },
  { value: 'secondary', label: 'Slate Violet' },
  { value: 'tertiary', label: 'Terracotta' },
  { value: 'neutral', label: 'Neutral' },
];

export const CreateSkillCardModal: React.FC = () => {
  const { isCreateSkillOpen, closeCreateSkillModal, createSkillCard, openSkillDetail } =
    usePassport();

  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Backend');
  const [level, setLevel] = useState<SkillLevel>('Intermediate');
  const [years, setYears] = useState(1.5);
  const [proficiency, setProficiency] = useState(78);
  const [status, setStatus] = useState<VerificationStatus>('In Progress');
  const [icon, setIcon] = useState('terminal');
  const [tone, setTone] = useState<SkillTone>('primary');
  const [summary, setSummary] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCreateSkillOpen) {
        closeCreateSkillModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCreateSkillOpen, closeCreateSkillModal]);

  if (!isCreateSkillOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const created = createSkillCard({
      name: name.trim(),
      subtitle: subtitle.trim() || `${category} Engineering`,
      category,
      level,
      years: Number(years) || 1,
      proficiency,
      status,
      icon,
      tone,
      summary:
        summary.trim() ||
        `Applied ${name.trim()} expertise across production builds, architecture reviews, and documented milestones.`,
      highlights: ['Added to digital skill passport'],
    });
    setName('');
    setSubtitle('');
    setSummary('');
    closeCreateSkillModal();
    openSkillDetail(created.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-skill-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCreateSkillModal();
      }}
    >
      <div className="w-full max-w-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg shadow-xl overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
          <h2
            id="create-skill-title"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Create New Skill Card
          </h2>
          <button
            type="button"
            onClick={closeCreateSkillModal}
            aria-label="Close modal"
            className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
          >
            <Icon name="close" className="text-headline-sm" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Skill Title *
              </span>
              <input
                type="text"
                required
                placeholder="e.g. Kubernetes, Rust, Figma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Discipline Subtitle
              </span>
              <input
                type="text"
                placeholder="e.g. Distributed Systems"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Category
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SkillCategory)}
                className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Level
              </span>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as SkillLevel)}
                className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary outline-none"
              >
                {LEVELS.map((lv) => (
                  <option key={lv} value={lv}>
                    {lv}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Years
              </span>
              <input
                type="number"
                step="0.1"
                min="0.1"
                max="30"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Proficiency Estimate
              </span>
              <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
                {proficiency}%
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={100}
              value={proficiency}
              onChange={(e) => setProficiency(Number(e.target.value))}
              className="accent-light-primary"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Card Icon
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ICON_OPTIONS.map((opt) => (
                  <button
                    key={opt.icon}
                    type="button"
                    onClick={() => setIcon(opt.icon)}
                    title={opt.label}
                    className={`w-9 h-9 rounded border flex items-center justify-center transition-colors ${
                      icon === opt.icon
                        ? 'bg-light-primary-container text-light-on-primary-container border-light-primary'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    <Icon name={opt.icon} className="text-headline-sm" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Card Accent & Status
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {TONES.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setTone(t.value)}
                    className={`px-2.5 py-1.5 rounded border font-label text-label-sm transition-colors ${
                      tone === t.value
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={status === 'Verified'}
                  onChange={(e) => setStatus(e.target.checked ? 'Verified' : 'In Progress')}
                  className="rounded border-light-outline-variant text-light-primary"
                />
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Mark as Verified (has proof attached)
                </span>
              </label>
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Evidence Summary
            </span>
            <textarea
              rows={2}
              placeholder="Describe how you apply this skill in production..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary outline-none"
            />
          </label>

          <div className="flex items-center justify-end gap-gutter-sm pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={closeCreateSkillModal}
              className="px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-accent font-label text-label-lg transition-colors"
            >
              <Icon name="add" className="text-headline-sm" />
              <span>Create Skill Card</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
