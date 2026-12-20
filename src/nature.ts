// What things are, in themselves (Phil, 6 December 2026: "we should have warm and cold as concepts as well (these things
// are inherent) ... maybe things are defined by their most dominant (but our beings only have limited senses)"; and of
// the plan here, "it forms a foundation for observational commonality"). Every thing has a nature: how warm or cold it
// is, how wet or dry, how loud or quiet, how bright or dim, how living or lifeless. These are its own, whoever is near
// and whatever anyone says. A thing is defined by the two it has most strongly, and those two are its "I am".
//
// A being does not simply know a thing's nature. It finds it by its senses, which are the same for both beings and each
// have a reach (world.ts, SENSES): warmth and wetness are felt, only from right beside a thing; loudness and the I am
// are heard, from a few steps; colour, shape, brightness and whether it lives are seen, only with eyes open. Nothing
// here draws or decides what a being is shown.
import type { Note, VoiceName } from './voice';

const VOICE_NAMES: readonly VoiceName[] = ['dove', 'first', 'second'];

//==== the natures

export const TRAITS = ['warmth', 'wetness', 'loudness', 'brightness', 'life'] as const;
export type Trait = (typeof TRAITS)[number];
/** each trait's two ends: what a thing is called when it has much of it, and when it has little */
export const POLES: Readonly<Record<Trait, readonly [string, string]>> = {
    warmth: ['warm', 'cold'], wetness: ['wet', 'dry'], loudness: ['loud', 'quiet'], brightness: ['bright', 'dim'], life: ['living', 'lifeless'],
};
export const POLE_NAMES: readonly string[] = TRAITS.flatMap((t) => POLES[t]);
export type Nature = Readonly<Record<Trait, number>>;

/** what each kind of thing is like, each trait from -1 (its low end) to 1 (its high end); what is not said is in between */
const KINDS: Readonly<Record<string, Partial<Record<Trait, number>>>> = {
    // (each kind's two strongest stand well clear of its third, so that no one thing of a kind is defined differently
    // from another by the little that is its own)
    lantern: { brightness: 0.9, warmth: 0.65, life: -0.3 },
    shell: { life: -0.85, wetness: -0.6, loudness: -0.3, warmth: -0.3 },
    bell: { loudness: 0.85, life: -0.8, warmth: -0.4, brightness: 0.3 },
    fern: { life: 0.9, wetness: 0.55, loudness: -0.3 },
    stone: { life: -0.9, warmth: -0.85, loudness: -0.4, wetness: -0.4 },
    feather: { loudness: -0.8, wetness: -0.75, warmth: 0.3 },
    pear: { wetness: 0.8, life: 0.7, loudness: -0.3 },
    ribbon: { wetness: -0.8, brightness: 0.7, life: -0.4, loudness: -0.4 },
    key: { life: -0.9, warmth: -0.7, brightness: 0.35 },
    cup: { life: -0.8, wetness: 0.75, warmth: -0.3 },
    moth: { life: 0.85, brightness: -0.65, loudness: -0.3, warmth: 0.3 },
    rose: { life: 0.9, brightness: 0.6, wetness: 0.2 },
    // the music room's things (world.ts, ROOM): each as it is at rest and as it is when woken by a word
    door: { life: -0.8, loudness: -0.75 },
    hearth: { warmth: -0.6, brightness: -0.7, life: -0.3 },
    fire: { warmth: 0.95, brightness: 0.8, loudness: 0.3 },
    glass: { brightness: -0.75, warmth: -0.6, life: -0.3 },
    lamp: { brightness: 0.9, warmth: 0.6, life: -0.2 },
    turntable: { loudness: -0.8, life: -0.75 },
    music: { loudness: 0.9, life: 0.6, warmth: 0.3 },
    piano: { life: -0.8, loudness: -0.6, warmth: 0.2 },
    // a picture on the wall: it has no sound and takes none (world.ts, SILENT), and little nature to feel
    picture: {},
    // the garden's own great things (world.ts, FIXTURES)
    pool: { wetness: 1, warmth: -0.65, loudness: 0.35, life: -0.2 },
    hive: { loudness: 0.85, warmth: 0.7, life: 0.45 },
    glasshouse: { warmth: 0.85, brightness: 0.7, wetness: 0.4 },
    tree: { life: 1, brightness: -0.6, wetness: 0.2, loudness: -0.2 },
};

/** a steady scramble of some words into a number from 0 up to 1 */
function scramble(words: string): number {
    let h = 2166136261;
    for (const ch of words) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    return (h >>> 8) / 16777216;
}

/** a thing's nature: its kind's, each trait a little its own (two stones are not quite alike); a kind nobody listed has a nature worked out from its name */
export function natureOf(thing: { readonly id: string; readonly kind: string }): Nature {
    const kind = KINDS[thing.kind];
    const one = (trait: Trait): number => {
        const base = kind ? (kind[trait] ?? 0) : scramble(`${thing.kind}/${trait}`) * 2 - 1;
        return Math.round(Math.min(1, Math.max(-1, base + (scramble(`${thing.id}/${trait}`) - 0.5) * 0.2)) * 100) / 100;
    };
    return { warmth: one('warmth'), wetness: one('wetness'), loudness: one('loudness'), brightness: one('brightness'), life: one('life') };
}

/** the end of a trait a thing is at, if it is far enough from the middle to be called anything */
export const MARKED = 0.35;
export const poleOf = (trait: Trait, value: number): string | null => (value >= MARKED ? POLES[trait][0] : value <= -MARKED ? POLES[trait][1] : null);

