// Remembers, until the page is reloaded, that the visitor is already on the
// site, so coming back to Home does not replay the long intro.
let seen = false;

/** When the intro starts to lift and the home page animations begin. */
export const INTRO_SECONDS = 1.4;

export const introSeen = () => seen;
export const markIntroSeen = () => {
  seen = true;
};
