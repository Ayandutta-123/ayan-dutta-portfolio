// Remembers, until the page is reloaded, that the visitor is already on the
// site, so coming back to Home does not replay the long intro.
let seen = false;

export const introSeen = () => seen;
export const markIntroSeen = () => {
  seen = true;
};
