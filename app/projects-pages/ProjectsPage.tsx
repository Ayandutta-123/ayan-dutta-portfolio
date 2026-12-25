"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import Footer from "../footer/Footer";
import { riseWithFade } from "../animations/animations";
import { devProjects } from "../work-section/projectDetails";
import type { SanitySiteSettings } from "../../sanity/lib/types";
import PageTitle from "./PageTitle";
import { CardVisual } from "./ProjectVisual";

const ProjectsPage = ({ settings }: { settings: SanitySiteSettings | null }) => (
  <MotionConfig reducedMotion="user">
    <main className="flex min-h-screen w-full flex-col items-center overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">
      <div className="flex w-[90%] flex-1 flex-col pb-20 pt-8 sm:pt-10 lg:max-w-[1200px]">
        <Link
          href="/#work"
          className="inline-flex min-h-[44px] items-center gap-2 self-start text-[14px] font-bold sm:text-[16px]"
        >
          <span aria-hidden="true">←</span> Back to home
        </Link>

        <PageTitle
          text="All Projects"
          className="mt-10 text-center text-[clamp(52px,14vw,155px)] leading-[0.95] md:mt-14"
        />

        <motion.p
          className="mx-auto mt-6 max-w-[650px] text-center text-[14px] font-semibold leading-relaxed text-[var(--muted)] md:text-[16px]"
          variants={riseWithFade}
          initial="initial"
          animate="animate"
        >
          Pick a project to see how it works and what went into it.
        </motion.p>

        <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-6 p-0 md:mt-16 md:grid-cols-2 xl:grid-cols-3">
          {devProjects.map((project) => (
            <motion.li
              key={project.slug}
              className="project-card-beam"
              variants={riseWithFade}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.1 }}
              data-no-blobity
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col p-4 sm:p-5"
                data-no-blobity
              >
                <CardVisual project={project} />
                <h2 className="mt-5 text-[20px] leading-tight sm:text-[22px]">
                  {project.name}
                </h2>
                <p className="mt-3 text-[14px] font-semibold leading-relaxed text-[var(--muted)] line-clamp-3">
                  {project.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[13px] font-bold uppercase tracking-wide">
                  View project
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
      <Footer settings={settings} />
    </main>
  </MotionConfig>
);

export default ProjectsPage;
