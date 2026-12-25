"use client";

import { useEffect, useId } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

type ProjectDetailsModalProps = {
  open: boolean;
  onClose: () => void;
  slug?: string;
  name: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
  technologies: string[];
};

const ProjectDetailsModal = ({
  open,
  onClose,
  slug,
  name,
  problem,
  solution,
  highlights,
  technologies,
}: ProjectDetailsModalProps) => {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close project details"
            className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
            onClick={onClose}
            data-no-blobity
          />

          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="project-card-beam relative z-10 flex max-h-[min(88vh,820px)] w-full max-w-[720px] flex-col overflow-hidden rounded-2xl bg-[var(--bg)] shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            data-no-blobity
          >
            <header className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
                  Project details
                </p>
                <h2
                  id={titleId}
                  className="mt-1 text-[22px] font-bold leading-tight text-[var(--text)] sm:text-[28px]"
                >
                  {name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition hover:bg-[color-mix(in_srgb,var(--text)_8%,transparent)]"
                data-no-blobity
              >
                <FontAwesomeIcon icon={faXmark} className="text-[18px]" />
              </button>
            </header>

            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              <div className="flex flex-col gap-5 text-[14px] font-semibold leading-relaxed text-[var(--muted)] sm:text-[15px]">
                {problem ? (
                  <section>
                    <h3 className="mb-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--text)]">
                      Problem
                    </h3>
                    <p>{problem}</p>
                  </section>
                ) : null}

                {solution ? (
                  <section>
                    <h3 className="mb-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--text)]">
                      Solution
                    </h3>
                    <p>{solution}</p>
                  </section>
                ) : null}

                {highlights && highlights.length > 0 ? (
                  <section>
                    <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--text)]">
                      Key capabilities
                    </h3>
                    <ul className="flex list-none flex-col gap-3 pl-0">
                      {highlights.map((point) => {
                        const [label, ...rest] = point.split(": ");
                        const body = rest.join(": ");
                        return (
                          <li
                            key={point}
                            className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--text)]"
                          >
                            {body ? (
                              <>
                                <span className="font-bold text-[var(--text)]">
                                  {label}:
                                </span>{" "}
                                {body}
                              </>
                            ) : (
                              point
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ) : null}

                {technologies.length > 0 ? (
                  <section>
                    <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--text)]">
                      Tech stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[var(--text)] sm:text-[12px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </section>
                ) : null}

                {slug ? (
                  <Link
                    href={`/projects/${slug}`}
                    className="inline-flex items-center gap-2 self-start rounded-md border-2 border-[var(--text)] px-4 py-2 text-[13px] font-bold uppercase tracking-wide text-[var(--text)]"
                    data-no-blobity
                  >
                    Open full page
                    <span aria-hidden="true">→</span>
                  </Link>
                ) : null}
              </div>
            </div>
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
};

export default ProjectDetailsModal;
