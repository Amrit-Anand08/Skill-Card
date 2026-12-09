import React from 'react';
import { usePassport } from '../context/PassportContext';
import { Avatar } from './Avatar';
import { Icon } from './Icon';
import { SkillCardItem } from './SkillCardItem';

export const PublicProfileView: React.FC = () => {
  const { state, openShareModal, openSkillDetail, showToast } = usePassport();
  const { profile } = state;

  const verifiedCount = state.skills.filter((s) => s.status === 'Verified').length;
  const publicSkills = state.skills.filter((s) => s.isCore || s.isFeatured);

  const handleCopyUrl = () => {
    const url = `https://skillcard.app/@${profile.handle}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    showToast('Copied public passport link');
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Visitor Preview Banner */}
      <div className="no-print px-gutter-md py-2.5 rounded-md bg-light-primary-container/50 dark:bg-dark-primary-container/30 border border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
          <Icon name="public" className="text-light-primary dark:text-dark-primary text-headline-sm" />
          <span>
            Public Passport Preview ·{' '}
            <strong className="font-mono">skillcard.app/@{profile.handle}</strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyUrl}
            className="px-3 py-1 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary"
          >
            Copy URL
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-1 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary"
          >
            Export PDF
          </button>
          <button
            type="button"
            onClick={openShareModal}
            className="px-3 py-1 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-accent"
          >
            QR Code
          </button>
        </div>
      </div>

      {/* Passport Hero Header */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <Avatar src={profile.avatarUrl} name={profile.name} className="w-16 h-16" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                  {profile.name}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                  <Icon name="verified" filled className="text-body-sm" />
                  <span>Verified Identity</span>
                </span>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                {profile.headline}
              </p>
              <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                skillcard.app/@{profile.handle} · {profile.location}
                {profile.showContactEmail ? ` · ${profile.email}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 pt-2 md:pt-0 border-t md:border-t-0 border-light-outline-variant dark:border-dark-outline-variant">
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Verified Cards
              </p>
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {verifiedCount} / {state.skills.length}
              </p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Projects
              </p>
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {state.projects.length}
              </p>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Certs
              </p>
              <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {state.certifications.length}
              </p>
            </div>
          </div>
        </div>

        <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface max-w-3xl leading-relaxed border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-md">
          {profile.bio}
        </p>
      </section>

      {/* Core Skill Cards */}
      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Core Skill Cards ({publicSkills.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {publicSkills.map((skill) => (
            <SkillCardItem
              key={skill.id}
              skill={
                profile.showProficiencyScores
                  ? skill
                  : { ...skill, proficiency: 100 }
              }
              projectCount={state.projects.filter((p) => p.skillIds.includes(skill.id)).length}
              certCount={state.certifications.filter((c) => c.skillIds.includes(skill.id)).length}
              onClick={() => openSkillDetail(skill.id)}
            />
          ))}
        </div>
      </section>

      {/* Shipped Evidence & Certifications */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Selected Shipped Work
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            {state.projects.slice(0, 4).map((prj) => (
              <div
                key={prj.id}
                className="p-gutter-md rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {prj.title}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {prj.completedAt}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {prj.description}
                </p>
                <span className="font-mono text-mono-sm text-success pt-1">{prj.metrics}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Verified Credentials
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            {state.certifications.map((cert) => (
              <div
                key={cert.id}
                className="p-gutter-md rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                    {cert.title}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    {cert.issuer} · <span className="font-mono">{cert.credentialId}</span>
                  </p>
                </div>
                <Icon name="verified" filled className="text-success text-headline-sm shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
