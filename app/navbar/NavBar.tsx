"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "../theme/ThemeToggle";

const links = [
  { id: "home", label: "Home" },
  { label: "About", page: "/about" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const NavBar = () => {
  const onHome = usePathname() === "/";

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    id?: string
  ) => {
    // Pages open normally, and so do sections when we are not on Home
    if (!id || !onHome) return;
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-50 flex w-[min(320px,calc(100vw-1.25rem))] -translate-x-1/2 items-center justify-center gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--nav)] px-1 py-1 text-[var(--text)] backdrop-blur-md sm:w-[380px] sm:gap-1 md:p-2 lg:w-[400px]">
      {links.map(({ id, label, page }) => (
        <Link
          key={label}
          href={page || (onHome ? `#${id}` : `/#${id}`)}
          data-no-blobity
          data-blobity-magnetic="false"
          onClick={(e) => handleScroll(e, id)}
          aria-label={
            id && onHome ? `Scroll to ${label} Section` : `Go to ${label}`
          }
        >
          <h4 className="rounded px-1.5 py-2 text-[11px] sm:px-4 sm:text-[14px] md:px-4 md:py-1">
            {label}
          </h4>
        </Link>
      ))}
      <ThemeToggle />
    </nav>
  );
};

export default NavBar;
