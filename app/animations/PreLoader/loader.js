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

  tl.to(".texts-container", {
    duration: 0,
    opacity: 1,
    ease: "Power3.easeOut",
  })
    .from(".texts-container span", {
      duration: 1.5,
      delay: 1,
      y: 70,
      skewY: 10,
      stagger: 0.4,
      ease: "Power3.easeOut",
    })
    .to(".texts-container span", {
      duration: 1,
      y: 70,
      skewY: -20,
      stagger: 0.2,
      ease: "Power3.easeOut",
    })
    .to("body", {
      duration: 0.01,
      overflowY: "auto",
      ease: "power3.inOut",
    })
    .from(".sub", {
      duration: 1,
      opacity: 0,
      y: 80,
      ease: "expo.easeOut",
    })
    .to(
      ".preloader",
      {
        duration: 1.5,
        height: "0vh",
        ease: "Power3.easeOut",
        onComplete: () => {
          unlockScroll();
          mobileLanding();
        },
      },
      "-=2"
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
