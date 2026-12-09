"use client";
import { useEffect } from "react";
import { preLoaderAnim } from "./loader";
import "./preloader.css";

const PreLoader = () => {
  useEffect(() => {
    const tl = preLoaderAnim();

    // Safety net: never leave the page stuck non-scrollable
    const failSafe = window.setTimeout(() => {
      document.documentElement.style.overflowY = "auto";
      document.body.style.overflowY = "auto";
      const el = document.querySelector(".preloader") as HTMLElement | null;
      if (el) {
        el.style.display = "none";
        el.style.height = "0px";
      }
    }, 7000);

    return () => {
      window.clearTimeout(failSafe);
      tl?.kill?.();
      document.documentElement.style.overflowY = "auto";
      document.body.style.overflowY = "auto";
    };
  }, []);

  return (
    <div className="preloader gap-[5px] overflow-hidden text-[14px] sm:gap-[10px] sm:text-[16px] md:text-[18px] lg:text-[20px]">
      <div className="texts-container w-500 flex h-60 items-center justify-center gap-[5px] overflow-hidden text-[14px] font-extrabold text-[var(--text)] opacity-0 sm:gap-[10px] sm:text-[16px] md:text-[18px] lg:text-[20px]">
        <span>Marketer,</span>
        <span>Automator,</span>
        <span>Builder.</span>
        <div className="sub hidden"></div>
      </div>
    </div>
  );
};

export default PreLoader;
