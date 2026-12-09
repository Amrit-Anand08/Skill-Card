import React, { useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { Icon } from './Icon';

export const ProjectsView: React.FC = () => {
  const { state, searchQuery, openSkillDetail, addProject, deleteProject } = usePassport();
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState('');
  const [role, setRole] = useState('Lead Engineer');
  const [description, setDescription] = useState('');
  const [metrics, setMetrics] = useState('');
  const [repoUrl, setRepoUrl] = useState('https://github.com/amrit-sharma/');
  const [liveUrl, setLiveUrl] = useState('');
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>(['sk-java', 'sk-react']);

  const q = searchQuery.trim().toLowerCase();
  const filteredProjects = state.projects.filter((p) => {
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.metrics.toLowerCase().includes(q)
    );
  });

  const toggleSkillSelection = (id: string) => {
    setSelectedSkillIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addProject({
      title: title.trim(),
      role: role.trim() || 'Builder',
      description:
        description.trim() ||
        'Production engineering build shipped with automated tests and benchmarks.',
      metrics: metrics.trim() || 'Production deployment verified',
      repoUrl: repoUrl.trim() || 'https://github.com/amrit-sharma',
      liveUrl: liveUrl.trim() || undefined,
      status: 'Shipped',
      completedAt: 'Dec 2026',
      skillIds: selectedSkillIds.length > 0 ? selectedSkillIds : ['sk-react'],
    });
    setTitle('');
    setDescription('');
    setMetrics('');
    setLiveUrl('');
    setShowModal(false);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Projects
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            {filteredProjects.length} shipped project{filteredProjects.length === 1 ? '' : 's'}{' '}
            providing verifiable evidence for your Skill Cards.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-accent transition-colors font-label text-label-lg whitespace-nowrap shrink-0 w-fit"
        >
          <Icon name="add" className="text-headline-sm" />
          <span>Add Project</span>
        </button>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {filteredProjects.map((prj) => (
          <article
            key={prj.id}
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {prj.title}
                  </h2>
                  <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {prj.role} · {prj.completedAt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
                  <Icon name="check_circle" filled className="text-body-sm" />
                  <span>{prj.status}</span>
                </span>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {prj.description}
              </p>

              <p className="font-mono text-mono-sm text-success">{prj.metrics}</p>
            </div>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex flex-wrap gap-1.5">
                {prj.skillIds.map((sid) => {
                  const sk = state.skills.find((s) => s.id === sid);
                  if (!sk) return null;
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => openSkillDetail(sid)}
                      className="px-2 py-0.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface dark:text-dark-on-surface transition-colors"
                    >
                      {sk.name}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-4">
                  <a
                    href={prj.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                  >
                    <Icon name="code" className="text-body-lg" />
                    <span>GitHub</span>
                  </a>
                  {prj.liveUrl && (
                    <a
                      href={prj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                    >
                      <Icon name="arrow_outward" className="text-body-lg" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => deleteProject(prj.id)}
                  aria-label={`Remove ${prj.title}`}
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error transition-colors"
                >
                  <Icon name="delete" className="text-body-lg" />
                </button>
              </div>
            </div>
          </article>
        ))}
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
          <div className="w-full max-w-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg shadow-xl overflow-hidden">
            <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Link Shipped Project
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Project Title *
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Realtime Stream Router"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Your Role
                  </span>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Description
                </span>
                <textarea
                  rows={2}
                  placeholder="What did you build and what architecture choices mattered?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Measurable Outcome
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. 99.95% uptime · 40ms P95"
                    value={metrics}
                    onChange={(e) => setMetrics(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Repository URL
                  </span>
                  <input
                    type="url"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Link to Skill Cards
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container">
                  {state.skills.slice(0, 10).map((sk) => {
                    const selected = selectedSkillIds.includes(sk.id);
                    return (
                      <button
                        key={sk.id}
                        type="button"
                        onClick={() => toggleSkillSelection(sk.id)}
                        className={`px-2.5 py-1 rounded text-label-sm font-label transition-colors ${
                          selected
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {sk.name}
                      </button>
                    );
                  })}
                </div>
              </div>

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
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
