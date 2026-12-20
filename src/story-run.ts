// A run as the story page reads it (public/story.html): every event, since the world is rebuilt from all of them and
// none can be left out without changing it; and of each thought only whose it was, its mind, its part and its words.
// The ways each thought repeats, its tokens, what it did and what it was following are left behind: they are most of
// the file, and the page does not show them. Nothing else of the run is read: not its memories, knowledge, forgotten
// things or pictures; where a thought names one of its pictures by its file, that mention is taken out, since the page has
// no such picture to show. Used by the local server (serve.ts, /run.json) and the publishing build (tools/build-story.ts).
import { readdir, stat } from 'node:fs/promises';
import type { Event } from './world';

export interface StoryThought {
    readonly who: string;
    readonly mind: string;
    readonly role?: string;
    readonly thought: string;
}
export interface StoryRun {
    readonly events: readonly Event[];
    readonly thoughts: readonly StoryThought[];
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** a thought's mention of a picture it was shown, by its file: " (picture sight/t675-b.png)" */
const PICTURE = /\s*\(picture sight\/[^)]*\)/g;

/** a run trimmed to what the story reads; thoughts stay in their order, one to a turn, as the viewer pairs them */
export function trimRun(events: readonly unknown[], thoughts: readonly unknown[]): StoryRun {
    return {
        events: events.filter(isRecord) as unknown as Event[],
        thoughts: thoughts.filter(isRecord).map((t) => ({
            who: String(t.who ?? ''),
            mind: String(t.mind ?? ''),
            ...(typeof t.role === 'string' ? { role: t.role } : {}),
            thought: typeof t.thought === 'string' ? t.thought.replace(PICTURE, '') : '',
        })),
    };
}

async function lines(path: string): Promise<unknown[]> {
    const file = Bun.file(path);
    return (await file.exists()) ? (await file.text()).split('\n').filter(Boolean).map((line): unknown => JSON.parse(line)) : [];
}

/** a run's folder read and trimmed: only its events and thoughts files are opened */
export async function readRun(dir: string): Promise<StoryRun> {
    return trimRun(await lines(`${dir}/events.jsonl`), await lines(`${dir}/thoughts.jsonl`));
}

/** the name of the run lived most recently: the one whose events were last written; undefined where there is none */
export async function latestRun(runsDir: string): Promise<string | undefined> {
    let latest: { name: string; at: number } | undefined;
    for (const entry of await readdir(runsDir, { withFileTypes: true }).catch(() => [])) {
        if (!entry.isDirectory()) continue;
        const at = (await stat(`${runsDir}/${entry.name}/events.jsonl`).catch(() => undefined))?.mtimeMs;
        if (at !== undefined && (latest === undefined || at > latest.at)) latest = { name: entry.name, at };
    }
    return latest?.name;
}
