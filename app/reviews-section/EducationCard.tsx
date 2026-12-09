import { educationProps } from "./educationDetails";
import Image from "next/image";
import "../globals.css";
import slash from "../../public/review-slash.svg";
import { motion } from "framer-motion";

const EducationCard = ({
  degree,
  institution,
  location,
  score,
  year,
  summary,
  points,
  index,
}: educationProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.7,
          delay: 0.1 * index,
          ease: [0.44, 0, 0.22, 0.99],
        },
      }}
      viewport={{
        amount: "some",
        once: true,
      }}
      className="relative flex min-h-0 w-full flex-col items-start justify-between rounded-[20px] border-[3px] border-[var(--border)] bg-[var(--surface)] p-5 sm:min-h-[400px] sm:rounded-[23px] sm:p-[28px] lg:min-h-[393px] lg:max-w-[438px]"
    >
      <Image
        src={slash}
        alt=""
        aria-hidden
        className="absolute top-[28px] left-[24px] w-[44px] sm:top-[34px] sm:left-[28px] sm:w-[51px]"
      />

      <div className="mt-10 flex w-full flex-col gap-3">
        <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--muted)] sm:text-[13px]">
          {year}
        </p>
        <h3 className="text-[clamp(22px,6vw,26px)] font-bold uppercase leading-[1.05] tracking-[-0.46px] text-[var(--text)] sm:text-[28px]">
          {degree}
        </h3>
        {summary ? (
          <p className="text-[15px] font-[500] leading-relaxed tracking-wide text-[var(--text)] sm:text-[16px]">
            {summary}
          </p>
        ) : null}
        <ul className="mt-1 flex list-none flex-col gap-2.5 pl-0">
          {points.map((point) => (
            <li
              key={point}
              className="relative pl-4 text-[14px] font-[500] leading-snug tracking-wide text-[var(--muted)] sm:text-[15px] before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--text)]"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex w-full flex-col gap-1">
        <h4 className="text-[18px] font-bold uppercase leading-[1.2] tracking-[-0.3px] text-[var(--text)] sm:text-[20px]">
          {institution}
        </h4>
        <p className="text-sm font-[500] leading-[18px] text-[var(--muted)]">
          {location} · {score}
        </p>
      </div>
    </motion.div>
  );
};

export default EducationCard;
