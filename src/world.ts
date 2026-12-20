// The garden and what happens in it. Two beings of light share a walled garden of things. They cannot pass words: each
// can only sing on its three voices (voice.ts), and the other hears it blurred (hearing.ts).
//
// The garden's puzzle is to name everything in it (Phil, 6 December 2026: "the puzzle here is naming everything in the
// garden"; "they are like creatures in the garden of eden defining ... Words (or noises in this case) have power").
// Every thing has a nature of its own (nature.ts) and is defined by its two strongest attributes. A being beside a thing
// may state an attribute with a short phrase; when both beings have each said an attribute often enough, alike, the
// sound has become its word, and whatever has that attribute answers whenever the word is sung. A thing whose two
// defining attributes both have words is solid. When every thing is solid, the door of the house opens.
//
// The beings have the same three senses, each with its reach (SENSES): they feel what is beside them, hear what is
// near, and see only when they open their eyes. Nothing tells either what a sound means: only their agreeing does.
//
// Everything that happens is an event, and the world is only what its events add up to (apply). Events record what
// came of every chance (how a phrase was heard), so a saved run plays back exactly, with no dice. Runs made while the
// garden still played a guessing game (a seer and a reacher, rounds, blooms) are still played back: their events are
// still understood here, though no longer made.
import { hear, hearing, seeded, type Heard } from './hearing';
import { formOf, meanings, type Form, dominant, has, iamOf, natureOf, POLE_NAMES, type Nature } from './nature';
import recorded from './scenery/sounds.json';
import { answerTo, heightOf, keyAt, noteOf, PIANO, togetherOf, type PianoNote, type Together } from './piano/felt';
import { hertz, readPhrase, VOICES, type Note, type VoiceName } from './voice';

export { iamOf, toneOf } from './nature';

//==== what there is

export const BEINGS = ['a', 'b'] as const;
export type BeingId = (typeof BEINGS)[number];
export const other = (who: BeingId): BeingId => (who === 'a' ? 'b' : 'a');

/**
 * the places there are: the garden, and the first room of the house, the music room (Phil, 6 December 2026: "fancy
 * doing some fun things with the house to allow them to interact? Everything in the house needs properties and
 * interaction capabilities ... They will have to enter and exit rooms"). Each has its own steps, its middle at 0, 0
 */
export const PLACES = { garden: { wide: 16, long: 48 }, music: { wide: 21, long: 16 } } as const;
export type Place = keyof typeof PLACES;

export interface Thing {
    readonly id: string;
    /** where it is: the garden, unless said */
    readonly place?: Place;
    readonly kind: string;
    readonly colour: string;
    readonly x: number;
    readonly z: number;
    /** who made it by thinking of it, if a being did */
    readonly madeBy?: BeingId;
    /** one of the garden's own great things (the pool, the hive, the glasshouse, a tree): it stands where the garden has it */
    readonly fixed?: true;
    /** what a picture shows (PICTURES) */
    readonly shows?: string;
}

export interface Being {
    /** the colour it glows: pale when at rest; a chosen colour only while it has the glow to hold it */
    readonly colour: string;
    /** what it has gathered, how many more of its own turns its chosen colour will last, and the most it can hold (which grows only by spending) */
    readonly energy: number;
    readonly glowLeft: number;
    readonly holds: number;
    /** its eyes: opened on such a turn, looking towards such a place; what it saw reaches it at its next turn */
    readonly looked?: { readonly turn: number; readonly x: number; readonly z: number; readonly shown: boolean };
    readonly x: number;
    readonly z: number;
    /** where it is: the garden, unless said */
    readonly place?: Place;
    /** its own private name for each thing, by the thing's id */
    readonly names: Readonly<Record<string, string>>;
    /** what it has heard since its last turn, and what the garden has to tell it of its own doings */
    readonly heard: readonly Heard[];
    readonly news: readonly string[];
    /** the last thing it was seen to do, and when: what the other sees of it if it is looking (touching a thing and where, singing, looking somewhere) */
    readonly did?: { readonly turn: number; readonly deed: 'touched' | 'sang' | 'looked'; readonly thing?: string; readonly at?: readonly number[]; readonly x?: number; readonly z?: number };
    /** for how many of its turns in a row it has held all it can and spent none of it (none, in runs from before this was felt) */
    readonly fullFor?: number;
    /** how many ways it has been rewarded for keeping (run.ts): each lets it hold one more */
    readonly waysRewarded?: number;
    /** what it has heard of the piano since its last turn (nothing, in runs from before the piano could sound) */
    readonly piano?: readonly PianoHeard[];
}
/**
 * the piano as a being hears it (piano/felt.ts): notes struck by a touch, its own or the other's, with how they sit
 * together; or strings set ringing by a sound made near it, with how strongly each rings
 */
export interface PianoHeard {
    readonly by: 'you' | 'the other' | 'a sound near it';
    readonly notes: readonly (PianoNote & { readonly strength?: number })[];
    readonly together?: Together;
}

/** a sounding lamp: it answers to one part of one voice's reach, lighting for a few turns when a note is sung there */
export interface Lamp {
    readonly id: string;
    readonly voice: VoiceName;
    readonly low: number;
    readonly high: number;
    readonly x: number;
    readonly z: number;
    /** it is lit until this turn; and which beings have ever lit it */
    readonly litUntil: number;
    readonly litBy: readonly BeingId[];
}

/** what one being has said of an attribute, and how often alike */
export interface Said {
    readonly phrase: readonly Note[];
    readonly times: number;
}
/** a sound a being has made up and said beside things, without saying what it means */
export interface Coined {
    readonly phrase: readonly Note[];
    /** the things it has been said beside, each once */
    readonly things: readonly string[];
}
export interface Word {
    readonly a?: Said;
    readonly b?: Said;
    /** the phrase both came to, once they have */
    readonly agreed?: readonly Note[];
}

/** the round of the old guessing game: kept so runs made then still play back */
export interface Round {
    readonly number: number;
    readonly seer: BeingId;
    readonly truth: string;
    readonly candidates: readonly string[];
}

export interface World {
    readonly turn: number;
    readonly things: readonly Thing[];
    readonly beings: Readonly<Record<BeingId, Being>>;
    readonly lamps: readonly Lamp[];
    /** how loud the garden's own sounds are to the beings, 0 (a silent garden) to 1: Phil's to set */
    readonly ambient: number;
    /** what has been said of each attribute ("is:warm", "colour:rose", "kind:stone") and of each being ("being:a"), and what is agreed */
    readonly words: Readonly<Record<string, Word>>;
    /** the sounds each has made up (none, in runs from before they could) */
    readonly coined?: Readonly<Record<BeingId, readonly Coined[]>>;
    /** what is answering to a word just sung (a thing's id, or a being's key), and until which turn */
    readonly answering: Readonly<Record<string, number>>;
    /** what is resonating to a statement just made (a thing's id): how strongly, 0 to 1, and until which turn (none, in runs from before things could) */
    readonly resonating?: Readonly<Record<string, { readonly strength: number; readonly until: number }>>;
    /**
     * whether the run is being lived without turns (live.ts): time passes in beats, both beings sense each beat at
     * its start and may both act within it. What a being has heard and been told is then cleared when it has sensed
     * it (`sensed`), not when its turn ends, so that what the other does in the same beat is not lost to it
     */
    readonly live?: boolean;
    /** which record is on the turntable (RECORDS): the first one, unless it has been changed */
    readonly record?: RecordName;
    /** whether everything has been named, and so the house's door is open */
    readonly houseOpen: boolean;
    /** the old guessing game's state, for runs made then */
    readonly round: Round;
    readonly blooms: number;
    readonly misses: number;
    readonly streak: number;
}

//==== the garden's measures

/**
 * the garden is the Workplace's walled garden (src/scenery), 6 metres by 18: this many steps across (x) and along (z),
 * its middle at 0, 0, three eighths of a metre to a step; how far a being moves at once; and the most things beings may make
 */
export const GARDEN = { wide: 16, long: 48, stride: 6, made: 40 } as const;
/**
 * the senses, the same for both beings (Phil: "does one have different senses to the other? if so they should not"):
 * a being feels what is within \`feel\` steps, hears a thing's own sound within \`hear\`, hears a loud thing from further
 * the louder it is, and with its eyes open sees what is within \`see\` steps and within \`wide\` degrees of where it looks
 */
export const SENSES = { feel: 2, hear: 5, loudFrom: 0.5, loudCarries: 14, see: 16, wide: 60 } as const;
/**
 * glowing a colour takes something out of a being (Phil: "the glow requires energy and that gathers over time (like
 * humans emotions have a psychological cost)"). It begins with a little, "as all life does", gathers one each turn up
 * to what it can hold, and "only through energy use can the energy storage capacity increase": each spending adds a
 * share of what was spent to what it can hold. A colour costs \`cost\`, lasts \`lasts\` of its turns, then fades to pale
 */
