import React, { useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { Avatar } from './Avatar';
import { Icon } from './Icon';

export const EndorsementsView: React.FC = () => {
  const { state, addEndorsement, openSkillDetail, showToast } = usePassport();
  const [showModal, setShowModal] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [authorCompany, setAuthorCompany] = useState('');
  const [quote, setQuote] = useState('');
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>(['sk-java', 'sk-node']);

  const toggleSkill = (id: string) => {
    setSelectedSkillIds((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !quote.trim()) return;
    addEndorsement({
      authorName: authorName.trim(),
      authorRole: authorRole.trim() || 'Senior Engineer',
      authorCompany: authorCompany.trim() || 'Technology Partner',
      quote: quote.trim(),
      skillIds: selectedSkillIds.length > 0 ? selectedSkillIds : ['sk-java'],
    });
    setAuthorName('');
    setAuthorRole('');
    setAuthorCompany('');
    setQuote('');
    setShowModal(false);
  };

  const handleCopyInvite = () => {
    const inviteUrl = `https://skillcard.app/@${state.profile.handle}/endorse`;
    navigator.clipboard?.writeText(inviteUrl).catch(() => {});
    showToast('Endorsement invite link copied');
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Endorsements
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            {state.endorsements.length} peer endorsement{state.endorsements.length === 1 ? '' : 's'}{' '}
            vouching for your engineering and design craft.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center justify-center gap-1.5 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high font-label text-label-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Icon name="link" className="text-headline-sm" />
            <span>Copy Invite Link</span>
          </button>

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-accent transition-colors font-label text-label-lg whitespace-nowrap shrink-0"
          >
            <Icon name="add" className="text-headline-sm" />
            <span>Add Endorsement</span>
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {state.endorsements.map((end) => (
          <blockquote
            key={end.id}
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-md">
              <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
                “{end.quote}”
              </p>
              <div className="flex flex-wrap gap-1.5">
                {end.skillIds.map((sid) => {
                  const sk = state.skills.find((s) => s.id === sid);
                  if (!sk) return null;
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => openSkillDetail(sid)}
                      className="px-2.5 py-0.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                    >
                      {sk.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <Avatar src={end.authorAvatar} name={end.authorName} className="w-10 h-10" />
                <div className="min-w-0">
                  <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                    {end.authorName}
                  </p>
                  <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    {end.authorRole}, {end.authorCompany}
                  </p>
                </div>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                {end.dateLabel}
              </span>
            </footer>
          </blockquote>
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
                Record Peer Endorsement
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
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Peer Name *
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Nair"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Role
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. Staff Engineer"
                    value={authorRole}
                    onChange={(e) => setAuthorRole(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Organization
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. Lattice Labs"
                    value={authorCompany}
                    onChange={(e) => setAuthorCompany(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Endorsement Statement *
                </span>
                <textarea
                  rows={3}
                  required
                  placeholder="Share concrete examples of collaboration, technical depth, or shipped outcomes..."
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                />
              </label>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Endorsed Skill Cards
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container">
                  {state.skills.slice(0, 10).map((sk) => {
                    const selected = selectedSkillIds.includes(sk.id);
                    return (
                      <button
                        key={sk.id}
                        type="button"
                        onClick={() => toggleSkill(sk.id)}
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
                  Save Endorsement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
