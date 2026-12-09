import React, { useMemo, useState } from 'react';
import { usePassport } from '../context/PassportContext';
import { SkillCategory } from '../types';
import { Icon } from './Icon';
import { SkillCardItem } from './SkillCardItem';

type FilterOption = 'Core' | 'All' | SkillCategory;
type SortOption = 'proficiency' | 'recent' | 'projects' | 'alpha';

export const MySkillCardsView: React.FC = () => {
  const { state, searchQuery, openSkillDetail, openCreateSkillModal } = usePassport();

  const [categoryFilter, setCategoryFilter] = useState<FilterOption>('Core');
  const [sortBy, setSortBy] = useState<SortOption>('proficiency');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const coreCount = state.skills.filter((s) => s.isCore).length;

  const projectCountsBySkill = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of state.projects) {
      for (const sid of p.skillIds) {
        map[sid] = (map[sid] ?? 0) + 1;
      }
    }
    return map;
  }, [state.projects]);

  const certCountsBySkill = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of state.certifications) {
      for (const sid of c.skillIds) {
        map[sid] = (map[sid] ?? 0) + 1;
      }
    }
    return map;
  }, [state.certifications]);

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return state.skills
      .filter((s) => {
        if (categoryFilter === 'Core') return Boolean(s.isCore);
        if (categoryFilter === 'All') return true;
        return s.category === categoryFilter;
      })
      .filter((s) => {
        if (!q) return true;
        return (
          s.name.toLowerCase().includes(q) ||
          s.subtitle.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'proficiency':
            return b.proficiency - a.proficiency;
          case 'recent':
            return b.updatedTimestamp - a.updatedTimestamp;
          case 'projects':
            return (projectCountsBySkill[b.id] ?? 0) - (projectCountsBySkill[a.id] ?? 0);
          case 'alpha':
            return a.name.localeCompare(b.name);
        }
      });
  }, [state.skills, categoryFilter, searchQuery, sortBy, projectCountsBySkill]);

  const filterChips: { id: FilterOption; label: string }[] = [
    { id: 'Core', label: `Core (${coreCount})` },
    { id: 'All', label: `All (${state.skills.length})` },
    { id: 'Backend', label: 'Backend' },
    { id: 'Frontend', label: 'Frontend' },
    { id: 'Computer Science', label: 'Computer Science' },
    { id: 'Database', label: 'Database' },
    { id: 'Design', label: 'Design' },
  ];

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Page Header */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            My Skill Cards
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            {filteredSkills.length} card{filteredSkills.length === 1 ? '' : 's'} shown · Click any
            card to inspect linked projects, certifications, and timeline.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateSkillModal}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-accent transition-colors w-fit font-label text-label-lg whitespace-nowrap shrink-0"
        >
          <Icon name="add" className="text-headline-sm" />
          <span>Create New Skill Card</span>
        </button>
      </section>

      {/* Filters, Sort, and Grid/List View Controls */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        {/* Category Filter Chips */}
        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Filter by category"
        >
          {filterChips.map((chip) => {
            const active = categoryFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setCategoryFilter(chip.id)}
                className={`px-3 py-1.5 rounded-full font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Sort & View Mode Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <label className="flex items-center gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="py-1.5 pl-3 pr-8 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
            >
              <option value="proficiency">Proficiency (High to Low)</option>
              <option value="recent">Recently Updated</option>
              <option value="projects">Most Projects</option>
              <option value="alpha">Alphabetical</option>
            </select>
          </label>

          <div
            className="inline-flex rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container p-0.5"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              aria-label="Grid view"
              onClick={() => setViewMode('grid')}
              className={`px-2 py-1 rounded-sm transition-colors ${
                viewMode === 'grid'
                  ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <Icon name="grid_view" className="text-headline-sm" />
            </button>
            <button
              type="button"
              aria-label="List view"
              onClick={() => setViewMode('list')}
              className={`px-2 py-1 rounded-sm transition-colors ${
                viewMode === 'list'
                  ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <Icon name="view_list" className="text-headline-sm" />
            </button>
          </div>
        </div>
      </section>

      {/* Collectible Skill Cards Grid or List */}
      {filteredSkills.length === 0 ? (
        <div className="p-gutter-xl rounded-lg border border-dashed border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-center flex flex-col items-center gap-gutter-sm">
          <Icon
            name="style"
            className="text-display-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
          />
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            No Skill Cards match this filter
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
            Try switching categories, clearing your search query, or creating a new Skill Card.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('All');
            }}
            className="mt-2 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg"
          >
            Show All {state.skills.length} Cards
          </button>
        </div>
      ) : (
        <section
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch'
              : 'grid grid-cols-1 gap-gutter-md'
          }
        >
          {filteredSkills.map((skill) => (
            <SkillCardItem
              key={skill.id}
              skill={skill}
              viewMode={viewMode}
              projectCount={projectCountsBySkill[skill.id] ?? 0}
              certCount={certCountsBySkill[skill.id] ?? 0}
              onClick={() => openSkillDetail(skill.id)}
            />
          ))}
        </section>
      )}
    </div>
  );
};
