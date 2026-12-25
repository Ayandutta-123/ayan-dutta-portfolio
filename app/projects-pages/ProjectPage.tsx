"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import Footer from "../footer/Footer";
import {
  projectImageAnimation,
  riseWithFade,
  slideInFromLeft,
  slideInFromRight,
} from "../animations/animations";
import { devProjects, type Project } from "../work-section/projectDetails";
import type { SanitySiteSettings } from "../../sanity/lib/types";
import LaptopFrame from "../work-section/LaptopFrame";
import PageTitle from "./PageTitle";
import { StepsVisual } from "./ProjectVisual";

const Reveal = ({
  children,
  className,
  variants = riseWithFade,
}: {
  children: ReactNode;
  className?: string;
  variants?: typeof riseWithFade | typeof slideInFromLeft;
}) => (
  <motion.div
    className={className}
    variants={variants}
    initial="initial"
    whileInView="animate"
    viewport={{ once: true, amount: 0.1 }}
  >
    {children}
  </motion.div>
);

const headingClass =
  "text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--text)]";
const panelClass =
  "h-full rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8";
const bodyClass =
  "text-[15px] font-semibold leading-relaxed text-[var(--muted)] sm:text-[16px]";

const ProjectPage = ({
  project,
  settings,
}: {
  project: Project;
  settings: SanitySiteSettings | null;
}) => {
  const index = devProjects.findIndex((p) => p.slug === project.slug);
  const next = devProjects[(index + 1) % devProjects.length];
  const [mainPhoto, ...morePhotos] = project.photos;

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-screen w-full flex-col items-center overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">
        <article className="flex w-[90%] flex-1 flex-col pb-20 pt-8 sm:pt-10 lg:max-w-[1200px]">
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 self-start text-[14px] font-bold sm:text-[16px]"
          >
            <span aria-hidden="true">←</span> All projects
          </Link>

          <PageTitle
            text={project.name}
            className="mt-8 max-w-[1050px] text-[clamp(38px,8.5vw,96px)] leading-[0.98] md:mt-12"
          />

          <motion.p
            className={`mt-6 max-w-[760px] ${bodyClass} md:text-[18px]`}
            variants={riseWithFade}
            initial="initial"
            animate="animate"
          >
            {project.description}
          </motion.p>

          {project.available && project.demo ? (
            <Link
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 self-start rounded-md border-2 border-[var(--text)] px-5 py-3 text-[14px] font-bold uppercase tracking-wide"
            >
              Visit live project <span aria-hidden="true">→</span>
            </Link>
          ) : null}

          {mainPhoto ? (
            <motion.div
              className="mx-auto mt-12 w-full max-w-[900px]"
              variants={projectImageAnimation}
              initial="initial"
              animate="animate"
            >
              <LaptopFrame src={mainPhoto.src} alt={mainPhoto.alt} priority />
            </motion.div>
          ) : null}

          {morePhotos.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {morePhotos.map((photo) => (
                <Reveal
                  key={photo.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface)]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 767px) 90vw, 590px"
                    className="object-cover object-top"
                  />
                </Reveal>
              ))}
            </div>
          ) : null}

          <Reveal className="mt-12 md:mt-16" variants={projectImageAnimation}>
            <section className="project-card-beam">
              <h2 className={`${headingClass} px-5 pt-6 text-center sm:pt-8`}>
                How it works
              </h2>
              <StepsVisual steps={project.steps} large />
            </section>
          </Reveal>

          {project.problem || project.solution ? (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {project.problem ? (
                <Reveal variants={slideInFromLeft}>
                  <section className={panelClass}>
                    <h2 className={headingClass}>Problem</h2>
                    <p className={`mt-4 ${bodyClass}`}>{project.problem}</p>
                  </section>
                </Reveal>
              ) : null}
              {project.solution ? (
                <Reveal variants={slideInFromRight}>
                  <section className={panelClass}>
                    <h2 className={headingClass}>Solution</h2>
                    <p className={`mt-4 ${bodyClass}`}>{project.solution}</p>
                  </section>
                </Reveal>
              ) : null}
            </div>
          ) : null}

          {project.highlights?.length ? (
            <section className="mt-16 md:mt-20">
              <h2 className="text-[28px] leading-tight sm:text-[36px]">
                Key highlights
              </h2>
              <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
                {project.highlights.map((point) => {
                  const [label, ...rest] = point.split(": ");
                  return (
                    <li key={point} data-no-blobity>
                      <Reveal className={panelClass}>
                        <h3 className="text-[17px] leading-snug sm:text-[19px]">
                          {label}
                        </h3>
                        {rest.length > 0 ? (
                          <p className={`mt-3 ${bodyClass}`}>
                            {rest.join(": ")}
                          </p>
                        ) : null}
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}

          <section className="mt-16 md:mt-20">
            <h2 className="text-[28px] leading-tight sm:text-[36px]">
              Tools and skills
            </h2>
            <Reveal className="mt-6 flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border)] px-3 py-1.5 text-[12px] font-bold uppercase tracking-wide sm:text-[14px]"
                >
                  {tech}
                </span>
              ))}
            </Reveal>
          </section>

          {next.slug !== project.slug ? (
            <Reveal className="mt-16 border-t border-[var(--border)] pt-10 md:mt-20">
              <Link
                href={`/projects/${next.slug}`}
                className="group block"
                data-no-blobity
              >
                <span className={`${headingClass} !text-[var(--muted)]`}>
                  Next project
                </span>
                <span className="mt-3 flex items-center justify-between gap-6 text-[24px] font-bold leading-tight sm:text-[36px]">
                  {next.name}
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-2"
                  >
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ) : null}
        </article>
        <Footer settings={settings} />
      </main>
    </MotionConfig>
  );
};

export default ProjectPage;
