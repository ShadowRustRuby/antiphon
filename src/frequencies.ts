// A record of every note sung, for later study (Phil, 6 December 2026: "It would be good to have a record of the
// frequencies used during each conversation for later analysis"). One row to a note: when it was sung and by whom, in
// which round and role, on which voice, its frequency where it began and ended as sung and as heard (or that it was
// lost on the way), and how long it was. It is worked out from a run's events alone, so it can be made for any run at
// any time, and is written beside the run after every turn.
//
//   bun src/frequencies.ts --run <name>     writes runs/<name>/frequencies.csv and prints a short count by voice
import { hertz, hertzAtEnd, VOICES } from './voice';
import { apply, BEFORE, type Event } from './world';

export interface Row {
    readonly turn: number;
    readonly round: number;
    readonly who: string;
    readonly role: 'seer' | 'reacher';
    /** which song of the run this is, and which note of the song (both from 1) */
    readonly song: number;
    readonly note: number;
    readonly voice: string;
    readonly pitch: number;
    readonly hzFrom: number;
    readonly hzTo: number;
    readonly seconds: number;
    readonly slide: number;
    readonly distance: number | null;
    /** as the other heard it; empty where the note was lost */
    readonly heardPitch: number | null;
    readonly heardHzFrom: number | null;
    readonly heardHzTo: number | null;
    readonly heardSeconds: number | null;
}

/** every note of every song in a run, in order */
export function frequencies(events: readonly Event[]): Row[] {
    const rows: Row[] = [];
    let world = BEFORE;
    let song = 0;
    for (const event of events) {
        if (event.type === 'sang') {
            song++;
            // a run from before the lost notes were kept has none recorded: its heard notes are then matched in order
            const lost = new Set(event.lost ?? []);
            let at = 0;
            for (const [k, sung] of event.phrase.entries()) {
                const heard = lost.has(k) ? undefined : event.heard[at++];
                rows.push({
                    turn: world.turn, round: world.round.number, who: event.who, role: world.round.seer === event.who ? 'seer' : 'reacher', song, note: k + 1,
                    voice: sung.voice, pitch: sung.pitch, hzFrom: hertz(sung.voice, sung.pitch), hzTo: hertzAtEnd(sung.voice, sung.pitch, sung.slide), seconds: sung.length, slide: sung.slide,
                    distance: event.distance ?? null,
                    heardPitch: heard?.pitch ?? null, heardHzFrom: heard ? hertz(heard.voice, heard.pitch) : null, heardHzTo: heard ? hertzAtEnd(heard.voice, heard.pitch, heard.slide) : null, heardSeconds: heard?.length ?? null,
                });
            }
        }
        world = apply(world, event);
    }
    return rows;
}

const COLUMNS = ['turn', 'round', 'who', 'role', 'song', 'note', 'voice', 'pitch', 'hzFrom', 'hzTo', 'seconds', 'slide', 'distance', 'heardPitch', 'heardHzFrom', 'heardHzTo', 'heardSeconds'] as const;

/** the record as a sheet: a heading row, then a row to a note */
export function sheet(rows: readonly Row[]): string {
    return [COLUMNS.join(','), ...rows.map((row) => COLUMNS.map((c) => row[c] ?? '').join(','))].join('\n') + '\n';
}

/** how many notes each being sang on each voice, and between which frequencies */
export function summary(rows: readonly Row[]): string[] {
    const lines: string[] = [];
    for (const who of [...new Set(rows.map((r) => r.who))].sort()) {
        for (const voice of VOICES) {
            const mine = rows.filter((r) => r.who === who && r.voice === voice);
            if (mine.length === 0) continue;
            const all = mine.flatMap((r) => [r.hzFrom, r.hzTo]);
            lines.push(`${who} ${voice}: ${mine.length} notes, ${Math.min(...all)} to ${Math.max(...all)} Hz, ${mine.filter((r) => r.heardPitch === null).length} lost`);
        }
    }
    return lines;
}

if (import.meta.main) {
    const name = process.argv[process.argv.indexOf('--run') + 1] ?? '';
    if (!/^[a-z0-9][a-z0-9-]{0,40}$/.test(name)) throw new Error('usage: bun src/frequencies.ts --run <name>');
    const dir = `${import.meta.dir}/../runs/${name}`;
    const events: Event[] = (await Bun.file(`${dir}/events.jsonl`).text()).split('\n').filter(Boolean).map((line) => JSON.parse(line));
    const rows = frequencies(events);
    await Bun.write(`${dir}/frequencies.csv`, sheet(rows));
    console.log(`${rows.length} notes in ${new Set(rows.map((r) => r.song)).size} songs written to ${dir}/frequencies.csv`);
    for (const line of summary(rows)) console.log(line);
}
