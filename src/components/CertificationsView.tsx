import React, { useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { Icon } from './Icon';

export const CertificationsView: React.FC = () => {
  const {
    state,
    searchQuery,
    openSkillDetail,
    addCertification,
    verifyCertification,
    deleteCertification,
  } = usePassport();

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [verifyUrl, setVerifyUrl] = useState('');
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>(['sk-mongo']);

  const q = searchQuery.trim().toLowerCase();
  const filteredCerts = state.certifications.filter((c) => {
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.issuer.toLowerCase().includes(q) ||
      c.credentialId.toLowerCase().includes(q)
    );
  });

  const toggleSkill = (id: string) => {
    setSelectedSkillIds((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim()) return;
    addCertification({
      title: title.trim(),
      issuer: issuer.trim(),
      credentialId:
        credentialId.trim() || `CRED-${Math.floor(10000 + Math.random() * 90000)}`,
      issuedAt: 'Dec 2026',
      status: 'Pending',
      verifyUrl: verifyUrl.trim() || 'https://skillcard.app/verify',
      skillIds: selectedSkillIds.length > 0 ? selectedSkillIds : ['sk-java'],
    });
    setTitle('');
    setIssuer('');
    setCredentialId('');
    setVerifyUrl('');
    setShowModal(false);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Certifications
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            {filteredCerts.length} issuer credentials linked to your Skill Cards.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-accent transition-colors font-label text-label-lg whitespace-nowrap shrink-0 w-fit"
        >
          <Icon name="add" className="text-headline-sm" />
          <span>Add Certification</span>
        </button>
      </section>

      <section className="flex flex-col gap-gutter-md">
        {filteredCerts.map((cert) => (
          <article
            key={cert.id}
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-md"
          >
            <div className="flex items-start gap-gutter-md min-w-0">
              <div
                className={`w-11 h-11 rounded flex items-center justify-center shrink-0 ${
                  cert.status === 'Verified'
                    ? 'bg-success-container text-on-success-container'
                    : 'bg-warning-container text-on-warning-container'
                }`}
              >
                <Icon name="workspace_premium" className="text-headline-md" />
              </div>

              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {cert.title}
                  </h2>
                  {cert.status === 'Verified' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                      <Icon name="verified" filled className="text-body-sm" />
                      <span>Verified</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                      <Icon name="schedule" className="text-body-sm" />
                      <span>Pending Verification</span>
                    </span>
                  )}
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {cert.issuer} · Issued {cert.issuedAt}
                  {cert.expiresAt ? ` · Expires ${cert.expiresAt}` : ''}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container dark:bg-dark-surface-container-high px-2 py-0.5 rounded-sm">
                    ID: {cert.credentialId}
                  </span>
                  {cert.skillIds.map((sid) => {
                    const sk = state.skills.find((s) => s.id === sid);
                    if (!sk) return null;
                    return (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => openSkillDetail(sid)}
                        className="px-2 py-0.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                      >
                        {sk.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-gutter-sm shrink-0">
              {cert.status === 'Pending' && (
                <button
                  type="button"
                  onClick={() => verifyCertification(cert.id)}
                  className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-accent font-label text-label-md whitespace-nowrap"
                >
                  Verify Now
                </button>
              )}
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
              >
                <span>Issuer Link</span>
                <Icon name="arrow_outward" className="text-body-md" />
              </a>
              <button
                type="button"
                onClick={() => deleteCertification(cert.id)}
                aria-label={`Delete ${cert.title}`}
                className="p-1.5 rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error"
              >
                <Icon name="delete" className="text-body-lg" />
              </button>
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
                Add Certification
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
            <form onSubmit={handleAdd} className="p-gutter-lg flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Certification Title *
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g. MongoDB Associate Developer"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Issuing Organization *
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. MongoDB University"
                    value={issuer}
                    onChange={(e) => setIssuer(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Credential ID
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. MDB-DEV-8821"
                    value={credentialId}
                    onChange={(e) => setCredentialId(e.target.value)}
                    className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Verification URL
                </span>
                <input
                  type="url"
                  placeholder="https://learn.mongodb.com/verify/..."
                  value={verifyUrl}
                  onChange={(e) => setVerifyUrl(e.target.value)}
                  className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
                />
              </label>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Applies to Skill Cards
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
                  Save Certification
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
