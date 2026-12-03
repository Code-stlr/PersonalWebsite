import { lazy, Suspense, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ProjectCategory, ProjectItem } from '../i18n';

const ProjectModal = lazy(() => import('./ProjectModal'));

const CATEGORIES: readonly ProjectCategory[] = ['all', 'web', 'bots', 'systems'];

export function ProjectsSection() {
  const { t, reducedMotion } = useApp();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleProjects =
    activeCategory === 'all'
      ? t.projects.items
      : t.projects.items.filter((item) => item.categories.includes(activeCategory));

  const openStudy = (project: ProjectItem, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setSelectedProject(project);
  };

  const closeStudy = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <section
      id="projects"
      className="relative z-20 site-anchor section-spacing rounded-t-[2rem] sm:rounded-t-[2.75rem] border-t border-line bg-surface"
    >
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[var(--card-gap)] pb-[var(--section-gap)] border-b border-line">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {t.projects.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
              {t.projects.heading}
            </h2>
            <p className="text-base text-muted">{t.projects.subheading}</p>
          </div>

          <div
            role="group"
            aria-label={t.projects.heading}
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border transition-colors min-h-[40px] ${
                    active
                      ? 'bg-ink text-page border-ink'
                      : 'bg-surface-alt text-ink/80 border-line hover:text-ink hover:border-ink/40'
                  }`}
                >
                  {t.projects.filters[cat]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-[var(--section-gap)] grid grid-cols-1 md:grid-cols-2 gap-[var(--card-gap)]">
          {visibleProjects.map((project, idx) => {
            const isLead = project.id === 'ensopay' && activeCategory === 'all';
            return (
              <motion.article
                key={project.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: reducedMotion ? 0 : idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between rounded-3xl border border-line bg-page/60 p-[var(--card-padding)] hover:border-accent/60 transition-colors ${
                  isLead ? 'md:col-span-2' : ''
                }`}
              >
                {isLead ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--card-gap)] lg:gap-8 items-stretch">
                    <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs text-muted">
                            {project.index} / 05 · {project.roleTag}
                          </span>
                          <span className="rounded-full bg-accent/12 border border-accent/30 px-3 py-1 font-mono text-[11px] font-medium text-accent">
                            {t.projects.leadBadge}
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                          {project.title}
                        </h3>

                        <p className="text-sm sm:text-base leading-relaxed text-muted max-w-2xl">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-2xl border border-line bg-surface/85 p-5 sm:p-6">
                      <div className="space-y-4">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1">
                            {t.projects.modal.courseLabel}
                          </p>
                          <p className="text-sm font-medium text-ink">{project.appliedCourseLink}</p>
                        </div>
                        <div className="pt-3 border-t border-line">
                          <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-1">
                            {t.projects.modal.statusLabel}
                          </p>
                          <p className="text-xs sm:text-sm leading-relaxed text-muted">
                            {project.statusNote}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => openStudy(project, e.currentTarget)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink text-page px-5 py-2.5 text-xs font-medium hover:bg-accent hover:text-on-accent transition-colors min-h-[44px] self-start"
                      >
                        <span>{t.projects.viewCaseStudy}</span>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 ${
                            reducedMotion
                              ? ''
                              : 'transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-muted">
                          {project.index} / 05 · {project.roleTag}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-muted">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => openStudy(project, e.currentTarget)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink text-page px-4 py-2 text-xs font-medium hover:bg-accent hover:text-on-accent transition-colors min-h-[40px]"
                      >
                        <span>{t.projects.viewCaseStudy}</span>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 ${
                            reducedMotion
                              ? ''
                              : 'transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal project={selectedProject} onClose={closeStudy} />
        </Suspense>
      )}
    </section>
  );
}
