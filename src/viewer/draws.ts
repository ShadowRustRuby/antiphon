// Whether this browser can draw the pictures at all, and, where it cannot, the true reason said plainly.
// (13 December 2026: someone on a phone was told only "no WebGL", which did not tell them what to do about it.)

const offers = (kind: 'webgl2' | 'webgl'): boolean => {
    try { return document.createElement('canvas').getContext(kind) !== null; } catch { return false; }
};

/** why a picture could not be made, in words its reader can act on */
export function why(failed: unknown): string {
    if (offers('webgl2')) return `This picture could not be drawn here (${failed instanceof Error ? failed.message : 'the reason was not given'}).`;
    if (offers('webgl')) return 'This picture needs WebGL 2, and this browser offers only the older WebGL 1. A browser brought up to date, on a phone from about 2018 on, will show it.';
    return 'This picture needs WebGL, which this browser has switched off. Three things commonly do that: a browser inside another app (open the page in Chrome or Safari itself), hardware acceleration turned off in the browser’s settings, and Lockdown Mode on an iPhone.';
}
