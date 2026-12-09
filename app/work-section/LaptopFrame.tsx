"use client";

import Image, { StaticImageData } from "next/image";

type LaptopFrameProps = {
  src: string | StaticImageData;
  alt: string;
  priority?: boolean;
};

const LaptopFrame = ({ src, alt, priority = false }: LaptopFrameProps) => {
  return (
    <div className="flex w-full flex-col items-center">
      {/* Lid */}
      <div className="relative w-full rounded-t-[12px] bg-gradient-to-b from-[#474d5c] to-[#272b34] px-[8px] pt-[16px] pb-[10px] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] sm:rounded-t-[16px] sm:px-[11px] sm:pt-[20px] sm:pb-[13px] md:rounded-t-[20px] md:px-[14px] md:pt-[26px] md:pb-[16px]">
        <span className="absolute left-1/2 top-[7px] h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-[#0b0d12] ring-[1px] ring-[#5b6273] sm:top-[9px] md:top-[12px] md:h-[4px] md:w-[4px]" />

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-[#0b0d12] sm:rounded-[4px]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 80vw, 620px"
            className="object-cover object-top"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/0 to-white/[0.08]" />
        </div>
      </div>

      {/* Base / hinge */}
      <div className="relative mx-auto h-[9px] w-[100%] max-w-full rounded-b-[6px] bg-gradient-to-b from-[#565d6e] via-[#373c48] to-[#1e222a] shadow-[0_14px_26px_-10px_rgba(0,0,0,0.9)] sm:h-[11px] sm:w-[106%] sm:rounded-b-[8px] md:h-[13px]">
        <span className="absolute left-1/2 top-0 h-[3px] w-[13%] -translate-x-1/2 rounded-b-full bg-[#12151c] md:h-[4px]" />
      </div>
    </div>
  );
};

export default LaptopFrame;
