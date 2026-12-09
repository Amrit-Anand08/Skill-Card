import React, { useEffect, useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { Avatar } from './Avatar';
import { Icon } from './Icon';

// Deterministic 11x11 decorative QR SVG derived from handle string
function buildQrPattern(seed: string): boolean[][] {
  const size = 11;
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
  const setFinder = (ox: number, oy: number) => {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        grid[oy + r][ox + c] = !(r === 1 && c === 1) || true;
      }
    }
    grid[oy + 1][ox + 1] = false;
  };
  setFinder(0, 0);
  setFinder(size - 3, 0);
  setFinder(0, size - 3);

  let hash = 7;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 999983;
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inFinder =
        (r < 4 && c < 4) || (r < 4 && c >= size - 4) || (r >= size - 4 && c < 4);
      if (!inFinder) {
        hash = (hash * 1103515245 + 12345) & 0x7fffffff;
        grid[r][c] = hash % 3 !== 0;
      }
    }
  }
  return grid;
}

export const ShareProfileModal: React.FC = () => {
  const { state, isShareModalOpen, closeShareModal, navigateToWorkspace, showToast } =
    usePassport();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isShareModalOpen) {
        closeShareModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isShareModalOpen, closeShareModal]);

  if (!isShareModalOpen) return null;

  const publicUrl = `https://skillcard.app/@${state.profile.handle}`;
  const qrGrid = buildQrPattern(state.profile.handle);

  const handleCopy = () => {
    navigator.clipboard?.writeText(publicUrl).catch(() => {});
    setCopied(true);
    showToast('Public passport URL copied to clipboard');
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeShareModal();
      }}
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg shadow-xl overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
          <h2
            id="share-modal-title"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Share Your Skill Passport
          </h2>
          <button
            type="button"
            onClick={closeShareModal}
            aria-label="Close share dialog"
            className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
          >
            <Icon name="close" className="text-headline-sm" />
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <Avatar src={state.profile.avatarUrl} name={state.profile.name} className="w-11 h-11" />
              <div className="min-w-0">
                <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface truncate">
                  {state.profile.name}
                </p>
                <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  skillcard.app/@{state.profile.handle}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
              <Icon name="verified" filled className="text-body-sm" />
              <span>Public</span>
            </span>
          </div>

          <div className="flex flex-col items-center gap-gutter-sm py-gutter-sm">
            <div className="p-3 rounded-md bg-white border border-light-outline-variant shadow-sm">
              <svg
                width="132"
                height="132"
                viewBox="0 0 11 11"
                role="img"
                aria-label={`QR code for ${publicUrl}`}
                className="block"
              >
                <rect width="11" height="11" fill="#FFFFFF" />
                {qrGrid.map((row, r) =>
                  row.map((cell, c) =>
                    cell ? (
                      <rect key={`${r}-${c}`} x={c} y={r} width="0.92" height="0.92" fill="#1B1B23" />
                    ) : null
                  )
                )}
              </svg>
            </div>
            <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Scan to open verifiable passport
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={publicUrl}
              aria-label="Public passport URL"
              className="flex-1 px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-accent font-label text-label-lg whitespace-nowrap shrink-0 transition-colors"
            >
              {copied ? 'Copied' : 'Copy Link'}
            </button>
          </div>

          <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => {
                closeShareModal();
                navigateToWorkspace('public-profile');
              }}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
            >
              <span>Open Public Profile</span>
              <Icon name="arrow_outward" className="text-body-lg" />
            </button>
            <button
              type="button"
              onClick={() => {
                closeShareModal();
                navigateToWorkspace('public-profile');
                window.setTimeout(() => window.print(), 250);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
            >
              <Icon name="print" className="text-body-lg" />
              <span>Export PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
