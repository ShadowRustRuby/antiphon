// The piano's strings as a maker would set them out, and the note each gives (Phil, 9 December 2026: "a digital twin
// of a piano including generating the note based on the string tension, and the harmonics"). Nothing here holds a table
// of pitches to play: a string has a length, a thickness and a tension, and its note follows from those three
// (f = (1 / 2L) * sqrt(T / mu)). Steel is stiff, so each overtone runs a little sharper than a whole multiple of the
// first; how much is the string's inharmonicity (B), which also follows from its size and tension.
//
// What is made up, and said so: the lengths and thicknesses follow the shape of a concert grand's scale (two metres in
// the bass to five centimetres in the top, plain steel above the bass and copper-wound in it) without being any one
// maker's; how long each overtone rings is a simple rule fitted by ear and not measured from an instrument.
//
// A note has more than one string (one in the lowest bass, two above that, three for the rest), and no tuner sets them
// perfectly alike: a hair apart, they drift into step and out of it as the note rings, which is the slow shimmer inside
// a single piano note (Phil, 9 December 2026: "the sound comes in phase and out of phase during the ringing of the note").

/** the keys of a piano: 1 is the lowest A, 49 the A above middle C, 88 the top C */
export const KEYS = 88;
/** the lowest keys have copper-wound strings on their own bridge */
export const WOUND_TO = 20;
/** keys above this have no dampers on a real piano: their strings are always free to ring */
export const DAMPERS_TO = 68;

const STEEL = { density: 7850, youngs: 2.0e11 } as const;
/** copper wrap does not fill its ring solidly */
const COPPER = { density: 8960, fill: 0.9 } as const;
const NAMES = ['A', 'A♯', 'B', 'C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯'] as const;

export interface PianoString {
    readonly key: number;
    readonly name: string;
    /** the sounding length, metres */
    readonly length: number;
    /** the steel wire's thickness, metres */
    readonly core: number;
    /** the outside thickness over the copper winding, metres; 0 for a plain string */
    readonly wrap: number;
    /** how much a metre of it weighs, kilograms */
    readonly weight: number;
    /** how hard it is pulled, newtons */
    readonly tension: number;
    /** where along it the hammer lands, as a share of its length */
    readonly strike: number;
}

export interface Overtone {
    /** which overtone: 1 is the note itself */
    readonly n: number;
    readonly hertz: number;
    /** how fast it dies away, per second */
    readonly decay: number;
}

/** the pitch a tuner aims a key at: equal temperament from A = 440, with no stretching */
export const pitchOf = (key: number): number => 440 * 2 ** ((key - 49) / 12);
export const nameOf = (key: number): string => `${NAMES[(key - 1) % 12] ?? '?'}${Math.floor((key + 8) / 12)}`;
/** whether a key is one of the black ones */
export const isBlack = (key: number): boolean => (NAMES[(key - 1) % 12] ?? '').length > 1;

/** how stiff the string is against its own tension: the overtones go sharp by sqrt(1 + B n^2) */
export const stiffness = (s: Pick<PianoString, 'core' | 'tension' | 'length'>): number => (Math.PI ** 3 * STEEL.youngs * s.core ** 4) / (64 * s.tension * s.length ** 2);

/** the note a string gives if it bent freely: from its length, weight and tension alone */
export const idealHertz = (s: Pick<PianoString, 'length' | 'weight' | 'tension'>): number => Math.sqrt(s.tension / s.weight) / (2 * s.length);

/** the frequency of a string's nth overtone, stiffness included */
export const overtoneHertz = (s: PianoString, n: number): number => n * idealHertz(s) * Math.sqrt(1 + stiffness(s) * n * n);

function lengthOf(key: number): number {
    // the bass strings cross over on their own bridge, shorter than the scale would ask
    if (key <= WOUND_TO) return 2.01 - ((key - 1) * (2.01 - 1.45)) / (WOUND_TO - 1);
    return 0.052 * 1.88 ** ((KEYS - key) / 12);
}

/** the tension that brings a string of this length and weight to a pitch, its stiffness allowed for */
function tunedTension(length: number, weight: number, core: number, hertz: number): number {
    let tension = weight * (2 * length * hertz) ** 2;
    for (let i = 0; i < 4; i++) tension = (weight * (2 * length * hertz) ** 2) / (1 + stiffness({ core, tension, length }));
    return tension;
}

