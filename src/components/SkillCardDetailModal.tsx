import React, { useEffect, useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { SkillCategory, SkillLevel } from '../types';
import { Avatar } from './Avatar';
import { Icon } from './Icon';
import { getToneIconClasses } from './SkillCardItem';

const CATEGORIES: SkillCategory[] = [
  'Backend',
  'Frontend',
  'Computer Science',
  'Database',
  'Design',
];

const LEVELS: SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

export const SkillCardDetailModal: React.FC = () => {
  const {
    state,
    selectedSkillId,
    closeSkillDetail,
    updateSkillCard,
    deleteSkillCard,
    navigateToWorkspace,
    showToast,
  } = usePassport();

  const skill = state.skills.find((s) => s.id === selectedSkillId);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Backend');
  const [level, setLevel] = useState<SkillLevel>('Advanced');
  const [years, setYears] = useState(1);
  const [proficiency, setProficiency] = useState(80);
  const [summary, setSummary] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (skill) {
      setName(skill.name);
      setSubtitle(skill.subtitle);
      setCategory(skill.category);
      setLevel(skill.level);
      setYears(skill.years);
      setProficiency(skill.proficiency);
      setSummary(skill.summary);
      setIsEditing(false);
      setConfirmDelete(false);
    }
  }, [skill]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedSkillId) {
        closeSkillDetail();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSkillId, closeSkillDetail]);

  if (!skill) return null;

  const linkedProjects = state.projects.filter((p) => p.skillIds.includes(skill.id));
  const linkedCerts = state.certifications.filter((c) => c.skillIds.includes(skill.id));
  const linkedEndorsements = state.endorsements.filter((e) => e.skillIds.includes(skill.id));
  const linkedSessions = state.learningSessions.filter((ls) => ls.skillId === skill.id);

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateSkillCard(skill.id, {
      name: name.trim(),
      subtitle: subtitle.trim() || category,
      category,
      level,
      years: Number(years) || 1,
      proficiency: Math.min(100, Math.max(1, Number(proficiency))),
      summary: summary.trim(),
    });
    setIsEditing(false);
  };

  const handleToggleVerify = () => {
    const nextStatus = skill.status === 'Verified' ? 'In Progress' : 'Verified';
    updateSkillCard(skill.id, { status: nextStatus });
  };

  const handleCopyCardLink = () => {
    const url = `https://skillcard.app/@${state.profile.handle}/cards/${skill.code.toLowerCase()}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    showToast(`Copied card link: ${skill.code}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSkillDetail();
      }}
    >
      <div className="w-full max-w-2xl h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-l border-light-outline-variant dark:border-dark-outline-variant shadow-xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md shrink-0">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <div
              className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${getToneIconClasses(
                skill.tone
              )}`}
            >
              <Icon name={skill.icon} className="text-headline-md" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2
                  id="skill-detail-title"
                  className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface truncate"
                >
                  {skill.name}
                </h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container dark:bg-dark-surface-container-high px-2 py-0.5 rounded-sm tabular-nums shrink-0">
                  {skill.code}
                </span>
              </div>
              <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {skill.subtitle} · {skill.category}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyCardLink}
              title="Copy card permalink"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
            >
              <Icon name="link" className="text-headline-sm" />
            </button>
            <button
              type="button"
              onClick={() => setIsEditing((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container font-label text-label-md transition-colors"
            >
              <Icon name={isEditing ? 'close' : 'edit'} className="text-body-lg" />
              <span>{isEditing ? 'Cancel' : 'Edit'}</span>
            </button>
            <button
              type="button"
              onClick={closeSkillDetail}
              aria-label="Close skill inspector"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
            >
              <Icon name="close" className="text-headline-sm" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-lg">
          {isEditing ? (
            <form onSubmit={handleSaveEdit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Skill Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Focus Area / Discipline
                  </span>
                  <input
                    type="text"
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
                    Proficiency Level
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
                    Years Experience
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
                    Proficiency Score
                  </span>
                  <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
                    {proficiency}%
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={proficiency}
                  onChange={(e) => setProficiency(Number(e.target.value))}
                  className="accent-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Capability Summary
                </span>
                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary outline-none"
                />
              </label>

              <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-accent font-label text-label-lg transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <>
              {/* Status & Proficiency Card */}
              <div className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm">
                    {skill.status === 'Verified' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                        <Icon name="verified" filled className="text-body-sm" />
                        <span>Verified Skill</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                        <Icon name="schedule" className="text-body-sm" />
                        <span>In Progress</span>
                      </span>
                    )}
                    <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {skill.level} · {skill.years.toFixed(1)} yrs experience
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleVerify}
                    className="px-3 py-1 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary font-label text-label-md text-light-on-surface dark:text-dark-on-surface transition-colors"
                  >
                    {skill.status === 'Verified' ? 'Mark In Progress' : 'Verify Skill Card'}
                  </button>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Proficiency Depth
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {skill.proficiency}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-light-surface-container dark:bg-dark-surface-container-highest rounded-full overflow-hidden">
                    <div
                      className="h-full bg-light-primary dark:bg-dark-primary rounded-full"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>

                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface leading-relaxed">
                  {skill.summary}
                </p>

                {skill.highlights.length > 0 && (
                  <ul className="flex flex-col gap-1.5 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
                    {skill.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      >
                        <Icon
                          name="check_circle"
                          filled
                          className="text-success text-body-md mt-0.5 shrink-0"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Linked Projects */}
              <section className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    Linked Projects ({linkedProjects.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      closeSkillDetail();
                      navigateToWorkspace('projects');
                    }}
                    className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                  >
                    Manage in Projects
                  </button>
                </div>
                {linkedProjects.length === 0 ? (
                  <p className="p-gutter-md rounded border border-dashed border-light-outline-variant dark:border-dark-outline-variant font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No shipped projects linked to this Skill Card yet.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {linkedProjects.map((prj) => (
                      <div
                        key={prj.id}
                        className="p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                            {prj.title}
                          </span>
                          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                            {prj.completedAt}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {prj.description}
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <span className="font-mono text-mono-sm text-success">{prj.metrics}</span>
                          <a
                            href={prj.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                          >
                            <span>Repository</span>
                            <Icon name="arrow_outward" className="text-body-sm" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Linked Certifications */}
              <section className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    Verified Certifications ({linkedCerts.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      closeSkillDetail();
                      navigateToWorkspace('certifications');
                    }}
                    className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                  >
                    View all certs
                  </button>
                </div>
                {linkedCerts.length === 0 ? (
                  <p className="p-gutter-md rounded border border-dashed border-light-outline-variant dark:border-dark-outline-variant font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No certifications attached yet. Link or verify a credential to strengthen this card.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {linkedCerts.map((cert) => (
                      <div
                        key={cert.id}
                        className="p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex items-center justify-between gap-gutter-md"
                      >
                        <div className="min-w-0">
                          <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                            {cert.title}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {cert.issuer} · <span className="font-mono">{cert.credentialId}</span>
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
                          <Icon name="verified" filled className="text-body-sm" />
                          <span>{cert.status}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Endorsements & Timeline */}
              {linkedEndorsements.length > 0 && (
                <section className="flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    Peer Endorsements ({linkedEndorsements.length})
                  </h3>
                  <div className="flex flex-col gap-2">
                    {linkedEndorsements.map((end) => (
                      <blockquote
                        key={end.id}
                        className="p-gutter-md rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container flex flex-col gap-2"
                      >
                        <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                          “{end.quote}”
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <Avatar src={end.authorAvatar} name={end.authorName} className="w-7 h-7" />
                          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                            {end.authorName}
                          </span>
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            · {end.authorRole}, {end.authorCompany}
                          </span>
                        </div>
                      </blockquote>
                    ))}
                  </div>
                </section>
              )}

              {linkedSessions.length > 0 && (
                <section className="flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    Recent Learning Timeline
                  </h3>
                  <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border border-light-outline-variant dark:border-dark-outline-variant rounded px-gutter-md">
                    {linkedSessions.map((ls) => (
                      <div key={ls.id} className="py-2.5 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                            {ls.title}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {ls.type} · {ls.hours}h
                          </p>
                        </div>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                          {ls.dateLabel}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-gutter-lg py-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between shrink-0 bg-light-surface-container-low dark:bg-dark-surface-container">
          {confirmDelete ? (
            <div className="flex items-center gap-2">
              <span className="font-label text-label-md text-light-error dark:text-dark-error">
                Delete this Skill Card?
              </span>
              <button
                type="button"
                onClick={() => deleteSkillCard(skill.id)}
                className="px-3 py-1 rounded bg-light-error text-light-on-error font-label text-label-md"
              >
                Confirm Delete
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-1 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-error dark:text-dark-error hover:underline"
            >
              <Icon name="delete" className="text-body-lg" />
              <span>Delete Card</span>
            </button>
          )}
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Updated {skill.updatedAt}
          </span>
        </div>
      </div>
    </div>
  );
};
