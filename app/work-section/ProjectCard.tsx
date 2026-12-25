"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLink } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { ProjectProps } from "./projectDetails";
import Link from "next/link";
import LaptopFrame from "./LaptopFrame";
import AnimatedTitle from "../animations/AnimatedTitle";
import AnimatedBody from "../animations/AnimatedBody";
import ProjectDetailsModal from "./ProjectDetailsModal";
import { motion } from "framer-motion";
import {
  projectImageAnimation,
  slideInFromLeft,
  slideInFromRight,
} from "../animations/animations";

const ProjectCard = ({
  id,
  slug,
  name,
  description,
  problem,
  solution,
  highlights,
  technologies,
  github,
  demo,
  image,
  available,
}: ProjectProps) => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const imageOnRight = id % 2 === 0;
  const hasDetails = Boolean(
    problem || solution || (highlights && highlights.length),
  );

  const iconClass =
    "w-[16px] rounded-full bg-[var(--card-icon-bg)] p-3.5 text-[16px] text-[var(--icon-fg)] sm:w-[18px] sm:p-4 sm:text-[18px] md:w-[22px] md:p-5 md:text-[22px] lg:w-[26px] lg:text-[26px]";

  const openDetails = () => setDetailsOpen(true);

  return (
    <>
      <motion.div
        className="project-card-beam relative z-10 w-full"
        variants={imageOnRight ? slideInFromRight : slideInFromLeft}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div
          className={`flex flex-col gap-6 p-4 sm:gap-8 sm:p-8 lg:items-stretch lg:gap-12 lg:p-12 ${
            imageOnRight ? "lg:flex-row" : "lg:flex-row-reverse"
          }`}
        >
          <div className="flex flex-1 flex-col justify-between gap-8 lg:min-h-[390px] lg:gap-10">
            <div
              className={`flex items-center gap-3 sm:gap-4 ${
                imageOnRight ? "justify-start" : "justify-start lg:justify-end"
              }`}
            >
              <Link
                href={github}
                target="_blank"
                className="rounded-full"
                aria-label="Open GitHub Repository"
              >
                <FontAwesomeIcon
                  icon={faGithub}
                  className={iconClass}
                  data-blobity
                  data-blobity-radius="38"
                  data-blobity-offset-x="4"
                  data-blobity-offset-y="4"
                  data-blobity-magnetic="true"
                />
              </Link>

              {available && demo ? (
                <Link href={demo} target="_blank" aria-label="Open Live Demo">
                  <FontAwesomeIcon
                    icon={faLink}
                    className={iconClass}
                    data-blobity
                    data-blobity-radius="38"
                    data-blobity-offset-x="4"
                    data-blobity-offset-y="4"
                    data-blobity-magnetic="true"
                  />
                </Link>
              ) : null}

              {!available ? (
                <div className="rounded-xl bg-[var(--card-icon-bg)] px-4 py-2 text-[var(--icon-fg)] md:px-5 md:py-3 lg:px-6 lg:py-4">
                  <h3 className="text-[14px] md:text-[18px] lg:text-[20px]">
                    Coming soon
                  </h3>
                </div>
              ) : null}
            </div>

            <div className="text-[var(--text)]">
              <AnimatedTitle
                text={name}
                className={
                  "text-[clamp(22px,6vw,28px)] leading-[1.05] text-[var(--text)] sm:text-[34px] md:text-[40px] md:leading-[1.05] lg:max-w-[520px] lg:text-[44px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"-mr-[0.01em]"}
              />

              <AnimatedBody
                text={description}
                className={
                  "mt-4 max-w-[457px] text-[14px] font-semibold text-[var(--muted)] sm:text-[16px]"
                }
              />

              {hasDetails ? (
                <button
                  type="button"
                  onClick={openDetails}
                  className="mt-4 inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-3.5 py-2 text-[12px] font-bold uppercase tracking-wide text-[var(--text)] transition hover:bg-[color-mix(in_srgb,var(--text)_8%,transparent)] sm:text-[13px]"
                  data-no-blobity
                >
                  Read more
                  <span aria-hidden="true">→</span>
                </button>
              ) : null}

              <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 md:mt-8 md:gap-x-4">
                {technologies.map((tech, index) => (
                  <span
                    key={`${tech}-${index}`}
                    className="rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[var(--text)] sm:text-[12px] md:text-[14px] lg:text-[15px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <motion.div
            variants={projectImageAnimation}
            className="w-full self-center lg:w-[46%] lg:shrink-0"
          >
            {hasDetails ? (
              <button
                type="button"
                onClick={openDetails}
                className="block w-full cursor-pointer text-left"
                aria-label={`View details for ${name}`}
                data-no-blobity
              >
                <LaptopFrame src={image} alt={name} />
              </button>
            ) : (
              <LaptopFrame src={image} alt={name} />
            )}
          </motion.div>
        </div>
      </motion.div>

      {hasDetails ? (
        <ProjectDetailsModal
          open={detailsOpen}
          onClose={() => setDetailsOpen(false)}
          slug={slug}
          name={name}
          problem={problem}
          solution={solution}
          highlights={highlights}
          technologies={technologies}
        />
      ) : null}
    </>
  );
};

export default ProjectCard;
