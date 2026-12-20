// Runs the garden: turn by turn, each being in its turn, saving after every turn so a run can be stopped at any moment
// and taken up again, by the same minds or by others.
//
//   bun src/run.ts --run <name> --turns <how many> [--a plain|fast|standard|smart|local] [--b ...] [--seed <number>]
//
// A run is a folder under runs/: events.jsonl (everything that happened, in order: the world is what these add up to),
// memory-a.json and memory-b.json (each being's notes and links), frequencies.csv (every note sung, in hertz, as sung
// and as heard), and thoughts.jsonl (what each said it made of its
// turn, and whose mind it was: for the person watching, never shown to the other being).
import { appendFile, mkdir } from 'node:fs/promises';
import { picture } from './eye';
import { frequencies, sheet } from './frequencies';
import { seeded } from './hearing';
import { cameToKnow, knownSince, succeeded, waysOf, EMPTY, type Memory } from './memory';
import { ask, BRIEF, plain, readReply, recalledFor, sibling, SIBLINGS, tokensAbout, written, type Mind, type Sibling } from './mind';
import { keepForgotten, writeTree } from './tree';
import { act, apply, begin, BEINGS, endOfTurn, sightOf, upkeep, WAY_GIFT, worldOf, type BeingId, type Event, type World } from './world';

const isSibling = (v: string): v is Sibling => SIBLINGS.some((s) => s === v);
const mindNamed = (name: string): Mind => (isSibling(name) ? sibling(name) : plain);

export interface Run {
    readonly dir: string;
    readonly events: Event[];
    readonly memory: Record<BeingId, Memory>;
}

async function read<T>(path: string, otherwise: T): Promise<T> {
    const file = Bun.file(path);
    if (!(await file.exists())) return otherwise;
    const kept: T = await file.json();
    return kept;
}

/** a run taken up from its folder, or begun there if the folder is new */
export async function open(dir: string, seed: number): Promise<Run> {
    await mkdir(dir, { recursive: true });
    const log = Bun.file(`${dir}/events.jsonl`);
    const events: Event[] = (await log.exists()) ? (await log.text()).split('\n').filter(Boolean).map((line) => JSON.parse(line)) : [];
    if (events.length === 0) {
        const first = begin(seeded(seed));
        events.push(first);
        await appendFile(`${dir}/events.jsonl`, `${JSON.stringify(first)}\n`);
    }
    return { dir, events, memory: { a: await read(`${dir}/memory-a.json`, EMPTY), b: await read(`${dir}/memory-b.json`, EMPTY) } };
}

/** what came off in a turn, in plain words: for the being whose turn it was, and of that what is the other's success too */
export function cameOff(happened: readonly Event[], world: World, who: BeingId, earlier: readonly Event[] = []): { mine: string[]; shared: string[] } {
    const mine: string[] = [];
    const shared: string[] = [];
    const name = (id: string): string => world.beings[who].names[id] ?? 'a thing';
    for (const e of happened) {
        if (e.type === 'defined') shared.push(e.key.startsWith('being:') ? 'A sound became a name: you both say it alike now.' : e.key.startsWith('form:') || e.key.startsWith('colour:') ? 'A sound you each made up became a word: the garden worked out what it means from the things you said it beside.' : 'A sound became a word: you both say it alike now.');
        if (e.type === 'opened') shared.push('Every thing in the garden became solid and the door of the house opened.');
        if (e.type === 'changed') mine.push(`A word you sang changed ${name(e.thing)}: it is a different thing now.`);
        // a thing found to sound counts once, the first time: after that it is only playing
        if (e.type === 'pressed' && e.who === who && !earlier.some((was) => was.type === 'pressed' && was.who === who) && !mine.some((m) => m.includes('sounded when you touched'))) mine.push(`${name(e.thing)} sounded when you touched it.`);
        if (e.type === 'resounded' && e.who === who && !earlier.some((was) => was.type === 'resounded' && was.who === who)) mine.push(`${name(e.thing)} rang by itself when you sang near it.`);
        if (e.type === 'entered') mine.push(`You passed through a door into ${e.place === 'garden' ? 'the garden' : 'a room of the house'}.`);
        if (e.type === 'answered' && e.key.includes('+') && e.things.length > 0) mine.push(`Two words sung in one breath were answered by ${e.things.length === 1 ? 'the one thing' : `the ${e.things.length} things`} that are both.`);
    }
    return { mine: [...shared, ...mine], shared };
}

