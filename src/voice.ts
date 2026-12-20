// The three voice boxes (Phil, 6 December 2026: "their only means of communication ... they would have three voice
// boxes. one like the dove and two like the songbirds"). A being sings a phrase of notes; each note is on one voice, at
// a height in that voice's range, held for a while, and may slide up or down as it sounds. Singing costs breath: a turn
// has only so much. What the other hears is not what was sung: hearing.ts blurs it. Nothing here makes a sound; the
// viewer turns notes into sound for whoever is watching.

/** the dove coos low and can slide; the two songbird voices whistle high and quick */
export const VOICES = ['dove', 'first', 'second'] as const;
export type VoiceName = (typeof VOICES)[number];

export interface Note {
    readonly voice: VoiceName;
    /** how high, within the voice's own range: 0 its lowest, 1 its highest */
    readonly pitch: number;
    /** how long it is held, seconds */
    readonly length: number;
    /** how it moves as it sounds: -1 falling, 0 held, 1 rising */
    readonly slide: number;
}

/** the breath a being has for one turn's singing (seconds of sound), and the most notes a phrase may have */
export const BREATH = { seconds: 6, notes: 12, shortest: 0.1, longest: 1.5 } as const;

/**
 * each voice's reach in hertz, for the sound the watcher hears and for the record of frequencies kept of every song
 * (frequencies.ts): the dove coos about as a collared dove or a woodpigeon does; the two songbird voices whistle where
 * a thrush and a small finch do, overlapping a little. A pitch of 0 is the low end and 1 the high, evenly by musical
 * interval (so half-way is the geometric middle, not the arithmetic one)
 */
export const REACH: Readonly<Record<VoiceName, { readonly low: number; readonly high: number }>> = {
    dove: { low: 320, high: 640 },
    first: { low: 1800, high: 4200 },
    second: { low: 3400, high: 7200 },
};
/** how far a full slide carries a note from where it began: a third of an octave */
export const SLIDE_OCTAVES = 1 / 3;

/** the frequency of a pitch on a voice, hertz */
export const hertz = (voice: VoiceName, pitch: number): number => Math.round(REACH[voice].low * (REACH[voice].high / REACH[voice].low) ** within(0, 1, pitch) * 10) / 10;
/** where a note ends, having slid as it sounded, hertz */
export const hertzAtEnd = (voice: VoiceName, pitch: number, slide: number): number => Math.round(hertz(voice, pitch) * 2 ** (within(-1, 1, slide) * SLIDE_OCTAVES) * 10) / 10;

const within = (low: number, high: number, v: number): number => Math.min(high, Math.max(low, v));
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isVoice = (v: unknown): v is VoiceName => VOICES.some((name) => name === v);

/** a note from anything: none if it names no voice; its numbers held within what a voice can do */
export function readNote(from: unknown): Note | null {
    if (!isRecord(from) || !isVoice(from.voice)) return null;
    const number = (v: unknown, otherwise: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : otherwise);
    return {
        voice: from.voice,
        pitch: within(0, 1, number(from.pitch, 0.5)),
        length: within(BREATH.shortest, BREATH.longest, number(from.length, 0.3)),
        slide: within(-1, 1, number(from.slide, 0)),
    };
}

/** a phrase from anything: its notes in order, cut off where the turn's breath or the count of notes runs out */
export function readPhrase(from: unknown): Note[] {
    if (!Array.isArray(from)) return [];
    const phrase: Note[] = [];
    let spent = 0;
    for (const raw of from) {
        const note = readNote(raw);
        if (!note) continue;
        if (phrase.length >= BREATH.notes || spent + note.length > BREATH.seconds + 1e-9) break;
        phrase.push(note);
        spent += note.length;
    }
    return phrase;
}
