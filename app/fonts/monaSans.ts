import localFont from "next/font/local";

// Every file listed here is downloaded by every visitor, so list only the
// weights the site uses. All headings use 800 (font-extrabold).
export const monaSans = localFont({
  src: [
    {
      path: "./Mona-Sans-ExtraBoldNarrow.woff2",
      weight: "800",
      style: "normal",
    },
  ],
});