/** what a thing is defined by: the two traits it has most strongly, as their ends ("warm", "loud"), the stronger first */
export function dominant(thing: { readonly id: string; readonly kind: string }): [string, string] {
    const nature = natureOf(thing);
    const [first, second] = [...TRAITS].sort((p, q) => Math.abs(nature[q]) - Math.abs(nature[p]));
    const end = (trait: Trait | undefined): string => (trait ? POLES[trait][nature[trait] >= 0 ? 0 : 1] : 'quiet');
    return [end(first), end(second)];
}

//==== form

/**
 * a thing's form, in bare measures from 0 to 1: how tall, how wide, how rounded (0 is all edges and corners), and
 * whether it is hollow. A being is given these numbers when it sees or touches a thing, and nothing else about its
 * shape: no word for any of it. Whether "tall" is worth a sound is for the two of them to find (Phil, 6 December
 * 2026, when Jerry offered to hand them shape words: "or will they discover it")
 */
export interface Form {
    readonly tall: number;
    readonly wide: number;
    readonly round: number;
    readonly hollow: number;
}
const FORMS: Readonly<Record<string, readonly [number, number, number, number]>> = {
    lantern: [0.5, 0.3, 0.55, 1], shell: [0.12, 0.4, 0.8, 1], bell: [0.45, 0.4, 0.8, 1], fern: [0.72, 0.5, 0.18, 0], stone: [0.18, 0.4, 0.72, 0], feather: [0.78, 0.1, 0.2, 0],
    pear: [0.4, 0.35, 0.9, 0], ribbon: [0.3, 0.5, 0.45, 0], key: [0.12, 0.2, 0.25, 0], cup: [0.3, 0.3, 0.8, 1], moth: [0.1, 0.55, 0.2, 0], rose: [0.3, 0.3, 0.85, 0],
    pool: [0.04, 0.9, 0.9, 1], hive: [0.55, 0.5, 0.2, 1], glasshouse: [0.8, 0.9, 0.1, 1], tree: [0.95, 0.8, 0.72, 0],
    door: [0.9, 0.4, 0.1, 1], hearth: [0.55, 0.8, 0.15, 1], fire: [0.55, 0.8, 0.15, 1], glass: [0.42, 0.14, 0.85, 1], lamp: [0.42, 0.14, 0.85, 1],
    turntable: [0.35, 0.5, 0.2, 0], music: [0.35, 0.5, 0.2, 0], piano: [0.62, 0.9, 0.1, 0], picture: [0.45, 0.6, 0.04, 0],
};
/** a thing's form: its kind's, a little its own; a kind nobody listed has a form worked out from its name */
export function formOf(thing: { readonly id: string; readonly kind: string }): Form {
    const kind = FORMS[thing.kind];
    const one = (k: number, name: string): number => Math.round(Math.min(1, Math.max(0, (kind ? (kind[k] ?? 0) : scramble(`${thing.kind}/form/${name}`)) + (scramble(`${thing.id}/form/${name}`) - 0.5) * 0.08)) * 100) / 100;
    return { tall: one(0, 'tall'), wide: one(1, 'wide'), round: one(2, 'round'), hollow: kind ? (kind[3] ?? 0) : Math.round(scramble(`${thing.kind}/form/hollow`)) };
}
/**
 * what a made-up sound could come to mean about form: the ends of each measure. These names are the garden's and the
 * watcher's only; the beings never see them
 */
const FORM_ENDS: Readonly<Record<string, (form: Form) => boolean>> = {
    tall: (f) => f.tall >= 0.62, low: (f) => f.tall <= 0.22, wide: (f) => f.wide >= 0.62, slender: (f) => f.wide <= 0.22,
    round: (f) => f.round >= 0.62, angular: (f) => f.round <= 0.27, hollow: (f) => f.hollow >= 0.5,
};

/** everything that is so of a thing, as keys: the marked ends of its traits, the ends of its form, and its colour */
export function meanings(thing: { readonly id: string; readonly kind: string; readonly colour: string }): string[] {
    const [nature, form] = [natureOf(thing), formOf(thing)];
    return [
        ...TRAITS.flatMap((trait) => { const pole = poleOf(trait, nature[trait]); return pole ? [`is:${pole}`] : []; }),
        ...Object.entries(FORM_ENDS).flatMap(([name, so]) => (so(form) ? [`form:${name}`] : [])),
        `colour:${thing.colour}`,
    ];
}

/** whether a thing has an attribute: an end of a trait ("is:warm"), an end of its form ("form:tall"), or its colour or kind ("colour:rose", "kind:stone") */
export function has(thing: { readonly id: string; readonly kind: string; readonly colour: string }, key: string): boolean {
    if (key === `colour:${thing.colour}` || key === `kind:${thing.kind}`) return true;
    if (key.startsWith('form:')) return FORM_ENDS[key.slice(5)]?.(formOf(thing)) ?? false;
    if (!key.startsWith('is:')) return false;
    const nature = natureOf(thing);
    return TRAITS.some((trait) => poleOf(trait, nature[trait]) === key.slice(3));
}

//==== the tones

/** an attribute's own tone, always the same: a voice and a pitch worked out from its name */
export function toneOf(key: string): Note {
    const h = Math.floor(scramble(key) * 16777216);
    return { voice: VOICE_NAMES[h % VOICE_NAMES.length] ?? 'dove', pitch: Math.round((0.06 + ((h >>> 8) % 1000) / 1000 * 0.88) * 100) / 100, length: 0.4, slide: 0 };
}

/** a thing's I am: the tones of the two attributes it is defined by */
export const iamOf = (thing: { readonly id: string; readonly kind: string }): Note[] => dominant(thing).map((pole) => toneOf(`is:${pole}`));