/** one key's string as the maker made it and the tuner left it */
export function stringOf(key: number): PianoString {
    const length = lengthOf(key);
    const hertz = pitchOf(key);
    const strike = key <= 50 ? 0.125 : 0.125 - ((key - 50) * 0.045) / (KEYS - 50);
    const steel = (d: number): number => (STEEL.density * Math.PI * d * d) / 4;
    if (key > WOUND_TO) {
        const core = (0.775 + ((KEYS - key) * 0.45) / (KEYS - WOUND_TO - 1)) / 1000;
        const weight = steel(core);
        return { key, name: nameOf(key), length, core, wrap: 0, weight, tension: tunedTension(length, weight, core, hertz), strike };
    }
    // a wound string: the maker chooses how hard it should pull and winds on copper until it weighs enough
    const core = (1.0 + ((WOUND_TO - key) * 0.5) / (WOUND_TO - 1)) / 1000;
    const pull = 950 + ((WOUND_TO - key) * 350) / (WOUND_TO - 1);
    const wanted = pull / (2 * length * hertz) ** 2;
    const wrap = Math.round(Math.sqrt(core * core + ((wanted - steel(core)) * 4) / (Math.PI * COPPER.density * COPPER.fill)) * 1e5) / 1e5;
    const weight = steel(core) + (COPPER.density * COPPER.fill * Math.PI * (wrap * wrap - core * core)) / 4;
    return { key, name: nameOf(key), length, core, wrap, weight, tension: tunedTension(length, weight, core, hertz), strike };
}

/** how many strings a key's hammer strikes */
export const unisons = (key: number): number => (key <= 8 ? 1 : key <= WOUND_TO ? 2 : 3);

/**
 * how far one of a note's strings sits from the note's true pitch, in hundredths of a semitone, when the tuner has
 * left the strings of each note about this far apart: the first is true, the second a little sharp, the third a little
 * flat, each note differing (the same every time, not by chance)
 */
export function astray(key: number, which: number, spread: number): number {
    if (which === 0) return 0;
    const share = 0.5 + (((key * 7919 + which * 104729) % 1000) / 1000);
    return (which === 1 ? 1 : -1) * spread * share;
}

/** the same string pulled a few hundredths of a semitone sharp or flat */
export const nudged = (s: PianoString, cents: number): PianoString => retensioned(s, 2 ** (cents / 600) - 1);

/** the same string with its tuning pin turned: the tension changed by a share (0.01 is one per cent tighter) */
export const retensioned = (s: PianoString, by: number): PianoString => ({ ...s, tension: s.tension * (1 + by) });

/** the overtones worth sounding: up to this many, and none above this pitch */
export const REACH = { overtones: 24, hertz: 10_000 } as const;

/** a string's overtones: where each sounds and how fast it dies (low strings and low overtones ring longest) */
export function overtonesOf(s: PianoString): Overtone[] {
    const body = 0.25 * 2 ** ((s.key - 49) / 20);
    const found: Overtone[] = [];
    for (let n = 1; n <= REACH.overtones; n++) {
        const hertz = overtoneHertz(s, n);
        if (hertz > REACH.hertz) break;
        // the higher an overtone, the faster it dies: about one a second faster for every thousand hertz, as measured on
        // the notes of a real grand (by the piano experiment's comparison tool)
        found.push({ n, hertz, decay: body + 1.0e-3 * hertz });
    }
    return found;
}

/**
 * how strongly a hammer blow sets each overtone going, 0 to 1 over them all. Two things shape it: where the hammer
 * lands (an overtone with a still point there is not woken at all, which is why a blow an eighth of the way along
 * leaves out the eighth), and how hard the felt is at that speed (a harder blow is a shorter one, and wakes more of
 * the high overtones)
 */
export function struck(s: PianoString, overtones: readonly Overtone[], hardness: number): number[] {
    const bright = (1200 + 6000 * Math.min(1, Math.max(0, hardness))) * 2 ** ((s.key - 49) / 36);
    const raw = overtones.map((o) => (Math.abs(Math.sin(o.n * Math.PI * s.strike)) / o.n) / (1 + (o.hertz / bright) ** 2));
    const most = Math.max(...raw, 1e-9);
    // a hard blow on a real grand is about five times as strong as a soft one (measured by the piano experiment's comparison tool)
    const blow = 0.18 + 0.82 * Math.min(1, Math.max(0, hardness));
    return raw.map((r) => (r / most) * blow);
}

/** every string of the piano, lowest first */
export const allStrings = (): PianoString[] => Array.from({ length: KEYS }, (_, i) => stringOf(i + 1));