/** one being's turn: it is shown what is before it and what it recalls, answers, and what comes of it is kept */
/** the picture of what a being saw, if real sight is on, its eyes were opened last turn and the picture was taken */
export async function pictured(dir: string, sight: { readonly eyes?: { readonly picture: string } }, eyes: boolean): Promise<string | undefined> {
    const path = eyes && sight.eyes ? `${dir}/${sight.eyes.picture}` : '';
    return path && (await Bun.file(path).exists()) ? path : undefined;
}
/** takes the picture of what a being's eyes saw on the turn it opened them (its viewer's server must be running); a picture that cannot be taken is only a sight not given */
export async function photograph(dir: string, turnNumber: number, who: BeingId, happened: readonly Event[], eyes: boolean): Promise<void> {
    if (!eyes || !happened.some((e) => e.type === 'looked' && e.who === who)) return;
    await picture(dir.split('/').filter(Boolean).at(-1) ?? '', turnNumber, who).catch((problem: unknown) => console.error(`the picture could not be taken: ${String(problem).slice(0, 200)}`));
}

export async function turn(run: Run, who: BeingId, mind: Mind, mindName: string, seed: number, eyes = false): Promise<World> {
    let world = worldOf(run.events);
    // what the garden itself does between turns (the house furnished when its door has opened)
    const before = upkeep(world, seeded(seed + run.events.length * 104729));
    if (before.length > 0) {
        run.events.push(...before);
        await appendFile(`${run.dir}/events.jsonl`, before.map((e) => `${JSON.stringify(e)}\n`).join(''));
        world = worldOf(run.events);
    }
    // a run that was being lived without turns (live.ts) goes back to turns
    if (world.live) {
        const back: Event = { type: 'mode', live: false };
        run.events.push(back);
        await appendFile(`${run.dir}/events.jsonl`, `${JSON.stringify(back)}\n`);
        world = apply(world, back);
    }
    const sight = sightOf(world, who);
    const recalled = recalledFor(run.memory[who], sight);
    let answer: unknown = {};
    let trouble = '';
    const seen = await pictured(run.dir, sight, eyes);
    const asking = ask(sight, recalled, run.memory[who], seen !== undefined);
    try {
        answer = await mind(BRIEF, asking, seen);
    } catch (e) {
        // a mind that fails to answer loses its turn; the garden goes on
        trouble = e instanceof Error ? e.message : String(e);
    }
    const reply = readReply(answer);
    // chance for this turn comes from the seed and how far the run has got, so a turn taken again falls the same way
    const next = seeded(seed + run.events.length * 7919);
    const happened: Event[] = [];
    for (const intent of reply.intents) {
        for (const event of act(world, who, intent, next)) {
            happened.push(event);
            world = apply(world, event);
        }
    }
    for (const event of endOfTurn(world, who)) {
        happened.push(event);
        world = apply(world, event);
    }
    const knewBefore = run.memory[who].nextFact ?? 1;
    const memoryBefore = run.memory[who];
    run.memory[who] = written(run.memory[who], reply, recalled.map((r) => r.memo.id), sight.turn);
    // a way kept lets it hold more: one more for each way beyond the most it has been rewarded for before (so ways
    // kept before this was so are rewarded at its next turn). It is told at its next turn
    const [kept, rewarded] = [waysOf(run.memory[who]).length, world.beings[who].waysRewarded ?? 0];
    if (kept > rewarded) {
        const grew: Event = { type: 'grew', who, by: (kept - rewarded) * WAY_GIFT, ways: kept };
        world = apply(world, grew);
        const told: Event = { type: 'told', who, news: `Keeping ${kept - rewarded === 1 ? 'a way' : `${kept - rewarded} ways`} has let you hold more: you can hold ${world.beings[who].holds} now.` };
        world = apply(world, told);
        happened.push(grew, told);
    }
    run.events.push(...happened);
    // what came off this turn is kept for the being to be shown at its next, and counted to the ways it said it was
    // following; a word agreed or the house opened is the other's success too, whoever's saying completed it
    const cameOfEvents = cameOff(happened, world, who, run.events.slice(0, run.events.length - happened.length));
    // coming to know something is a thing that came off too: the ways it was following earn by it
    const came = { ...cameOfEvents, mine: [...cameOfEvents.mine, ...knownSince(run.memory[who], knewBefore).map(cameToKnow)] };
    run.memory[who] = { ...run.memory[who], dictionary: sightOf(world, who).dictionary };
    run.memory[who] = succeeded(run.memory[who], came.mine, reply.thought, reply.following, sight.turn);
    if (came.shared.length > 0) {
        const them = who === 'a' ? 'b' : 'a';
        run.memory[them] = succeeded(run.memory[them], came.shared.map((s) => `${s} (the other's turn completed it; you had done your part before)`), '', [], sight.turn);
        await Bun.write(`${run.dir}/memory-${them}.json`, `${JSON.stringify(run.memory[them], null, 2)}\n`);
    }
    await appendFile(`${run.dir}/events.jsonl`, happened.map((e) => `${JSON.stringify(e)}\n`).join(''));
    await Bun.write(`${run.dir}/memory-${who}.json`, `${JSON.stringify(run.memory[who], null, 2)}\n`);
    await writeTree(run.dir, who, run.memory[who]);
    await keepForgotten(run.dir, who, memoryBefore, run.memory[who]);
    await photograph(run.dir, sight.turn, who, happened, eyes);
    // the record of every note's frequency, kept up to date beside the run
    await Bun.write(`${run.dir}/frequencies.csv`, sheet(frequencies(run.events)));
    await appendFile(`${run.dir}/thoughts.jsonl`, `${JSON.stringify({ turn: sight.turn, who, mind: mindName, role: sight.role, thought: reply.thought, did: reply.intents.map((i) => i.do), ways: waysOf(run.memory[who]).map((w) => ({ id: w.id, text: w.text, worked: w.worked })), following: reply.following, cameOff: came.mine, tokens: mindName === 'plain' ? { in: 0, out: 0 } : tokensAbout(BRIEF, asking, answer), ...(trouble ? { trouble } : {}) })}\n`);
    return world;
}

