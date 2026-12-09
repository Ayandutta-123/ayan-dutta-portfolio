"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import profile from "../../public/profile.webp";
import type { SanityHero, SanitySiteSettings } from "../../sanity/lib/types";

const DEFAULT_LINKEDIN = "https://www.linkedin.com/in/ayan-dutta-840b981a0/";
const DEFAULT_EMAIL = "ayandutta406@gmail.com";
const DEFAULT_CALENDLY = "https://calendly.com/ayandutta406/30min";

type HelpBubbleProps = {
  hero?: SanityHero | null;
  settings?: SanitySiteSettings | null;
};

const ease = [0.22, 0.61, 0.36, 1] as const;

const actions = [
  {
    key: "email",
    label: "Email me",
    hint: "Quick note — I’ll reply soon",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 6h16v12H4V6zm0 0 8 7 8-7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    key: "call",
    label: "Book a call",
    hint: "30 min on Calendly",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M8 2v3M16 2v3M4 9h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    hint: "Let’s connect",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M6.5 9.5V17M6.5 7v.01M10.5 17v-4.5a2.5 2.5 0 1 1 5 0V17M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
] as const;

const HelpBubble = ({ hero, settings }: HelpBubbleProps) => {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<"idle" | "typing" | "hint">("idle");
  const panelRef = useRef<HTMLDivElement>(null);

  const email = settings?.email || DEFAULT_EMAIL;
  const calendly =
    hero?.bookCallUrl || settings?.bookCallUrl || DEFAULT_CALENDLY;
  const linkedin = settings?.linkedinUrl || DEFAULT_LINKEDIN;
  const avatar = profile;
  const name = hero?.name || settings?.title || "Ayan Dutta";

  const hrefFor = (key: string) => {
    if (key === "email") return `mailto:${email}`;
    if (key === "call") return calendly;
    return linkedin;
  };

  useEffect(() => {
    const enter = window.setTimeout(() => setVisible(true), 5200);
    const typing = window.setTimeout(() => setPhase("typing"), 6200);
    const hint = window.setTimeout(() => setPhase("hint"), 7800);
    return () => {
      window.clearTimeout(enter);
      window.clearTimeout(typing);
      window.clearTimeout(hint);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={panelRef}
          data-help-assistant
          className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-3 z-[60] flex max-w-[calc(100vw-1.5rem)] flex-col items-end gap-3 sm:bottom-32 sm:right-6"
          initial={{ opacity: 0, y: 40, scale: 0.86 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.92 }}
          transition={{ duration: 0.7, ease }}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="panel"
                layout
                initial={{ opacity: 0, y: 28, scale: 0.9, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 18, scale: 0.94, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease }}
                className="help-panel relative w-[min(300px,calc(100vw-1.75rem))] overflow-hidden rounded-[22px] text-[var(--text)]"
                role="dialog"
                aria-label="Need help"
              >
                <div className="relative z-[1] bg-[var(--surface)]">
                  <div className="relative overflow-hidden border-b border-[var(--border)] px-4 pb-4 pt-4">
                    <motion.div
                      className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.28),transparent_70%)]"
                      animate={{ opacity: [0.45, 0.85, 0.45], scale: [1, 1.08, 1] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <div className="relative flex items-center gap-3">
                      <div className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-[var(--text)]/15">
                        <Image
                          src={avatar}
                          alt={name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-[15px] font-bold leading-none">{name}</p>
                        <p className="mt-1 flex items-center gap-1.5 text-[12px] font-medium text-[var(--muted)]">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                          </span>
                          Online · usually replies fast
                        </p>
                      </div>
                    </div>

                    <motion.div
                      className="mt-4 rounded-2xl rounded-tl-md bg-[var(--bg)] px-3.5 py-3 text-[13px] font-medium leading-relaxed text-[var(--text)] shadow-inner"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12, duration: 0.4, ease }}
                    >
                      Need help with anything? I can jump on email, a quick call,
                      or LinkedIn.
                    </motion.div>
                  </div>

                  <motion.div
                    className="flex flex-col gap-1.5 p-2.5"
                    initial="hidden"
                    animate="show"
                    variants={{
                      hidden: {},
                      show: {
                        transition: { staggerChildren: 0.08, delayChildren: 0.18 },
                      },
                    }}
                  >
                    {actions.map((action) => (
                      <motion.div
                        key={action.key}
                        variants={{
                          hidden: { opacity: 0, x: 18 },
                          show: {
                            opacity: 1,
                            x: 0,
                            transition: { duration: 0.4, ease },
                          },
                        }}
                      >
                        <Link
                          href={hrefFor(action.key)}
                          target={action.key === "email" ? undefined : "_blank"}
                          rel={
                            action.key === "email"
                              ? undefined
                              : "noopener noreferrer"
                          }
                          className="help-action group flex items-center gap-3 rounded-xl px-3 py-2.5 transition"
                          data-no-blobity
                          data-blobity-magnetic="false"
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--card-icon-bg)] text-[var(--icon-fg)] transition group-hover:scale-105">
                            {action.icon}
                          </span>
                          <span className="flex flex-col">
                            <span className="text-[14px] font-bold leading-none">
                              {action.label}
                            </span>
                            <span className="mt-1 text-[12px] font-medium text-[var(--muted)]">
                              {action.hint}
                            </span>
                          </span>
                          <span className="ml-auto text-[var(--muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--text)]">
                            →
                          </span>
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="preview"
                className="flex flex-col items-end gap-2"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12, transition: { duration: 0.2 } }}
              >
                <AnimatePresence mode="wait">
                  {phase === "typing" && (
                    <motion.div
                      key="typing"
                      initial={{ opacity: 0, y: 8, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      className="flex items-center gap-1.5 rounded-2xl rounded-br-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 shadow-lg"
                    >
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          className="h-1.5 w-1.5 rounded-full bg-[var(--muted)]"
                          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{
                            duration: 0.7,
                            repeat: Infinity,
                            delay: dot * 0.14,
                            ease: "easeInOut",
                          }}
                        />
                      ))}
                    </motion.div>
                  )}

                  {phase === "hint" && (
                    <motion.button
                      key="hint"
                      type="button"
                      initial={{ opacity: 0, y: 10, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.4, ease }}
                      onClick={() => setOpen(true)}
                      className="help-hint relative max-w-[min(210px,calc(100vw-5.5rem))] overflow-hidden rounded-2xl rounded-br-md px-3 py-2 text-left sm:max-w-[240px] sm:px-3.5 sm:py-2.5"
                      data-no-blobity
                      data-blobity-magnetic="false"
                    >
                      <span className="relative z-[1] block text-[12px] font-semibold leading-snug text-[var(--text)] sm:text-[13px]">
                        Need help with anything? Digital marketing, SEO, or a
                        quick call — I’m here.
                      </span>
                      <motion.span
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.08),transparent)]"
                        animate={{ x: ["-120%", "120%"] }}
                        transition={{
                          duration: 2.8,
                          repeat: Infinity,
                          repeatDelay: 1.6,
                          ease: "easeInOut",
                        }}
                      />
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <motion.span
              className="help-orbit pointer-events-none absolute -inset-[5px] rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.span
              className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.22),transparent_70%)]"
              animate={{ opacity: [0.35, 0.75, 0.35], scale: [0.92, 1.05, 0.92] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Close help menu" : "Open help menu"}
              aria-expanded={open}
              data-no-blobity
              data-blobity-magnetic="false"
              className="relative h-14 w-14 overflow-hidden rounded-full border border-[var(--text)]/20 bg-[var(--surface)] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)] sm:h-16 sm:w-16"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              animate={{ y: [0, -5, 0] }}
              transition={{
                y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 0.2 },
              }}
            >
              <Image
                src={avatar}
                alt={name}
                fill
                sizes="64px"
                className="object-cover"
              />
              <span className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-[var(--surface)] bg-emerald-400" />
            </motion.button>

            <AnimatePresence>
              {open && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[11px] font-bold text-[var(--text)] shadow"
                  data-no-blobity
                  data-blobity-magnetic="false"
                >
                  ✕
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HelpBubble;
