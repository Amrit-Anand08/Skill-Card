import React, { useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { LearningSession } from '../types';
import { Icon } from './Icon';

export const LearningJourneyView: React.FC = () => {
  const { state, logLearningSession, openSkillDetail } = usePassport();
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState('');
  const [skillId, setSkillId] = useState(state.skills[0]?.id ?? 'sk-java');
  const [hours, setHours] = useState(2.0);
  const [type, setType] = useState<LearningSession['type']>('Project Build');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    logLearningSession({
      title: title.trim(),
      skillId,
      hours: Number(hours) || 1,
      type,
      notes: notes.trim() || 'Focused deliberate practice and implementation.',
    });
    setTitle('');
    setNotes('');
    setShowModal(false);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Learning Journey
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            Consistent practice logs powering your {state.profile.streakDays}-day streak and{' '}
            {state.profile.weeklyFocusHours} hrs weekly focus.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-accent transition-colors font-label text-label-lg whitespace-nowrap shrink-0 w-fit"
        >
          <Icon name="add" className="text-headline-sm" />
          <span>Log Learning Session</span>
        </button>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md">
          <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Active Streak
          </p>
          <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums mt-1">
            {state.profile.streakDays} days
          </p>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md">
          <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Weekly Focus Hours
          </p>
          <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums mt-1">
            {state.profile.weeklyFocusHours} hrs
          </p>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md">
          <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Logged Sessions
          </p>
          <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums mt-1">
            {state.learningSessions.length} entries
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-gutter-md">
        {state.learningSessions.map((session) => {
          const skill = state.skills.find((s) => s.id === session.skillId);
          return (
            <article
              key={session.id}
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {session.title}
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container dark:bg-dark-surface-container-high px-2 py-0.5 rounded">
                    {session.type}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {session.notes}
                </p>
                {skill && (
                  <button
                    type="button"
                    onClick={() => openSkillDetail(skill.id)}
                    className="w-fit mt-1 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                  >
                    Linked to {skill.name}
                  </button>
                )}
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
                  {session.hours.toFixed(1)} hrs
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {session.dateLabel}
                </span>
              </div>
            </article>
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
                Log Learning Session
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
                  Session Focus *
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lock-Free Ring Buffer Benchmarks"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Skill Card
                </span>
                <select
                  value={skillId}
                  onChange={(e) => setSkillId(e.target.value)}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                >
                  {state.skills.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Hours
                  </span>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="16"
                    value={hours}
                    onChange={(e) => setHours(Number(e.target.value))}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Session Type
                  </span>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as LearningSession['type'])}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  >
                    <option value="Project Build">Project Build</option>
                    <option value="Practice">Practice</option>
                    <option value="Coursework">Coursework</option>
                    <option value="Code Review">Code Review</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Notes
                </span>
                <textarea
                  rows={2}
                  placeholder="Key takeaways or benchmarks..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                />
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
                  Log Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