/**
 * what is gathered and never spent weighs on a being (Phil, 11 December 2026: "can you make it that they feel a bit
 * 'bloated' when they have not used their energy and it is full?"). Once it has held all it can for `after` of its
 * turns without spending any, it begins to feel bloated, more so each turn until `most` turns on. Spending anything
 * (a glow, opening its eyes) eases it at once. It is a feeling only: nothing is taken from it
 */
export const BLOAT = { after: 3, most: 12 } as const;
export const bloatOf = (being: Being): number => Math.round(Math.min(1, Math.max(0, ((being.fullFor ?? 0) - BLOAT.after) / (BLOAT.most - BLOAT.after))) * 100) / 100;
export const GLOW = { rest: 'pale', begins: 2, holds: 5, most: 20, grows: 0.2, cost: 5, lasts: 2 } as const;
/**
 * a way written down lets a being hold more (Phil, 9 December 2026: "we need to boost their energy capacity a level
 * when they 'Write Down Their Ways'"): one more for each way it keeps, counted by the most ways it has ever held at
 * once, so that writing the same way again and again earns nothing
 */
export const WAY_GIFT = 1;
/** opening its eyes costs a being little (Phil: "their ability to 'see' is low power usage") */
export const EYES = { cost: 1 } as const;
/** how many parts each voice's reach is cut into (a lamp to each), how long a lamp stays lit, and its gift on a first lighting */
export const LAMPS = { parts: 4, lasts: 4, gift: 1 } as const;
/** the garden's own sounds as the beings hear them: gentle at first, fading with distance, a few seconds at a time */
export const AMBIENT = { begins: 0.4, halves: 8, faintest: 0.06, seconds: 3, most: 8 } as const;
/** a word's longest phrase, how near two pitches must be to be alike, how often each being must say it, and how long a named thing answers */
export const WORDS = { notes: 3, near: 0.12, times: 2, answers: 2 } as const;
/** the old guessing game's measure of being solved, for runs made then */
export const SOLVED = { running: 5 } as const;
export const KINDS = ['lantern', 'shell', 'bell', 'fern', 'stone', 'feather', 'pear', 'ribbon', 'key', 'cup', 'moth', 'rose'] as const;
export const COLOURS = ['amber', 'rose', 'jade', 'indigo', 'ivory', 'copper', 'violet', 'teal'] as const;
/** the garden's own great things, where the garden's model has them (in its own metres: scenery/garden.json) */
const FIXTURES = [['pool', 'teal', -1.0, 0.2], ['hive', 'ivory', -3.3, 14.1], ['glasshouse', 'ivory', -2.8, 11.6], ['tree', 'rose', -2.6, 8.5], ['tree', 'jade', 0.55, 11.4]] as const;

/** how far apart two places are, in steps */
const far = (ax: number, az: number, bx: number, bz: number): number => Math.hypot(ax - bx, az - bz);
/** a place in the garden's own metres as steps of the beings' world */
const stepsFrom = (metres: readonly number[]): { x: number; z: number } => ({ x: Math.round((((metres[0] ?? 0) + 1) / 0.375) * 10) / 10, z: Math.round((((metres[1] ?? 0) - 6) / 0.375) * 10) / 10 });

//==== words

export type Saying = 'unsaid' | 'said by you' | 'said by both, not alike' | 'agreed';
export const nameKey = (who: BeingId): string => `being:${who}`;

/** whether two phrases are alike: as many notes, on the same voices, each pitch near the other's (lengths and slides are too blurred in the hearing to count) */
export function alike(p: readonly Note[], q: readonly Note[]): boolean {
    return p.length > 0 && p.length === q.length && p.every((n, k) => n.voice === q[k]?.voice && Math.abs(n.pitch - (q[k]?.pitch ?? 9)) <= WORDS.near);
}
/** whether a word is sung somewhere within a phrase */
const within = (phrase: readonly Note[], word: readonly Note[]): boolean => phrase.some((_, k) => alike(phrase.slice(k, k + word.length), word));
/** what is said of an attribute after a being states it once more: firmer if alike its last saying, begun again if not */
const stated = (word: Word | undefined, who: BeingId, phrase: readonly Note[]): Word => {
    const mine = word?.[who];
    return { ...word, [who]: mine && alike(mine.phrase, phrase) ? { phrase: mine.phrase, times: mine.times + 1 } : { phrase, times: 1 } };
};
export const coinedBy = (world: World, who: BeingId): readonly Coined[] => world.coined?.[who] ?? [];
/**
 * what a made-up sound could mean, from where it has been said: everything that is so of every thing it was said
 * beside (by both of them, if both have made it), that is not so of every thing there is, and has no word yet. The
 * more unlike the things it is said beside, the fewer meanings are left; one left, and the garden knows the word
 */
export function couldMean(world: World, phrase: readonly Note[]): string[] {
    const beside = BEINGS.flatMap((who) => coinedBy(world, who).find((c) => alike(c.phrase, phrase))?.things ?? []);
    const things = world.things.filter((t) => beside.includes(t.id));
    if (things.length === 0) return [];
    const [first, ...rest] = things.map(meanings);
    return (first ?? []).filter((key) => rest.every((m) => m.includes(key)) && !world.things.every((t) => has(t, key)) && !world.words[key]?.agreed);
}
/**
 * resonance (Phil, 11 December 2026, of a pair stuck for 250 turns with one sound meaning cold to one and lifeless to
 * the other: "can we make it that the attribute 'resonates' increasingly when the start to come close conceptually?").
 * When a being states something beside a thing, the thing resonates, the more strongly the nearer the statement is to
 * something the other has stated: near in its sound (the same voices, the pitches close), and near in what it is said
 * of. Two attributes are near in meaning when they are true of much the same things: the same attribute is as near as
 * can be; cold and lifeless are near if most cold things here are lifeless too; warm and cold are not near at all. So
 * a being trying one meaning after another for the other's sound can feel itself getting warmer, and one trying one
 * sound after another for a meaning can too. Full resonance is agreement: said so twice by each, it is a word
 */
export const RESONANCE = { pitchFar: 0.5, otherMeaning: 0.8, faintest: 0.05 } as const;
/** how alike two phrases sound, 0 to 1: nothing if the notes are not as many or not on the same voices, else by how close the pitches are */
export function soundsLike(p: readonly Note[], q: readonly Note[]): number {
    if (p.length === 0 || p.length !== q.length || p.some((n, k) => n.voice !== q[k]?.voice)) return 0;
    if (alike(p, q)) return 1;
    return p.reduce((sum, n, k) => sum + Math.max(0, 1 - Math.abs(n.pitch - (q[k]?.pitch ?? 9)) / RESONANCE.pitchFar), 0) / p.length;
}
/** how near two things that can be said are in meaning, 0 to 1: the same is 1; two attributes by how far they are true of the same things */
export function meansLike(world: World, one: string, two: string): number {
    if (one === two) return 1;
    if (one.startsWith('being:') || two.startsWith('being:')) return 0;
    const [first, second] = [one, two].map((key) => new Set(world.things.filter((t) => !SILENT.includes(t.kind) && has(t, key)).map((t) => t.id)));
    if (!first || !second) return 0;
    const both = [...first].filter((id) => second.has(id)).length;
    const either = new Set([...first, ...second]).size;
    return either === 0 ? 0 : (RESONANCE.otherMeaning * both) / either;
}
/** how strongly a statement resonates: the nearest it comes, in sound and meaning together, to anything the other has stated */
export function resonanceOf(world: World, who: BeingId, key: string, phrase: readonly Note[]): number {
    let most = 0;
    for (const [said, word] of Object.entries(world.words)) {
        const theirs = word[other(who)];
        if (theirs) most = Math.max(most, soundsLike(phrase, theirs.phrase) * meansLike(world, key, said));
    }
    return Math.round(most * 100) / 100;
}

/** a thing is solid when the two attributes it is defined by both have words */
export const solid = (world: World, thing: Thing): boolean => dominant(thing).every((pole) => world.words[`is:${pole}`]?.agreed);
/** what a key names: the things that have that attribute, or the being whose name it is */
const namedBy = (world: World, key: string): string[] => (key.startsWith('being:') ? [key] : world.things.filter((t) => !SILENT.includes(t.kind) && has(t, key)).map((t) => t.id));

//==== what happens

