"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import useBlobity from "blobity/lib/react/useBlobity";
import NavBar from "../navbar/NavBar";
import { ThemeProvider, useTheme } from "../theme/ThemeProvider";
import { initialBlobityOptions } from "../utils/BlobityConfig";
import { markIntroSeen } from "../utils/intro";

/** Cursor, theme and menu shared by every page, kept alive between pages. */
function Shell({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  const pathname = usePathname();
  const blobityInstance = useBlobity(initialBlobityOptions);

  useEffect(() => {
    if (!blobityInstance.current) return;

    const isTouchOnly = window.matchMedia("(hover: none)").matches;
    if (isTouchOnly) {
      blobityInstance.current.destroy();
      // Forget the destroyed instance: updating it later crashes the page
      blobityInstance.current = null;
      return;
    }

    // @ts-ignore for debugging purposes or playing around
    window.blobity = blobityInstance.current;
  }, [blobityInstance]);

  useEffect(() => {
    const blobity = blobityInstance.current as
      | { updateOptions?: (o: Record<string, unknown>) => void }
      | null;
    if (!blobity?.updateOptions) return;

    if (theme === "dark") {
      blobity.updateOptions({
        color: "#e4ded7",
        dotColor: "#0e1016",
        fontColor: "#0e1016",
        invert: true,
        opacity: 1,
      });
    } else {
      // Solid black highlights break light UI — keep a soft tint instead
      blobity.updateOptions({
        color: "#0e1016",
        dotColor: "#0e1016",
        fontColor: "#0e1016",
        invert: false,
        opacity: 0.08,
      });
    }
  }, [theme, blobityInstance]);

  useEffect(() => {
    if (pathname !== "/") markIntroSeen();
    // The hovered link is gone after a page change, so let go of it
    blobityInstance.current?.reset();
  }, [pathname, blobityInstance]);

  return (
    <>
      <NavBar />
      {children}
    </>
  );
}

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <Shell>{children}</Shell>
    </ThemeProvider>
  );
}
