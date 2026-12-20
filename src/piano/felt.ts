// The piano as the two beings meet it (Phil, 9 December 2026: "I am curious to see how our Antiphon friends feel about
// it. Will they be able to see lots of notes on the piano. How will they percieve it?"). A being has no ears for
// sound itself: it is given what it senses in words and numbers. So the piano reaches it as an ear would have it,
// worked out from the same strings as the piano's own page (strings.ts, meeting.ts):
//   - a touch somewhere along it gives a note: how high, and how long it rings;
//   - two or three touched together also give how smoothly they sit, and any slow swell between them;
//   - a sound made near it sets its free strings ringing (the highest ones, which have no dampers), the more strongly
//     the truer the sound is to a string.
// Nothing is given in hertz, and nothing says how many places there are: a mind handed frequencies and "88 keys" would
// know it for a piano and bring everything it has read about music; these two are to find out what it is.
import { curve, meetings, roughness, type Sounding } from './meeting';
import { DAMPERS_TO, KEYS, overtonesOf, stringOf, struck } from './strings';

/** the most places that can be touched at once, and how near a sound must be to a string, in hundredths of a semitone, to set it ringing half as strongly */
export const PIANO = { together: 3, trueWithin: 12, faintest: 0.1, answers: 4 } as const;

export interface PianoNote {
    /** how high, 0 (the far left) to 1 (the far right), even by musical interval */
    readonly height: number;
    /** how long it rings before it has all but gone, seconds */
    readonly rings: number;
}

export interface Together {
    /** how smoothly the notes sit together: 1 as smooth as one note alone, 0 as harsh as two can be */
    readonly smooth: number;
    /** the slow swelling and fading between them, times a second, if there is one to hear */
    readonly swells?: number;
}

/** the string under a place along the piano, 0 to 1 */
export const keyAt = (place: number): number => 1 + Math.round(Math.min(1, Math.max(0, place)) * (KEYS - 1));
export const heightOf = (key: number): number => Math.round(((key - 1) / (KEYS - 1)) * 100) / 100;

const sounding = (key: number): Sounding[] => {
    const s = stringOf(key);
    const o = overtonesOf(s);
    const level = struck(s, o, 0.5);
    return o.map((x, i) => ({ n: x.n, hertz: x.hertz, level: level[i] ?? 0 }));
};

/** a string struck: how high it is and how long its note takes to fall to a tenth */
export function noteOf(key: number): PianoNote {
    const decay = overtonesOf(stringOf(key))[0]?.decay ?? 1;
    return { height: heightOf(key), rings: Math.round(Math.min(30, Math.LN10 / decay) * 10) / 10 };
}

const harshest = new Map<number, number>();
/** the harshest a note can be made to sound against another near it: what smoothness is measured against */
function worst(key: number): number {
    const had = harshest.get(key);
    if (had !== undefined) return had;
    const most = Math.max(...curve(sounding(key), 400, 10).map((p) => p.rough), 1e-9);
    harshest.set(key, most);
    return most;
}

/** how two or three strings struck together sit: every pair's harshness against the harshest that pair's lower note can make, and the strongest slow swell */
export function togetherOf(keys: readonly number[]): Together | null {
    const sorted = [...new Set(keys)].sort((a, b) => a - b);
    if (sorted.length < 2) return null;
    const smooths: number[] = [];
    let swell: { beats: number; weight: number } | null = null;
    for (let i = 0; i < sorted.length; i++) {
        for (let j = i + 1; j < sorted.length; j++) {
            const [a, b] = [sounding(sorted[i] ?? 1), sounding(sorted[j] ?? 1)];
            smooths.push(1 - Math.min(1, roughness(a, b) / worst(sorted[i] ?? 1)));
            const slow = meetings(a, b).find((m) => m.kind === 'beating' && m.weight >= 0.03);
            if (slow && (!swell || slow.weight > swell.weight)) swell = slow;
        }
    }
    const smooth = Math.round((smooths.reduce((s, v) => s + v, 0) / smooths.length) * 100) / 100;
    return swell ? { smooth, swells: Math.round(swell.beats * 10) / 10 } : { smooth };
}

/**
 * which strings a sound made near the piano sets ringing, and how strongly (0 to 1). Only the strings with no dampers
 * can answer: the highest ones. A real string answers only a sound within a hair of one of its own overtones; here it
 * answers a little to a sound some way off and more the truer the sound, so that there is something to find by ear
 */
export function answerTo(tones: readonly { readonly hertz: number; readonly level: number }[]): { key: number; strength: number }[] {
    const found: { key: number; strength: number }[] = [];
    for (let key = DAMPERS_TO + 1; key <= KEYS; key++) {
        let strength = 0;
        for (const o of overtonesOf(stringOf(key)).slice(0, 3)) {
            for (const t of tones) {
                const off = 1200 * Math.log2(t.hertz / o.hertz);
                strength += (t.level / o.n) / (1 + (off / PIANO.trueWithin) ** 2);
            }
        }
        if (strength >= PIANO.faintest) found.push({ key, strength: Math.round(Math.min(1, strength) * 100) / 100 });
    }
    return found.sort((p, q) => q.strength - p.strength).slice(0, PIANO.answers);
}
