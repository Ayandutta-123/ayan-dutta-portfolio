"use client";
import Link from "next/link";
import ThemeToggle from "../theme/ThemeToggle";

const NavBar = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    const href = e.currentTarget.href;
    const targetId = href.replace(/.*\#/, "");
    const elem = document.getElementById(targetId);
    elem?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-50 flex w-[min(320px,calc(100vw-1.25rem))] -translate-x-1/2 items-center justify-center gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--nav)] px-1 py-1 text-[var(--text)] backdrop-blur-md sm:w-[380px] sm:gap-1 md:p-2 lg:w-[400px]">
      <Link
        href="#home"
        data-no-blobity
        data-blobity-magnetic="false"
        onClick={handleScroll}
        aria-label="Scroll to Home Section"
      >
        <h4 className="rounded px-1.5 py-2 text-[11px] sm:px-4 sm:text-[14px] md:px-4 md:py-1">
          Home
        </h4>
      </Link>
      <Link
        href="#about"
        data-no-blobity
        data-blobity-magnetic="false"
        onClick={handleScroll}
        aria-label="Scroll to About Section"
      >
        <h4 className="rounded px-1.5 py-2 text-[11px] sm:px-4 sm:text-[14px] md:px-4 md:py-1">
          About
        </h4>
      </Link>
      <Link
        href="#work"
        data-no-blobity
        data-blobity-magnetic="false"
        onClick={handleScroll}
        aria-label="Scroll to Work Section"
      >
        <h4 className="rounded px-1.5 py-2 text-[11px] sm:px-4 sm:text-[14px] md:px-4 md:py-1">
          Work
        </h4>
      </Link>
      <Link
        href="#contact"
        data-no-blobity
        data-blobity-magnetic="false"
        onClick={handleScroll}
        aria-label="Scroll to Contact Section"
      >
        <h4 className="rounded px-1.5 py-2 text-[11px] sm:px-4 sm:text-[14px] md:px-4 md:py-1">
          Contact
        </h4>
      </Link>
      <ThemeToggle />
    </nav>
  );
};

export default NavBar;