export type Event =
    | { readonly type: 'began'; readonly things: readonly Thing[]; readonly names: Readonly<Record<BeingId, Readonly<Record<string, string>>>>; readonly round?: Round; readonly lamps?: readonly Lamp[] }
    | { readonly type: 'glowed'; readonly who: BeingId; readonly colour: string }
    | { readonly type: 'faded'; readonly who: BeingId }
    | { readonly type: 'looked'; readonly who: BeingId; readonly x: number; readonly z: number }
    | { readonly type: 'moved'; readonly who: BeingId; readonly x: number; readonly z: number }
    | { readonly type: 'sang'; readonly who: BeingId; readonly phrase: readonly Note[]; readonly heard: readonly Heard[]; readonly lost?: readonly number[]; readonly distance?: number; readonly states?: string }
    | { readonly type: 'rang'; readonly who: BeingId; readonly lamp: string; readonly first: boolean }
    | { readonly type: 'defined'; readonly key: string; readonly phrase: readonly Note[] }
    | { readonly type: 'answered'; readonly who: BeingId; readonly key: string; readonly things: readonly string[] }
    | { readonly type: 'made'; readonly who: BeingId; readonly thing: Thing; readonly names: Readonly<Record<BeingId, string>> }
    | { readonly type: 'opened' }
    | { readonly type: 'coined'; readonly who: BeingId; readonly thing: string; readonly phrase: readonly Note[] }
    | { readonly type: 'furnished'; readonly things: readonly Thing[]; readonly names: Readonly<Record<BeingId, Readonly<Record<string, string>>>> }
    | { readonly type: 'entered'; readonly who: BeingId; readonly place: Place; readonly x: number; readonly z: number }
    | { readonly type: 'changed'; readonly who: BeingId; readonly thing: string; readonly kind: string; readonly word: string }
    // the piano touched: which strings (1 the lowest), and what each being in the room hears of it (the toucher exactly; the other as its distance lets it)
    | { readonly type: 'pressed'; readonly who: BeingId; readonly thing: string; readonly keys: readonly number[]; readonly heard: Readonly<Partial<Record<BeingId, PianoHeard>>> }
    // the piano's free strings set ringing by a song sung near it: which, how strongly, and who is in the room to hear
    | { readonly type: 'resounded'; readonly who: BeingId; readonly thing: string; readonly strings: readonly { readonly key: number; readonly strength: number }[]; readonly hearers: readonly BeingId[] }
    // a being can hold more for having kept another way: by how much, and how many ways it has now been rewarded for
    | { readonly type: 'grew'; readonly who: BeingId; readonly by: number; readonly ways: number }
    // living without turns: the run goes over to beats or back to turns; a beat begins; a being has taken in what it had heard and been told
    | { readonly type: 'mode'; readonly live: boolean }
    | { readonly type: 'beat'; readonly n: number }
    | { readonly type: 'sensed'; readonly who: BeingId }
    // Phil changes the record on the turntable
    | { readonly type: 'record'; readonly name: RecordName }
    // a statement made beside a thing set it resonating: how near the statement came to something the other has said
    | { readonly type: 'resonated'; readonly who: BeingId; readonly thing: string; readonly key: string; readonly strength: number }
    | { readonly type: 'set'; readonly ambient: number }
    | { readonly type: 'told'; readonly who: BeingId; readonly news: string }
    | { readonly type: 'turned'; readonly who: BeingId }
    // the old guessing game's events: understood, no longer made
    | { readonly type: 'touched'; readonly who: BeingId; readonly thing: string; readonly right: boolean }
    | { readonly type: 'bloomed'; readonly thing: Thing; readonly names: Readonly<Record<BeingId, string>> }
    | { readonly type: 'round'; readonly round: Round };

/**
 * how many turns a thing goes on answering (or resonating) after the word is sung. Lived without turns, both beings'
 * turns end within every beat, so it must last longer to be there when the beat after is sensed (until 11 December
 * 2026 it did not, and half of all answers were over before either being could sense them)
 */
const answersFor = (world: World): number => (world.live ? WORDS.answers * 2 : WORDS.answers);

const withBeing = (world: World, who: BeingId, change: Partial<Being>): World => ({ ...world, beings: { ...world.beings, [who]: { ...world.beings[who], ...change } } });
const named = (world: World, names: Readonly<Record<BeingId, string>>, id: string): World =>
    BEINGS.reduce((w, who) => withBeing(w, who, { names: { ...w.beings[who].names, [id]: names[who] } }), world);
/** a being after spending so much: it has less, and can hold a little more for having spent it */
const spent = (being: Being, amount: number): Pick<Being, 'energy' | 'holds' | 'fullFor'> => ({
    // (spending anything eases the fullness at once)
    fullFor: 0,
    energy: Math.max(0, being.energy - amount),
    holds: Math.round(Math.min(GLOW.most, being.holds + amount * GLOW.grows) * 100) / 100,
});

const NOWHERE: Being = { colour: GLOW.rest, energy: GLOW.begins, glowLeft: 0, holds: GLOW.holds, x: 0, z: 0, names: {}, heard: [], news: [] };
const NO_ROUND: Round = { number: 0, seer: 'a', truth: '', candidates: [] };
export const BEFORE: World = { turn: 0, things: [], beings: { a: { ...NOWHERE, x: -3 }, b: { ...NOWHERE, x: 3 } }, lamps: [], ambient: AMBIENT.begins, words: {}, answering: {}, houseOpen: false, round: NO_ROUND, blooms: 0, misses: 0, streak: 0 };

/** the world after one more event */
export function apply(world: World, event: Event): World {
    switch (event.type) {
        case 'began':
            return BEINGS.reduce((w, who) => withBeing(w, who, { names: event.names[who] }), { ...world, things: event.things, round: event.round ?? NO_ROUND, lamps: event.lamps ?? [] });
        case 'glowed':
            return withBeing(world, event.who, { colour: event.colour, glowLeft: GLOW.lasts, ...spent(world.beings[event.who], GLOW.cost) });
        case 'faded':
            return withBeing(world, event.who, { colour: GLOW.rest, glowLeft: 0 });
        case 'looked':
            return withBeing(world, event.who, { did: { turn: world.turn, deed: 'looked', x: event.x, z: event.z }, looked: { turn: world.turn, x: event.x, z: event.z, shown: false }, ...spent(world.beings[event.who], EYES.cost) });
        case 'moved':
            return withBeing(world, event.who, { x: event.x, z: event.z });
        case 'sang': {
            const heard = withBeing(withBeing(world, event.who, { did: { turn: world.turn, deed: 'sang' } }), other(event.who), { heard: [...world.beings[other(event.who)].heard, ...event.heard] });
            return event.states ? { ...heard, words: { ...world.words, [event.states]: stated(world.words[event.states], event.who, event.phrase) } } : heard;
        }
        case 'rang': {
            const lamps = world.lamps.map((l) => (l.id === event.lamp ? { ...l, litUntil: world.turn + LAMPS.lasts, litBy: event.first ? [...l.litBy, event.who] : l.litBy } : l));
            const me = world.beings[event.who];
            // a lamp's gift on its first lighting by this being: a little of what it gathers, if it has room
            return withBeing({ ...world, lamps }, event.who, event.first ? { energy: Math.min(me.holds, me.energy + LAMPS.gift) } : {});
        }
        case 'coined': {
            const mine = coinedBy(world, event.who);
            const k = mine.findIndex((c) => alike(c.phrase, event.phrase));
            const now = k < 0 ? [...mine, { phrase: event.phrase, things: [event.thing] }] : mine.map((c, i) => (i === k && !c.things.includes(event.thing) ? { ...c, things: [...c.things, event.thing] } : c));
            return { ...world, coined: { a: coinedBy(world, 'a'), b: coinedBy(world, 'b'), [event.who]: now } };
        }
        case 'defined':
            return { ...world, words: { ...world.words, [event.key]: { ...world.words[event.key], agreed: event.phrase } } };
        case 'answered':
            return { ...world, answering: { ...world.answering, ...Object.fromEntries(event.things.map((id) => [id, world.turn + answersFor(world)])) } };
        case 'made':
        case 'bloomed':
            return named({ ...world, things: [...world.things, event.thing], blooms: world.blooms + (event.type === 'bloomed' ? 1 : 0) }, event.names, event.thing.id);
        case 'opened':
            return { ...world, houseOpen: true };
        case 'furnished':
            return BEINGS.reduce<World>((w, who) => withBeing(w, who, { names: { ...w.beings[who].names, ...event.names[who] } }), { ...world, things: [...world.things, ...event.things] });
        case 'entered':
            return withBeing(world, event.who, { place: event.place, x: event.x, z: event.z });
        case 'changed':
            // a thing woken or stilled by a word: it is another kind of thing now, with that kind's nature, and it shows
            return { ...world, things: world.things.map((t) => (t.id === event.thing ? { ...t, kind: event.kind } : t)), answering: { ...world.answering, [event.thing]: world.turn + answersFor(world) } };
        case 'pressed':
            return BEINGS.reduce<World>((w, id) => { const h = event.heard[id]; return h ? withBeing(w, id, { piano: [...(w.beings[id].piano ?? []), h] }) : w; }, withBeing(world, event.who, { did: { turn: world.turn, deed: 'touched', thing: event.thing, at: event.keys.map(heightOf) } }));
        case 'resounded': {
            const rang: PianoHeard = { by: 'a sound near it', notes: event.strings.map((s) => ({ ...noteOf(s.key), strength: s.strength })) };
            // (a touched or ringing piano does not show as "answering": that is kept for what a sung word names. Until 9
            // December 2026 it did, and the second being took the piano to be loud and dry on the strength of it)
            return event.hearers.reduce<World>((w, id) => withBeing(w, id, { piano: [...(w.beings[id].piano ?? []), rang] }), world);
        }
        case 'grew':
            return withBeing(world, event.who, { holds: Math.round(Math.min(GLOW.most, world.beings[event.who].holds + event.by) * 100) / 100, waysRewarded: event.ways });
        case 'mode':
            return { ...world, live: event.live };
        case 'beat':
            return world;
        case 'sensed': {
            const me = world.beings[event.who];
            return withBeing(world, event.who, { heard: [], news: [], ...(me.piano ? { piano: [] } : {}) });
        }
        case 'record':
            return { ...world, record: event.name };
        case 'resonated':
            return { ...world, resonating: { ...world.resonating, [event.thing]: { strength: event.strength, until: world.turn + answersFor(world) } } };
        case 'set':
            return { ...world, ambient: Math.min(1, Math.max(0, event.ambient)) };
        case 'told':
            return withBeing(world, event.who, { news: [...world.beings[event.who].news, event.news] });
        case 'turned': {
            // its turn is over: what it had heard and been told has been given to it; it has gathered a little more; a
            // colour it holds is one turn nearer fading; and what it saw with its eyes open is given to it once, at its
            // next turn, and then is gone
            const me = world.beings[event.who];
            const { looked, ...rest } = me;
            const eyes = looked && !looked.shown ? { looked: { ...looked, shown: true } } : {};
            return { ...world, turn: world.turn + 1, beings: { ...world.beings, [event.who]: { ...rest, ...eyes, ...(world.live ? {} : { heard: [], news: [], ...(me.piano ? { piano: [] } : {}) }), energy: Math.min(me.holds, me.energy + 1), fullFor: me.energy + 1 >= me.holds ? (me.fullFor ?? 0) + 1 : 0, glowLeft: Math.max(0, me.glowLeft - 1) } } };
        }
        case 'touched':
            return event.right ? { ...world, streak: world.streak + 1 } : { ...world, misses: world.misses + 1, streak: 0 };
        case 'round':
            return { ...world, round: event.round };
    }
}

