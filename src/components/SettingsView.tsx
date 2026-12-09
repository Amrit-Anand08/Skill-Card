import React, { useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { Avatar } from './Avatar';
import { Icon } from './Icon';

export const SettingsView: React.FC = () => {
  const { state, updateProfile, toggleTheme, resetDemoData, showToast } = usePassport();

  const [name, setName] = useState(state.profile.name);
  const [handle, setHandle] = useState(state.profile.handle);
  const [headline, setHeadline] = useState(state.profile.headline);
  const [location, setLocation] = useState(state.profile.location);
  const [bio, setBio] = useState(state.profile.bio);
  const [email, setEmail] = useState(state.profile.email);
  const [showProficiencyScores, setShowProficiencyScores] = useState(
    state.profile.showProficiencyScores
  );
  const [showActivityHeatmap, setShowActivityHeatmap] = useState(
    state.profile.showActivityHeatmap
  );
  const [showContactEmail, setShowContactEmail] = useState(state.profile.showContactEmail);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || state.profile.name,
      handle: handle.trim().replace(/^@/, '').toLowerCase() || state.profile.handle,
      headline: headline.trim(),
      location: location.trim(),
      bio: bio.trim(),
      email: email.trim(),
      showProficiencyScores,
      showActivityHeatmap,
      showContactEmail,
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skillcard-${state.profile.handle}-passport.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported passport backup JSON');
  };

  return (
    <div className="flex flex-col gap-gutter-lg max-w-3xl">
      <section>
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Passport Settings
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
          Manage your public identity, appearance preferences, and local passport backup.
        </p>
      </section>

      <form
        onSubmit={handleSave}
        className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-lg"
      >
        <div className="flex items-center gap-gutter-md pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
          <Avatar src={state.profile.avatarUrl} name={name} className="w-14 h-14" />
          <div>
            <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              {name}
            </p>
            <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              skillcard.app/@{handle.replace(/^@/, '').toLowerCase()}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Full Name
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Public Handle
            </span>
            <input
              type="text"
              required
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Role Headline
            </span>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Location
            </span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Email Address
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Bio
          </span>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface outline-none focus:border-light-primary"
          />
        </label>

        <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Public Passport Visibility
          </span>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showProficiencyScores}
              onChange={(e) => setShowProficiencyScores(e.target.checked)}
              className="rounded border-light-outline-variant text-light-primary"
            />
            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              Display numerical proficiency percentages on Public Profile
            </span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showActivityHeatmap}
              onChange={(e) => setShowActivityHeatmap(e.target.checked)}
              className="rounded border-light-outline-variant text-light-primary"
            />
            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              Show 16-week learning consistency metrics
            </span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showContactEmail}
              onChange={(e) => setShowContactEmail(e.target.checked)}
              className="rounded border-light-outline-variant text-light-primary"
            />
            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              Expose contact email address on public passport
            </span>
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2 rounded bg-light-primary text-light-on-primary hover:bg-accent font-label text-label-lg transition-colors"
          >
            Save Settings
          </button>
        </div>
      </form>

      {/* Appearance & Data */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Interface Theme
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Switch between crisp light daylight and deep obsidian surfaces.
            </p>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary"
          >
            <Icon
              name={state.theme === 'dark' ? 'light_mode' : 'dark_mode'}
              className="text-body-lg"
            />
            <span>{state.theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}</span>
          </button>
        </div>

        <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Passport Data Backup
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Export your Skill Cards and evidence as JSON, or restore default demo state.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
            >
              <Icon name="download" className="text-body-lg" />
              <span>Export JSON</span>
            </button>

            {confirmReset ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    resetDemoData();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-2 rounded bg-light-error text-light-on-error font-label text-label-md"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-3 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-error dark:text-dark-error hover:bg-light-error-container/30"
              >
                Reset Demo Data
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