if (import.meta.main) {
    const args = new Map<string, string>();
    for (let i = 2; i + 1 < process.argv.length; i += 2) args.set((process.argv[i] ?? '').replace(/^--/, ''), process.argv[i + 1] ?? '');
    const name = args.get('run') ?? '';
    if (!/^[a-z0-9][a-z0-9-]{0,40}$/.test(name)) throw new Error('usage: bun src/run.ts --run <name> --turns <n> [--a plain|fast|standard|smart|local] [--b ...] [--seed <n>]');
    const seed = Number(args.get('seed') ?? 1);
    const names: Record<BeingId, string> = { a: args.get('a') ?? 'plain', b: args.get('b') ?? 'plain' };
    for (let n = 0; n < Number(args.get('turns') ?? 2); n++) {
        // taken up afresh from its folder each turn: a setting changed from the viewer meanwhile is then in force
        const run = await open(`${import.meta.dir}/../runs/${name}`, seed);
        const who = BEINGS[worldOf(run.events).turn % 2] ?? 'a';
        const world = await turn(run, who, mindNamed(names[who]), names[who], seed, args.get('eyes') === 'true');
        console.log(`turn ${world.turn}: ${who} (${names[who]}) · round ${world.round.number} · blooms ${world.blooms} · misses ${world.misses}`);
    }
}