export const worldOf = (events: readonly Event[]): World => events.reduce(apply, BEFORE);

//==== chance, recorded

const pick = <T>(from: readonly T[], next: () => number): T | undefined => from[Math.floor(next() * from.length)];
const place = (next: () => number, span: number): number => Math.round((next() - 0.5) * (span - 2) * 10) / 10;
const LETTERS = 'bdfgklmnprstvz';
const VOWELS = 'aeiou';
/** a private name: a made-up word, so it tells the other nothing */
const nameFrom = (next: () => number): string => Array.from({ length: 3 }, () => `${LETTERS[Math.floor(next() * LETTERS.length)] ?? 'b'}${VOWELS[Math.floor(next() * VOWELS.length)] ?? 'a'}`).join('');

function grown(count: number, next: () => number, like?: Partial<Thing>): { thing: Thing; names: Record<BeingId, string> } {
    const thing: Thing = { id: `t${count + 1}`, kind: like?.kind ?? pick(KINDS, next) ?? 'stone', colour: like?.colour ?? pick(COLOURS, next) ?? 'ivory', x: like?.x ?? place(next, GARDEN.wide), z: like?.z ?? place(next, GARDEN.long), ...(like?.madeBy ? { madeBy: like.madeBy } : {}), ...(like?.fixed ? { fixed: true as const } : {}) };
    return { thing, names: { a: nameFrom(next), b: nameFrom(next) } };
}

/** the garden as it begins: its own great things, ten smaller things scattered, each with two private names, and the sounding lamps */
export function begin(next: () => number): Event {
    const things: Thing[] = [];
    const names: Record<BeingId, Record<string, string>> = { a: {}, b: {} };
    const add = (like?: Partial<Thing>): void => {
        const one = grown(things.length, next, like);
        things.push(one.thing);
        for (const who of BEINGS) names[who][one.thing.id] = one.names[who];
    };
    for (let k = 0; k < 10; k++) add();
    for (const [kind, colour, x, z] of FIXTURES) add({ kind, colour, ...stepsFrom([x, z]), fixed: true });
    // the sounding lamps: one to each part of each voice's reach, along the two long walls in no order that tells
    const lamps: Lamp[] = [];
    const spots = Array.from({ length: VOICES.length * LAMPS.parts }, (_, k) => k);
    for (const voice of VOICES) {
        for (let part = 0; part < LAMPS.parts; part++) {
            const spot = spots.splice(Math.floor(next() * spots.length), 1)[0] ?? 0;
            const along = Math.floor(spot / 2);
            lamps.push({ id: `l${lamps.length + 1}`, voice, low: part / LAMPS.parts, high: (part + 1) / LAMPS.parts, x: spot % 2 === 0 ? -(GARDEN.wide / 2 - 0.6) : GARDEN.wide / 2 - 0.6, z: Math.round((-GARDEN.long / 2 + 4 + along * ((GARDEN.long - 8) / ((VOICES.length * LAMPS.parts) / 2 - 1))) * 10) / 10, litUntil: -1, litBy: [] });
        }
    }
    return { type: 'began', things, names, lamps };
}

//==== what a being may do

/** what may be stated of a thing: an end of one of its traits, its colour or its kind; and of a being, itself or the other */
export type Stating = string;
export const STATABLE: readonly string[] = [...POLE_NAMES, 'colour', 'kind', 'iam', 'you'];

export type Intent =
    | { readonly do: 'glow'; readonly colour: string }
    | { readonly do: 'move'; readonly x: number; readonly z: number }
    | { readonly do: 'sing'; readonly notes: readonly Note[] }
    | { readonly do: 'state'; readonly what: Stating; readonly thing: string; readonly notes: readonly Note[] }
    | { readonly do: 'make'; readonly kind: string; readonly colour: string }
    | { readonly do: 'look'; readonly x: number | null; readonly z: number | null }
    | { readonly do: 'enter' }
    | { readonly do: 'coin'; readonly thing: string; readonly notes: readonly Note[] }
    | { readonly do: 'touch'; readonly thing: string; readonly at: readonly number[] };

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const word = (v: unknown, otherwise: string): string => (typeof v === 'string' && /^[a-z][a-z -]{0,23}$/i.test(v.trim()) ? v.trim().toLowerCase() : otherwise);
const number = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

/** what a being meant to do, from anything it replied: what cannot be read is left out */
export function readIntent(from: unknown): Intent | null {
    if (!isRecord(from)) return null;
    switch (from.do) {
        case 'glow': return { do: 'glow', colour: word(from.colour, 'white') };
        case 'move': return { do: 'move', x: number(from.x), z: number(from.z) };
        case 'sing': return { do: 'sing', notes: readPhrase(from.notes) };
        case 'state': {
            const what = typeof from.what === 'string' ? from.what.trim().toLowerCase() : '';
            if (!STATABLE.includes(what)) return null;
            return { do: 'state', what, thing: typeof from.thing === 'string' ? from.thing.trim().toLowerCase() : '', notes: readPhrase(from.notes).slice(0, WORDS.notes) };
        }
        case 'make': return { do: 'make', kind: word(from.kind, 'stone'), colour: word(from.colour, 'ivory') };
        case 'enter': return { do: 'enter' };
        case 'coin': return { do: 'coin', thing: typeof from.thing === 'string' ? from.thing.trim().toLowerCase() : '', notes: readPhrase(from.notes).slice(0, WORDS.notes) };
        case 'touch': return { do: 'touch', thing: typeof from.thing === 'string' ? from.thing.trim().toLowerCase() : '', at: (Array.isArray(from.at) ? from.at : [from.at]).filter((v): v is number => typeof v === 'number' && Number.isFinite(v)).slice(0, PIANO.together) };
        case 'look': return typeof from.x === 'number' && typeof from.z === 'number' && Number.isFinite(from.x) && Number.isFinite(from.z) ? { do: 'look', x: from.x, z: from.z } : { do: 'look', x: null, z: null };
        default: return null;
    }
}

const inGarden = (v: number, span: number): number => Math.round(Math.min(span / 2, Math.max(-span / 2, v)) * 10) / 10;

//==== the house

export const placeOf = (it: { readonly place?: Place }): Place => it.place ?? 'garden';
/**
 * the music room's things, where the room's model has them (its own steps), and the garden's door beside the gap in
 * the hedge. Each has a nature, as everything has (nature.ts), and three of them can be woken and stilled by words:
 * what a word does to which is in WAKES. They are furnished when the house's door first opens
 */
