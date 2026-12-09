export { metadata, viewport } from "next-sanity/studio";

/**
 * Studio-only chrome. Do not import portfolio globals/fonts here —
 * they conflict with @sanity/ui's ThemeProvider (theme.sanity.v2 crash).
 */
export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      data-studio-root
      style={{
        height: "100vh",
        maxHeight: "100dvh",
        overflow: "auto",
        overscrollBehavior: "none",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {children}
    </div>
  );
}
