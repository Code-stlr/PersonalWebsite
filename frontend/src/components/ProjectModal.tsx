import { useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ProjectItem } from '../i18n';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useApp();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflowY;
    root.style.overflowY = 'hidden';
    dialog.showModal();

    return () => {
      dialog.close();
      root.style.overflowY = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      data-lenis-prevent
      className="m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-2xl flex-col overflow-hidden rounded-3xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-[color:var(--overlay)] backdrop:backdrop-blur-sm open:flex"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-8 sm:py-5">
        <div className="space-y-1">
          <p className="font-mono text-xs text-accent">
            {project.index} / 05 · {project.roleTag}
          </p>
          <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-semibold text-ink">
            {project.title}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.projects.modal.close}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-alt text-ink hover:border-accent hover:text-accent transition-colors shrink-0"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div
        tabIndex={0}
        className="case-study-scroll min-h-0 space-y-5 overflow-y-auto overscroll-contain px-5 py-5 text-sm leading-relaxed focus-visible:outline-offset-[-2px] sm:px-8 sm:py-6 sm:text-base"
      >
        <div>
          <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-1.5">
            {t.projects.modal.problemLabel}
          </h4>
          <p className="text-ink">{project.problem}</p>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-1.5">
            {t.projects.modal.roleLabel}
          </h4>
          <p className="text-ink">{project.contribution}</p>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-1.5">
            {t.projects.modal.learnedLabel}
          </h4>
          <p className="text-ink">{project.learned}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-line">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
              {t.projects.modal.courseLabel}
            </h4>
            <p className="text-sm font-medium text-ink">{project.appliedCourseLink}</p>
          </div>
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
              {t.projects.modal.statusLabel}
            </h4>
            <p className="text-sm text-muted">{project.statusNote}</p>
          </div>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
            {t.projects.modal.stackLabel}
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line bg-surface-alt px-3 py-1 font-mono text-xs text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  );
}
