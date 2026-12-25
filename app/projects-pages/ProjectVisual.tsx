import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faBullhorn,
  faBullseye,
  faCalendarDays,
  faChartLine,
  faChartPie,
  faClipboardList,
  faFileExcel,
  faGlobe,
  faMagnifyingGlass,
  faNewspaper,
  faPalette,
  faPaperPlane,
  faPenNib,
  faRobot,
  faStore,
  faThumbsUp,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";
import type { Project, StepIcon } from "../work-section/projectDetails";

const icons: Record<StepIcon, IconDefinition> = {
  approve: faThumbsUp,
  bot: faRobot,
  chart: faChartLine,
  compare: faChartPie,
  create: faWandMagicSparkles,
  design: faPalette,
  news: faNewspaper,
  promote: faBullhorn,
  publish: faGlobe,
  review: faClipboardList,
  schedule: faCalendarDays,
  search: faMagnifyingGlass,
  send: faPaperPlane,
  sheet: faFileExcel,
  store: faStore,
  target: faBullseye,
  write: faPenNib,
};

/** The project's steps drawn as a picture. */
export function StepsVisual({
  steps,
  large = false,
}: {
  steps: Project["steps"];
  large?: boolean;
}) {
  return (
    <ol
      className={`project-steps m-0 grid w-full list-none ${
        large
          ? "grid-cols-2 gap-x-3 gap-y-8 px-4 py-10 md:grid-cols-4 md:px-10 md:py-20"
          : "h-full grid-cols-4 content-center gap-x-1 px-3"
      }`}
    >
      {steps.map(({ icon, label }) => (
        <li
          key={label}
          className="flex flex-col items-center gap-3 text-center"
          data-no-blobity
        >
          <span
            className={`flex items-center justify-center rounded-full bg-[var(--card-icon-bg)] text-[var(--icon-fg)] ${
              large
                ? "h-16 w-16 text-[24px] md:h-20 md:w-20 md:text-[30px]"
                : "h-11 w-11 text-[17px]"
            }`}
          >
            <FontAwesomeIcon icon={icons[icon]} className="h-[1em] w-[1.25em]" />
          </span>
          <span
            className={`font-bold leading-tight text-[var(--text)] ${
              large ? "text-[14px] md:text-[17px]" : "min-h-[2.5em] text-[11px]"
            }`}
          >
            {label}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Card picture: the first photo, or the drawn steps until there is one. */
export function CardVisual({ project }: { project: Project }) {
  const photo = project.photos[0];

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 767px) 88vw, (max-width: 1279px) 44vw, 380px"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <StepsVisual steps={project.steps} />
      )}
    </div>
  );
}