const ROOM: readonly (readonly [string, string, Place, number, number])[] = [
    ['door', 'copper', 'garden', 7.4, -15.5], ['door', 'copper', 'music', -9.8, 0],
    ['hearth', 'copper', 'music', 9.2, 0], ['glass', 'violet', 'music', -2, -6.6], ['turntable', 'ivory', 'music', -5, 6.6], ['piano', 'ivory', 'music', 4, 6.6],
];
/**
 * the power of words in the house: a word sung within `near` steps of one of these changes it. The hearth catches at
 * "warm" or "bright" and dies at "cold" or "dim"; the lamp's glass lights at "bright" and darkens at "dim"; the
 * turntable plays at "loud" and stops at "quiet". Nobody tells the beings which word does what: they find out
 */
export const WAKES: Readonly<Record<string, Readonly<Record<string, string>>>> = {
    hearth: { warm: 'fire', bright: 'fire' }, fire: { cold: 'hearth', dim: 'hearth' },
    glass: { bright: 'lamp' }, lamp: { dim: 'glass' },
    turntable: { loud: 'music' }, music: { quiet: 'turntable' },
};
export const HOUSE = { near: 3 } as const;
/**
 * things that say no to sound (Phil, 9 December 2026: "lets make it that some objects say 'No' to sound. Lets put some
 * pictures on the wall (maybe a picture of the two of them, and a picture of the garden, and a picture of a bee"). A
 * silent thing has no I am, is not heard, answers to no word and can have nothing said of it; a being is not even told
 * where it is. It is known only by being seen, and only while it is looked at
 */
export const SILENT: readonly string[] = ['picture'];
const sounds = (thing: Thing): boolean => !SILENT.includes(thing.kind);
/** the pictures on the music room's far wall: what each shows, its frame's colour, and where it hangs */
export const PICTURES: Readonly<Record<string, { readonly shows: string; readonly colour: string; readonly x: number; readonly z: number }>> = {
    beings: { shows: 'two beings of light side by side in a room, one glowing gold and one glowing blue, a piano behind them', colour: 'amber', x: 2.5, z: -7.7 },
    garden: { shows: 'a long walled garden seen from above: a pool, two trees, a hive, a glasshouse, lamps along the walls, and a door in the hedge', colour: 'jade', x: 7, z: -7.7 },
    bee: { shows: 'a bee, painted large, gold and dark in bands, its wings spread', colour: 'ivory', x: -7.5, z: -7.7 },
};
/** how some things look, which only eyes can tell: a thing of the house as it is now, at rest or woken */
const LOOKS: Readonly<Record<string, string>> = {
    piano: 'a long row of narrow places to touch, side by side: 52 flat and pale, with 36 raised and dark set between them in groups of two and three, over and over from one end to the other',
    hearth: 'a dark, empty grate', fire: 'flames, leaping', glass: 'a dark glass globe', lamp: 'a glass globe, alight', turntable: 'a dark disc lying still', music: 'a dark disc, turning',
    door: 'a door standing open',
};

/** what the garden itself does between turns: when the house's door has opened and the house is still empty, it is furnished */
export function upkeep(world: World, next: () => number): Event[] {
    if (!world.houseOpen) return [];
    const things: Thing[] = [];
    const names: Record<BeingId, Record<string, string>> = { a: {}, b: {} };
    if (world.things.some((t) => t.kind === 'door')) {
        // the house is furnished: its pictures are hung, if they are not yet. Nobody is told: they make no sound
        if (world.things.some((t) => t.kind === 'picture')) return [];
        for (const [key, picture] of Object.entries(PICTURES)) {
            const one = grown(world.things.length + things.length, next, { kind: 'picture', colour: picture.colour, x: picture.x, z: picture.z, fixed: true });
            things.push({ ...one.thing, place: 'music', shows: key });
            for (const who of BEINGS) names[who][one.thing.id] = one.names[who];
        }
        return [{ type: 'furnished', things, names }];
    }
    for (const [kind, colour, place, x, z] of ROOM) {
        const one = grown(world.things.length + things.length, next, { kind, colour, x, z, fixed: true });
        things.push({ ...one.thing, ...(place === 'garden' ? {} : { place }) });
        for (const who of BEINGS) names[who][one.thing.id] = one.names[who];
    }
    return [{ type: 'furnished', things, names }, ...BEINGS.map((who): Event => ({ type: 'told', who, news: 'There is a door now where the garden meets the house. From within 2 steps of a door you may pass through it.' }))];
}

/** how strong each voice's own overtones are beside the note itself (as the viewer sounds them: viewer/sound.ts) */
const OVERTONES: Readonly<Record<VoiceName, readonly number[]>> = { dove: [1, 0.18, 0.05], first: [1, 0.06], second: [1, 0.14] };

/** a touch on the piano as a being some way off hears it: exactly from close to, the heights and the smoothness less truly from further (hearing.ts, BLUR) */
function pianoFrom(heard: PianoHeard, steps: number, next: () => number): PianoHeard {
    const off = Math.max(0, steps - HOUSE.near) * 0.00325;
    const blur = (v: number): number => Math.round(Math.min(1, Math.max(0, v + (next() - 0.5) * 2 * off)) * 100) / 100;
    return off === 0 ? { ...heard, by: 'the other' } : { by: 'the other', notes: heard.notes.map((n) => ({ ...n, height: blur(n.height) })), ...(heard.together ? { together: { ...heard.together, smooth: blur(heard.together.smooth) } } : {}) };
}

/**
 * what comes of a being giving voice: the song as the other hears it; the lamps it rings; if it was a statement
 * (`states`), whether the two have now agreed, so that the sound becomes a word; every word sung in it answered by what
 * it names; and, if with that word everything in the garden is now solid, the house's door opening
 */
function voiced(world: World, who: BeingId, notes: readonly Note[], next: () => number, states?: string, beside?: string): Event[] {
    if (notes.length === 0) return [];
    const [me, them] = [world.beings[who], world.beings[other(who)]];
    // kept with the song for whoever studies it later: which notes were lost on the way, and from how far it was heard
    // (through a wall it is heard as from very far)
    const distance = placeOf(me) === placeOf(them) ? Math.round(far(me.x, me.z, them.x, them.z) * 10) / 10 : 60;
    const events: Event[] = [{ type: 'sang', who, phrase: notes, ...hearing(notes, distance, next), distance, ...(states ? { states } : {}) }];
    for (const l of world.lamps) if (notes.some((n) => n.voice === l.voice && n.pitch >= l.low && (n.pitch < l.high || (l.high === 1 && n.pitch === 1)))) events.push({ type: 'rang', who, lamp: l.id, first: !l.litBy.includes(who) });
    let words = world.words;
    // a statement beside a thing sets it resonating, by how near it comes to what the other has said
    if (states && beside) {
        const strength = resonanceOf(world, who, states, notes);
        if (strength >= RESONANCE.faintest) events.push({ type: 'resonated', who, thing: beside, key: states, strength });
    }
    if (states) {
        const now = stated(words[states], who, notes);
        words = { ...words, [states]: now };
        const [mine, theirs] = [now[who], now[other(who)]];
        // agreed: each has said it often enough, alike; and the sound is not already another word
        const taken = Object.entries(words).some(([key, w]) => key !== states && w.agreed && alike(w.agreed, notes));
        if (!now.agreed && mine && theirs && mine.times >= WORDS.times && theirs.times >= WORDS.times && alike(mine.phrase, theirs.phrase) && !taken) {
            events.push({ type: 'defined', key: states, phrase: theirs.phrase });
            words = { ...words, [states]: { ...now, agreed: theirs.phrase } };
            for (const told of BEINGS) events.push({ type: 'told', who: told, news: 'A sound has become a word: you have both said it alike. Whatever it names will answer when it is sung.' });
            const after: World = { ...world, words };
            if (!world.houseOpen && world.things.length > 0 && world.things.every((t) => solid(after, t))) {
                events.push({ type: 'opened' });
                for (const told of BEINGS) events.push({ type: 'told', who: told, news: 'Everything in the garden is named and solid. The door of the house has opened.' });
            }
        }
    }
    for (const [key, w] of Object.entries(words)) {
        if (!w.agreed || !within(notes, w.agreed)) continue;
        events.push({ type: 'answered', who, key, things: namedBy(world, key) });
        // in the house a word does more: a thing near the singer that this word wakes or stills is changed by it
        for (const t of world.things) {
            const becomes = WAKES[t.kind]?.[key.replace(/^is:/, '')];
            if (becomes && placeOf(t) === placeOf(me) && far(me.x, me.z, t.x, t.z) <= HOUSE.near && !events.some((e) => e.type === 'changed' && e.thing === t.id)) events.push({ type: 'changed', who, thing: t.id, kind: becomes, word: key });
        }
    }
    // a piano within reach of the song: its free strings ring to any held note that is near one of them
    const piano = world.things.find((t) => t.kind === 'piano' && placeOf(t) === placeOf(me) && far(me.x, me.z, t.x, t.z) <= HOUSE.near);
    if (piano) {
        const tones = notes.filter((n) => Math.abs(n.slide) <= 0.2).flatMap((n) => OVERTONES[n.voice].map((level, k) => ({ hertz: hertz(n.voice, n.pitch) * (k + 1), level })));
        const strings = answerTo(tones);
        if (strings.length > 0) events.push({ type: 'resounded', who, thing: piano.id, strings, hearers: BEINGS.filter((id) => placeOf(world.beings[id]) === placeOf(piano)) });
    }
    // two words in one breath, one after the other: what is both answers (a harder thing takes more words to say)
    for (let cut = 1; cut < notes.length; cut++) {
        const [one, two] = [notes.slice(0, cut), notes.slice(cut)].map((part) => Object.entries(words).find(([key, w]) => !key.startsWith('being:') && w.agreed && alike(w.agreed, part))?.[0]);
        if (!one || !two || one === two) continue;
        events.push({ type: 'answered', who, key: `${one}+${two}`, things: world.things.filter((t) => sounds(t) && has(t, one) && has(t, two)).map((t) => t.id) });
        break;
    }
    return events;
}

