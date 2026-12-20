// What happens when two notes sound together, worked out from their overtones (Phil, 9 December 2026: "when a second
// note plays and the harmonics either interpolate or destroy"). Two overtones at the very same pitch add to one
// stronger tone. Two that are close but not the same drift in and out of step: now adding, now cancelling, so the
// sound swells and fades so many times a second (their difference in hertz). Slow, that is a gentle wave; faster, the
// ear hears a harsh buzz; further apart still, it hears two separate tones and the harshness goes. How harsh a pair is
// follows the measurements of Plomp and Levelt (1965) as fitted by Sethares (1993).

export interface Sounding {
    readonly hertz: number;
    /** how strong, 0 to 1 */
    readonly level: number;
    readonly n: number;
}

export type Kind = 'together' | 'beating' | 'rough';

export interface Meeting {
    /** which overtone of the first note, and which of the second */
    readonly a: number;
    readonly b: number;
    readonly hertz: number;
    /** how many times a second the pair swells and fades */
    readonly beats: number;
    readonly kind: Kind;
    /** how much this pair matters: the weaker of the two levels */
    readonly weight: number;
}

/** beats slower than this are heard as one steady tone; up to the second, as a wave in the sound */
export const HEARD = { steady: 0.4, wave: 16 } as const;

/** the gap, in hertz, at which two tones near this pitch grate the most */
export const worstGap = (hertz: number): number => 0.021 * hertz + 19;

/** how harshly two tones grate, 0 upward: none in unison, most at the worst gap, fading as they part */
export function harshness(a: Sounding, b: Sounding): number {
    const gap = Math.abs(a.hertz - b.hertz);
    const x = (0.24 * gap) / worstGap(Math.min(a.hertz, b.hertz));
    return Math.min(a.level, b.level) * (Math.exp(-3.5 * x) - Math.exp(-5.75 * x)) * 5.5;
}

/** how harsh two notes are together: every overtone of one against every overtone of the other */
export function roughness(a: readonly Sounding[], b: readonly Sounding[]): number {
    let sum = 0;
    for (const x of a) for (const y of b) sum += harshness(x, y);
    return sum;
}

/** the pairs of overtones, one from each note, that come near enough to each other to matter; the weightiest first */
export function meetings(a: readonly Sounding[], b: readonly Sounding[]): Meeting[] {
    const found: Meeting[] = [];
    for (const x of a) {
        for (const y of b) {
            const beats = Math.abs(x.hertz - y.hertz);
            if (beats > 2.2 * worstGap(Math.min(x.hertz, y.hertz))) continue;
            const weight = Math.min(x.level, y.level);
            if (weight < 0.004) continue;
            const kind: Kind = beats < HEARD.steady ? 'together' : beats < HEARD.wave ? 'beating' : 'rough';
            found.push({ a: x.n, b: y.n, hertz: (x.hertz + y.hertz) / 2, beats, kind, weight });
        }
    }
    return found.sort((p, q) => q.weight - p.weight);
}

/**
 * how harsh a note is against a copy of itself moved up, for every step from unison to past the octave: the valleys
 * are the intervals that sit sweetly. Steps are in hundredths of a semitone
 */
export function curve(note: readonly Sounding[], upTo = 1400, step = 5): { cents: number; rough: number }[] {
    const out: { cents: number; rough: number }[] = [];
    for (let cents = 0; cents <= upTo; cents += step) {
        const ratio = 2 ** (cents / 1200);
        out.push({ cents, rough: roughness(note, note.map((s) => ({ ...s, hertz: s.hertz * ratio }))) });
    }
    return out;
}
