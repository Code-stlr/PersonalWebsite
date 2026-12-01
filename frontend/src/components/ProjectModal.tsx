import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ProjectItem } from '../i18n';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useApp();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="w-full max-w-2xl max-h-[88dvh] overflow-y-auto rounded-3xl border border-line bg-surface p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-line">
          <div className="space-y-1">
            <p className="font-mono text-xs text-accent">
              {project.index} / 05 · {project.roleTag}
            </p>
            <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-semibold text-ink">
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.projects.modal.close}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-alt text-ink hover:border-accent hover:text-accent transition-colors shrink-0"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-5 text-sm sm:text-base leading-relaxed">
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
      </div>
    </div>
  );
}