/**
 * a being says a sound of its own beside a thing, without saying what it means. When both have said the same sound
 * beside two things or more each, and only one thing is left that it could mean, it is a word
 */
function coin(world: World, who: BeingId, thing: Thing, notes: readonly Note[], next: () => number): Event[] {
    if (notes.length === 0) return [];
    if (Object.values(world.words).some((w) => w.agreed && alike(w.agreed, notes))) return [...voiced(world, who, notes, next), { type: 'told', who, news: 'That sound is a word already.' }];
    const events: Event[] = [...voiced(world, who, notes, next), { type: 'coined', who, thing: thing.id, phrase: notes }];
    const after = events.reduce(apply, world);
    const [mine, theirs] = [who, other(who)].map((w) => coinedBy(after, w === 'a' ? 'a' : 'b').find((c) => alike(c.phrase, notes)));
    if (!mine || !theirs || mine.things.length < WORDS.times || theirs.things.length < WORDS.times) return events;
    const left = couldMean(after, notes);
    if (left.length !== 1 || !left[0]) return [...events, { type: 'told', who, news: left.length === 0 ? 'You and the other have both made this sound, but the things you have said it beside have nothing in common that has no word yet.' : `You and the other have both made this sound. The things you have said it beside still have ${left.length} things in common: say it beside something that has only the one you mean.` }];
    events.push({ type: 'defined', key: left[0], phrase: theirs.phrase });
    for (const told of BEINGS) events.push({ type: 'told', who: told, news: 'A sound you each made up has become a word: the garden knows what it means from the things you said it beside. Whatever it names will answer when it is sung.' });
    return events;
}

/** what comes of one thing a being means to do: the events, with every chance in them already settled */
export function act(world: World, who: BeingId, intent: Intent, next: () => number): Event[] {
    const me = world.beings[who];
    const them = world.beings[other(who)];
    switch (intent.do) {
        case 'glow':
            if (me.energy < GLOW.cost) return [{ type: 'told', who, news: `You have not gathered enough to glow a colour: you have ${me.energy} and it takes ${GLOW.cost}. You gather one each turn.` }];
            return [{ type: 'glowed', who, colour: intent.colour }];
        case 'move': {
            const [dx, dz] = [intent.x - me.x, intent.z - me.z];
            const share = Math.min(1, GARDEN.stride / Math.max(1e-9, Math.hypot(dx, dz)));
            const here = PLACES[placeOf(me)];
            return [{ type: 'moved', who, x: inGarden(me.x + dx * share, here.wide), z: inGarden(me.z + dz * share, here.long) }];
        }
        case 'enter': {
            // through the door it is beside, to the door's other side
            const door = world.things.find((t) => t.kind === 'door' && placeOf(t) === placeOf(me) && far(me.x, me.z, t.x, t.z) <= SENSES.feel);
            const beyond = world.things.find((t) => t.kind === 'door' && placeOf(t) !== placeOf(me));
            if (!door || !beyond) return [{ type: 'told', who, news: 'There is no door within 2 steps of you to pass through.' }];
            return [{ type: 'entered', who, place: placeOf(beyond), x: Math.round((beyond.x - Math.sign(beyond.x) * 1.5) * 10) / 10, z: beyond.z }];
        }
        case 'sing':
            return voiced(world, who, intent.notes, next);
        case 'state': {
            // of itself, of the other, or of an attribute of a thing it is beside
            if (intent.what === 'iam' || intent.what === 'you') return voiced(world, who, intent.notes, next, nameKey(intent.what === 'iam' ? who : other(who)));
            const id = Object.entries(me.names).find(([, mine]) => mine === intent.thing)?.[0];
            const thing = world.things.find((t) => t.id === id);
            if (!thing) return [{ type: 'told', who, news: `You know nothing called ${intent.thing}.` }];
            if (!sounds(thing)) return [{ type: 'told', who, news: `${intent.thing} makes no sound and takes none: nothing can be said of it.` }];
            if (placeOf(thing) !== placeOf(me) || far(me.x, me.z, thing.x, thing.z) > SENSES.feel) return [{ type: 'told', who, news: `${intent.thing} is too far to state anything of: go right up to it.` }];
            return voiced(world, who, intent.notes, next, intent.what === 'colour' ? `colour:${thing.colour}` : intent.what === 'kind' ? `kind:${thing.kind}` : `is:${intent.what}`, thing.id);
        }
        case 'coin': {
            const id = Object.entries(me.names).find(([, mine]) => mine === intent.thing)?.[0];
            const thing = world.things.find((t) => t.id === id);
            if (!thing) return [{ type: 'told', who, news: `You know nothing called ${intent.thing}.` }];
            if (!sounds(thing)) return [{ type: 'told', who, news: `${intent.thing} makes no sound and takes none: no sound can be said beside it.` }];
            if (placeOf(thing) !== placeOf(me) || far(me.x, me.z, thing.x, thing.z) > SENSES.feel) return [{ type: 'told', who, news: `${intent.thing} is too far to say a sound of: go right up to it.` }];
            return coin(world, who, thing, intent.notes, next);
        }
        case 'touch': {
            // somewhere along a thing that sounds when touched: so far, only the piano
            const id = Object.entries(me.names).find(([, mine]) => mine === intent.thing)?.[0];
            const thing = world.things.find((t) => t.id === id);
            if (!thing) return [{ type: 'told', who, news: `You know nothing called ${intent.thing}.` }];
            if (placeOf(thing) !== placeOf(me) || far(me.x, me.z, thing.x, thing.z) > SENSES.feel) return [{ type: 'told', who, news: `${intent.thing} is too far to touch: go right up to it.` }];
            if (thing.kind !== 'piano' || intent.at.length === 0) return [{ type: 'told', who, news: intent.at.length === 0 ? 'To touch a thing, say where along it: "at" is one to three places, each from 0 to 1.' : `You touch ${intent.thing}. Nothing comes of it.` }];
            const keys = [...new Set(intent.at.map(keyAt))];
            const together = togetherOf(keys);
            const mine: PianoHeard = { by: 'you', notes: keys.map(noteOf), ...(together ? { together } : {}) };
            const near = placeOf(them) === placeOf(me);
            return [{ type: 'pressed', who, thing: thing.id, keys, heard: { [who]: mine, ...(near ? { [other(who)]: pianoFrom(mine, far(them.x, them.z, thing.x, thing.z), next) } : {}) } }];
        }
        case 'make': {
            if (world.things.filter((t) => t.madeBy !== undefined).length >= GARDEN.made) return [{ type: 'told', who, news: 'The garden can hold no more made things.' }];
            return [{ type: 'made', who, ...grown(world.things.length, next, { kind: intent.kind, colour: intent.colour, x: me.x, z: me.z, madeBy: who }) }];
        }
        case 'look':
            if (me.energy < EYES.cost) return [{ type: 'told', who, news: `You have not gathered enough to open your eyes: it takes ${EYES.cost}.` }];
            // towards a place of its choosing; if it names none, towards the other being
            return [{ type: 'looked', who, x: intent.x ?? them.x, z: intent.z ?? them.z }];
    }
}

/** what ends a being's turn: the turn itself, and its colour fading if it has held it as long as it could */
export function endOfTurn(world: World, who: BeingId): Event[] {
    const me = world.beings[who];
    return me.colour !== GLOW.rest && me.glowLeft <= 1 ? [{ type: 'turned', who }, { type: 'faded', who }] : [{ type: 'turned', who }];
}

//==== what a being is given: by its senses

export interface Around {
    /** where it comes from, if from one place; all round if not */
    readonly from: { readonly x: number; readonly z: number } | 'all round';
    /** how loud it is where the being is, 0 to 1 */
    readonly loud: number;
    /** a few seconds of it: each moment's strongest frequency in hertz, and how long it held */
    readonly moments: readonly { readonly hz: number; readonly seconds: number; /** lower notes struck with it, hertz */ readonly under?: readonly number[] }[];
}

