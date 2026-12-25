import gsap from "gsap";

const unlockScroll = () => {
  if (typeof document === "undefined") return;
  document.documentElement.style.overflowY = "auto";
  document.body.style.overflowY = "auto";
  document.body.style.overflow = "";
};

// Preloader Animation
export const preLoaderAnim = () => {
  const tl = gsap.timeline({
    onComplete: unlockScroll,
  });

  // Lock scroll while the intro plays
  document.body.style.overflowY = "hidden";

  // Kept to about 2 seconds in total: the page is hidden while this plays.
  // If you change it, also adjust INTRO_SECONDS in app/utils/intro.ts.
  tl.to(".texts-container", {
    duration: 0,
    opacity: 1,
  })
    .from(".texts-container span", {
      duration: 0.6,
      delay: 0.1,
      y: 70,
      skewY: 10,
      stagger: 0.12,
      ease: "Power3.easeOut",
    })
    .to(".texts-container span", {
      duration: 0.4,
      delay: 0.15,
      y: 70,
      skewY: -20,
      stagger: 0.06,
      ease: "Power3.easeOut",
    })
    .to(
      ".preloader",
      {
        duration: 0.6,
        height: "0vh",
        ease: "Power3.easeOut",
        onComplete: () => {
          unlockScroll();
          mobileLanding();
        },
      },
      "-=0.25"
    )
    .to(".preloader", {
      duration: 0,
      display: "none",
      onComplete: unlockScroll,
    });

  return tl;
};

export const mobileLanding = () => {
  if (typeof window === "undefined") return;
  if (window.innerWidth < 763) {
    gsap.from(".landing__main2", {
      duration: 1,
      delay: 0,
      opacity: 0,
      y: 80,
      ease: "expo.easeOut",
    });
  }
};