/** what a being hears of the garden's own recorded sounds this turn (scenery/sounds.json): a few seconds of each it is near enough to */
export function aroundOf(world: World, who: BeingId): Around[] {
    const me = world.beings[who];
    const heard: Around[] = [];
    for (const [k, sound] of recorded.entries()) {
        const from = sound.at ? stepsFrom(sound.at) : null;
        const fade = from ? 1 / (1 + far(me.x, me.z, from.x, from.z) / AMBIENT.halves) : 1;
        const loud = Math.round(world.ambient * sound.base * fade * 100) / 100;
        if (loud < AMBIENT.faintest) continue;
        const windows = AMBIENT.seconds * 10;
        const start = (world.turn * 37 + k * 71) % Math.max(1, sound.trace.length - windows);
        const moments: { hz: number; seconds: number }[] = [];
        for (const [hz, level] of sound.trace.slice(start, start + windows)) {
            // a quiet moment is a gap; a moment near the last one's frequency lengthens it
            if ((level ?? 0) < 0.3 || hz === undefined) continue;
            const last = moments[moments.length - 1];
            if (last && Math.abs(Math.log2(hz / last.hz)) < 0.17) last.seconds = Math.round((last.seconds + 0.1) * 10) / 10;
            else if (moments.length < AMBIENT.most) moments.push({ hz, seconds: 0.1 });
        }
        if (moments.length > 0) heard.push({ from: from ?? 'all round', loud, moments });
    }
    return heard;
}

/**
 * the turntable's tune, when it is playing: heard by a being in the music room as the garden's sounds are heard in the
 * garden, a few notes of it at a time, the place in the tune moving on with the turns. The tune is the opening of
 * Beethoven's Ode to Joy, in the first songbird voice's range, so that it can be sung back
 */
const TUNE = [2637, 2637, 2794, 3136, 3136, 2794, 2637, 2349, 2093, 2093, 2349, 2637, 2637, 2349, 2349] as const;
/** the few notes of the tune that sound this turn, in hertz, if the turntable is playing: for the beings in its room, and for whoever watches */
/** a note's frequency from its name: A4 is 440 hertz */
const NOTE_STEPS: Readonly<Record<string, number>> = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };
const hzOf = (name: string): number => {
    const [, letter = 'A', sharp = '', octave = '4'] = /^([A-G])(#?)(\d)$/.exec(name) ?? [];
    return Math.round(440 * 2 ** (((NOTE_STEPS[letter] ?? 0) + (sharp ? 1 : 0)) / 12 + Number(octave) - 4) * 10) / 10;
};
/**
 * the second record (Phil, 9 December 2026: "can we make the record player play the chords and notes of fleur de le
 * ... or 4 bars"): the opening eight bars of Beethoven's Für Elise at its true pitch, the right hand's melody over the
 * left hand's rolling chords. Each bar is six quick steps; each step is the notes struck on it, highest first (none: a
 * rest). Half of it, four bars, sounds each moment, and the other half the next
 */
const ELISE: readonly (readonly (readonly string[])[])[] = [
    [['E5'], ['D#5'], ['E5'], ['B4'], ['D5'], ['C5']],
    [['A4', 'A2'], ['E3'], ['A3'], ['C4'], ['E4'], ['A4']],
    [['B4', 'E2'], ['E3'], ['G#3'], ['E4'], ['G#4'], ['B4']],
    [['C5', 'A2'], ['E3'], ['A3'], ['E4'], ['E5'], ['D#5']],
    [['E5'], ['D#5'], ['E5'], ['B4'], ['D5'], ['C5']],
    [['A4', 'A2'], ['E3'], ['A3'], ['C4'], ['E4'], ['A4']],
    [['B4', 'E2'], ['E3'], ['G#3'], ['E4'], ['C5'], ['B4']],
    [['A4', 'A2'], ['E3'], ['A3'], [], ['E5'], ['D#5']],
];
/** the records there are: the first is the one the turntable came with */
export const RECORDS = { ode: 'the opening of Beethoven’s Ode to Joy, one line, high', elise: 'the opening of Beethoven’s Für Elise, melody and chords, at its true pitch' } as const;
export type RecordName = keyof typeof RECORDS;

/** one step of the tune: the notes struck on it in hertz, highest first, and how long until the next */
export interface TuneStep { readonly hz: readonly number[]; readonly seconds: number }

/** the stretch of the record that sounds this moment, if the turntable is playing: for the beings in its room, and for whoever watches */
export function tuneNow(world: World): TuneStep[] | null {
    if (!world.things.some((t) => t.kind === 'music')) return null;
    if ((world.record ?? 'ode') === 'elise') {
        // four bars a moment: the first half of the phrase, then the second (the two beings' turns of one moment hear the same half)
        const half = Math.floor(world.turn / 2) % 2;
        return ELISE.slice(half * 4, half * 4 + 4).flat().map((step) => ({ hz: step.map(hzOf), seconds: 0.25 }));
    }
    const from = (world.turn * 3) % TUNE.length;
    return Array.from({ length: 6 }, (_, k) => ({ hz: [TUNE[(from + k) % TUNE.length] ?? 2637], seconds: 0.4 }));
}
function musicOf(world: World, who: BeingId): Around[] {
    const me = world.beings[who];
    const playing = world.things.find((t) => t.kind === 'music' && placeOf(t) === placeOf(me));
    if (!playing) return [];
    const loud = Math.round((1 / (1 + far(me.x, me.z, playing.x, playing.z) / AMBIENT.halves)) * 100) / 100;
    // each step's highest note, with any lower notes struck under it; a rest lengthens the step before it
    const moments: { hz: number; seconds: number; under?: number[] }[] = [];
    for (const step of tuneNow(world) ?? []) {
        const [top, ...under] = step.hz;
        const last = moments[moments.length - 1];
        if (top === undefined) { if (last) last.seconds = Math.round((last.seconds + step.seconds) * 100) / 100; }
        else moments.push({ hz: top, seconds: step.seconds, ...(under.length > 0 ? { under } : {}) });
    }
    return [{ from: { x: playing.x, z: playing.z }, loud, moments }];
}

/** what a being knows of one thing this turn: always where it is; the rest only as its senses reach it */
export interface Sensed {
    readonly name: string;
    readonly x: number;
    readonly z: number;
    readonly steps: number;
    /** heard from afar, if the thing is loud enough to carry this far: how loud it is, from 0 */
    readonly loud?: number;
    /** heard from near: its own I am, blurred as any sound is */
    readonly iam?: readonly Heard[];
    /** felt from right beside it: how warm (1) or cold (-1), and how wet (1) or dry (-1) */
    readonly felt?: { readonly warmth: number; readonly wetness: number; readonly form: Form };
    /** seen, if its eyes were opened last turn and this was in view: its colour, its kind, how bright (1) or dim (-1), and whether it lives */
    readonly seen?: { readonly colour: string; readonly brightness: number; readonly living: boolean; readonly form: Form; /** how it looks now, where only eyes can tell */ readonly looks?: string; /** what a picture shows */ readonly shows?: string };
    readonly solid: boolean;
    readonly answering?: true;
    /** resonating to a statement just made beside it, by either of the two: how strongly, 0 to 1 */
    readonly resonating?: number;
    readonly yours?: true;
    // only in runs of the old guessing game
    readonly inPlay?: true;
    readonly true?: true;
}

export interface Sight {
    readonly turn: number;
    /** which place it is in, and how big that place is */
    readonly place: { readonly name: Place; readonly wide: number; readonly long: number };
    readonly you: { readonly colour: string; readonly x: number; readonly z: number; readonly gathered: number; readonly canHold: number; readonly glowLastsTurns: number; /** how bloated it feels from holding all it can and spending none, from just above 0 to 1; not there when it does not */ readonly bloated?: number };
    /** the other being: where it is, and whether it is in the same place as you (if not, its x and z are in its own place) */
    readonly other: { readonly colour: string; readonly x: number; readonly z: number; readonly place: Place; readonly withYou: boolean; /** if your eyes were open and it was before you: what it was doing */ readonly seen?: { readonly doing: string } };
    readonly things: readonly Sensed[];
    readonly heard: readonly Heard[];
    readonly news: readonly string[];
    /** how many things there are, and how many are solid: when all are, the house opens */
    readonly garden: { readonly things: number; readonly solid: number; readonly houseOpen: boolean };
    /** how far each being's own name has come, and whether either is answering to its name now */
    readonly names: { readonly yours: Saying; readonly theOthers: Saying; readonly otherAnswering: boolean; readonly youWereCalled: boolean };
    /** everything this being has itself stated so far: of what, how, how often, and how far it has come */
    readonly yourSayings: readonly { readonly of: string; readonly phrase: readonly Note[]; readonly times: number; readonly state: Saying }[];
    /**
     * its dictionary: every sound the two of them have made into a word, and each of their names (Phil, 9 December
     * 2026: "create their dictionary backlog of words as well in knowledge. It is theirs after all"). What each means,
     * how it is sung, and how it came about; for a word they made up between them (whose meaning neither was told),
     * the things it names
     */
    readonly dictionary: readonly { readonly means: string; readonly phrase: readonly Note[]; readonly how: 'stated by you both' | 'made up between you'; readonly names?: readonly string[] }[];
    /** the sounds it has made up itself: beside which things, whether the other has made the same sound, and whether it is a word now */
    readonly yourSounds: readonly { readonly phrase: readonly Note[]; readonly saidBeside: readonly string[]; readonly theOtherHasMadeItToo: boolean; readonly aWordNow: boolean }[];
    /** the sounding lamps: where each stands and whether it is lit now (not what it answers to) */
    readonly lamps: readonly { readonly x: number; readonly z: number; readonly lit: boolean }[];
    /** what it hears of the garden itself this turn */
    readonly around: readonly Around[];
    /** what it has heard of a thing that sounds when touched, since its last turn: notes struck (by it or the other) and strings set ringing by a sound made near */
    readonly struck?: readonly PianoHeard[];
    /** if it opened its eyes last turn: where it was looking (what it saw is in each thing's "seen") */
    readonly eyes?: { readonly towards: { readonly x: number; readonly z: number }; readonly picture: string };
    /** only in runs of the old guessing game */
    readonly role?: 'seer' | 'reacher';
}

/** the name of the picture kept of what a being saw on a turn (for the watcher, and for the being when pictures can be given to minds) */
export const pictureName = (turn: number, who: BeingId): string => `sight/t${turn}-${who}.png`;

const sayingOf = (word: Word | undefined, who: BeingId): Saying => (word?.agreed ? 'agreed' : word?.[who] && word[other(who)] ? 'said by both, not alike' : word?.[who] ? 'said by you' : 'unsaid');
const round1 = (v: number): number => Math.round(v * 10) / 10;

/** what one being's senses give it of one thing */
function sense(world: World, who: BeingId, thing: Thing, nature: Nature): Sensed {
    const me = world.beings[who];
    const steps = far(me.x, me.z, thing.x, thing.z);
    const eyes = me.looked?.shown ? me.looked : null;
    // in view: near enough, and within the eyes' width of where they were turned
    const bearing = (x: number, z: number): number => Math.atan2(x - me.x, z - me.z);
    const off = eyes ? Math.abs(((bearing(thing.x, thing.z) - bearing(eyes.x, eyes.z) + Math.PI * 3) % (Math.PI * 2)) - Math.PI) : 9;
    const inView = eyes !== null && steps <= SENSES.see && (steps < 1 || off <= (SENSES.wide * Math.PI) / 180);
    const carries = nature.loudness >= SENSES.loudFrom ? round1(nature.loudness / (1 + steps / SENSES.loudCarries)) : 0;
    const old = world.round.candidates.length > 0;
    return {
        name: me.names[thing.id] ?? '?', x: thing.x, z: thing.z, steps: round1(steps),
        ...(carries >= 0.3 && sounds(thing) ? { loud: carries } : {}),
        // its own sound, blurred afresh each turn (the same for the same turn and place)
        ...(steps <= SENSES.hear && sounds(thing) ? { iam: hear(iamOf(thing), steps, seeded(world.turn * 7919 + Number(thing.id.slice(1)) * 31 + (who === 'a' ? 1 : 2))) } : {}),
        ...(steps <= SENSES.feel ? { felt: { warmth: round1(nature.warmth), wetness: round1(nature.wetness), form: formOf(thing) } } : {}),
        ...(inView ? { seen: { colour: thing.colour, brightness: round1(nature.brightness), living: nature.life >= 0.35, form: formOf(thing), ...(LOOKS[thing.kind] ? { looks: LOOKS[thing.kind] } : {}), ...(thing.shows && PICTURES[thing.shows] ? { shows: PICTURES[thing.shows]?.shows } : {}) } } : {}),
        solid: solid(world, thing),
        ...((world.answering[thing.id] ?? -1) > world.turn ? { answering: true as const } : {}),
        ...((world.resonating?.[thing.id]?.until ?? -1) > world.turn ? { resonating: world.resonating?.[thing.id]?.strength ?? 0 } : {}),
        ...(thing.madeBy === who ? { yours: true as const } : {}),
        ...(old && world.round.candidates.includes(thing.id) ? { inPlay: true as const } : {}),
        ...(old && world.round.seer === who && thing.id === world.round.truth ? { true: true as const } : {}),
    };
}

export function sightOf(world: World, who: BeingId): Sight {
    const me = world.beings[who];
    const them = world.beings[other(who)];
    // what the other was doing, if this being's eyes were open and the other was before them in the same place
    const eyes = me.looked?.shown ? me.looked : null;
    const turnedTo = (x: number, z: number): number => Math.atan2(x - me.x, z - me.z);
    const apart = far(me.x, me.z, them.x, them.z);
    const before = eyes !== null && placeOf(them) === placeOf(me) && apart <= SENSES.see && (apart < 1 || Math.abs(((turnedTo(them.x, them.z) - turnedTo(eyes.x, eyes.z) + Math.PI * 3) % (Math.PI * 2)) - Math.PI) <= (SENSES.wide * Math.PI) / 180);
    const deed = them.did && them.did.turn >= world.turn - 3 ? them.did : null;
    const doing = !before ? null : !deed ? 'standing still' : deed.deed === 'touched' ? `touching ${me.names[deed.thing ?? ''] ?? 'something'} at ${(deed.at ?? []).join(' and ')}` : deed.deed === 'sang' ? 'singing' : `its eyes open, looking toward ${deed.x}, ${deed.z}`;
    const ofKey = (key: string): string => (key === nameKey(who) ? 'yourself (I am)' : key === nameKey(other(who)) ? 'the other (you are)' : key.replace(/^is:/, '').replace(':', ' '));
    return {
        turn: world.turn,
        place: { name: placeOf(me), ...PLACES[placeOf(me)] },
        you: { colour: me.colour, x: me.x, z: me.z, gathered: me.energy, canHold: me.holds, glowLastsTurns: me.glowLeft, ...(bloatOf(me) > 0 ? { bloated: bloatOf(me) } : {}) },
        other: { colour: them.colour, x: them.x, z: them.z, place: placeOf(them), withYou: placeOf(them) === placeOf(me), ...(doing ? { seen: { doing } } : {}) },
        // only what is in the place it is in; and a silent thing only while it is being looked at
        things: world.things.filter((t) => placeOf(t) === placeOf(me)).map((t) => ({ thing: t, sensed: sense(world, who, t, natureOf(t)) })).filter(({ thing, sensed }) => sounds(thing) || sensed.seen !== undefined).map(({ sensed }) => sensed),
        heard: me.heard,
        news: me.news,
        garden: { things: world.things.filter(sounds).length, solid: world.things.filter((t) => sounds(t) && solid(world, t)).length, houseOpen: world.houseOpen },
        names: { yours: sayingOf(world.words[nameKey(who)], who), theOthers: sayingOf(world.words[nameKey(other(who))], who), otherAnswering: (world.answering[nameKey(other(who))] ?? -1) > world.turn, youWereCalled: (world.answering[nameKey(who)] ?? -1) > world.turn },
        yourSayings: Object.entries(world.words).flatMap(([key, w]) => {
            const mine = w[who];
            return mine ? [{ of: ofKey(key), phrase: mine.phrase, times: mine.times, state: sayingOf(w, who) }] : [];
        }),
        dictionary: Object.entries(world.words).flatMap(([key, w]) => {
            if (!w.agreed) return [];
            // a word neither stated but both made up: the garden worked out its meaning and told neither
            const madeUp = !w.a && !w.b;
            return [{ means: madeUp ? 'a sound you both made up: the garden knows what it means' : ofKey(key), phrase: w.agreed, how: madeUp ? ('made up between you' as const) : ('stated by you both' as const), ...(madeUp ? { names: world.things.filter((t) => has(t, key)).map((t) => me.names[t.id] ?? '?') } : {}) }];
        }),
        yourSounds: coinedBy(world, who).map((c) => ({
            phrase: c.phrase, saidBeside: c.things.map((id) => me.names[id] ?? '?'),
            theOtherHasMadeItToo: coinedBy(world, other(who)).some((o) => alike(o.phrase, c.phrase)),
            aWordNow: Object.values(world.words).some((w) => w.agreed !== undefined && alike(w.agreed, c.phrase)),
        })),
        lamps: world.lamps.map((l) => ({ x: l.x, z: l.z, lit: l.litUntil > world.turn })),
        around: placeOf(me) === 'garden' ? aroundOf(world, who) : musicOf(world, who),
        ...((me.piano?.length ?? 0) > 0 ? { struck: me.piano } : {}),
        ...(me.looked?.shown ? { eyes: { towards: { x: me.looked.x, z: me.looked.z }, picture: pictureName(me.looked.turn, who) } } : {}),
        ...(world.round.candidates.length > 0 ? { role: world.round.seer === who ? ('seer' as const) : ('reacher' as const) } : {}),
    };
}
