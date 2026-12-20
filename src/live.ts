// The garden lived without turns (Phil, 9 December 2026: "Can we allow them to run without turns if they have two
// agents (in one body) one that listens and absorbs all the time and the other that acts on retained info?").
//
// Time passes in beats. At each beat both beings sense the same moment. Each being is two minds in one body:
//   - its listening half (a quick mind) takes in every beat and stores it: it writes the notes of what happened, says
//     in a line what it has taken in, and decides whether its other half should be woken. It never acts, and it does
//     not judge what the notes add up to;
//   - its forebrain (a thoughtful mind) is woken by the listener, or after a few quiet beats. It distils: from what
//     has been stored it works out what is now known and what methods work, and keeps those (Phil: "The thing that the
//     memory does is store, the main 'forebrain' can distil and produce a knowledge base from stored memory"). And it
//     acts: it thinks while the beats go on, and what it decides is done in whichever beat its answer arrives. So the
//     two beings may act in the same beat: sing at once, or one play while the other sings.
// Thinking takes real time, so the acting half answers a moment that has since moved on a little; whatever no longer
// holds (a thing now out of reach) simply does not come off, and it is told so.
//
//   bun src/live.ts --run <name> --beats <how many> [--a smart] [--b smart] [--listener fast] [--seed <number>]
//
// The run's folder is the same as for turns (run.ts) and the two ways of living a run may follow one another.
import { appendFile } from 'node:fs/promises';
import { frequencies, sheet } from './frequencies';
import { seeded } from './hearing';
import { cameToKnow, knownSince, succeeded, waysOf } from './memory';
import { ask, BRIEF, plain, readReply, recalledFor, sibling, SIBLINGS, tokensAbout, written, type Mind, type Reply, type Sibling } from './mind';
import { cameOff, open, photograph, pictured } from './run';
import { keepForgotten, writeTree } from './tree';
import { act, apply, BEINGS, endOfTurn, sightOf, upkeep, WAY_GIFT, worldOf, type BeingId, type Event, type World } from './world';

/** how many quiet beats the acting half is left before it is woken anyway, and how many of the listener's lines it is handed */
export const LIVE = { quiet: 3, handed: 6 } as const;

const NO_TURNS = `

Living without turns:
- Here there are no turns. Time passes in moments, a few seconds each; wherever the text above says "turn", read "moment". Both of you may act in the same moment, so the two of you can sound together.
- You are one being with two halves. The listening half takes in every moment and stores it as notes. The forebrain is woken when there is something worth doing: it distils what has been stored into what you know and the ways that work, thinks for a few moments, and acts.`;

/** what the listening half is told besides the brief, and how it answers */
export const LISTENING = `${BRIEF}${NO_TURNS}

You are the listening half. You cannot move, sing, touch or do anything in the world: ignore the "do" list above. Each moment you are given what the being senses now, what your forebrain was last handed, and whether it is already thinking. Your work is to store: write down plainly what happened this moment that was not so before (what was heard and from where, what was touched and what it gave, what changed), with its numbers, and without deciding what it means. Knowledge and ways are your forebrain's to write, from what you store. Write nothing when nothing happened. Then decide whether to wake your forebrain: wake it when something has changed that is worth acting on, not every moment.

Answer with one JSON object and nothing else:
{
  "absorbed": "one or two sentences: what you took in this moment that your forebrain should know",
  "wake": true or false,
  "remember": [ {"text":"a note of what happened", "ties":[{"to":"m3","why":"why"}]} ]
}`;

/** what the forebrain is told besides the brief */
export const ACTING = `${BRIEF}${NO_TURNS}

You are the forebrain. You are given what the being senses now, the notes that come to mind, and what your listening half took in over the moments since you last acted ("fromYourListeningHalf", oldest first). You have two works. First, distil: from what has been stored, say what is now known and which branch of your tree it belongs in ("know") and what methods work ("way"), put right or move anything known that has proved wrong or sits in the wrong place ("reviseKnow", "reviseWay"), file whatever is still unfiled, and tidy notes that have grown into a tangle ("revise", "link"). You need not write notes of what happened: your listening half does that. Second, act. While you think, a few moments pass: by the time what you decide is done, things may have moved a little. Answer as set out above.`;

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isSibling = (v: string): v is Sibling => SIBLINGS.some((s) => s === v);
const mindNamed = (name: string): Mind => (isSibling(name) ? sibling(name) : plain);

/** an acting half at its thinking: what it was asked, and its answer once it has one */
interface Thinking { readonly asked: string; answer?: unknown; trouble?: string; done: boolean }
/** what is carried from beat to beat while this runner lives (a thought under way is lost if the runner is stopped) */
export interface Halves { thinking: Record<BeingId, Thinking | null>; quiet: Record<BeingId, number>; handed: Record<BeingId, string[]> }
export const fresh = (): Halves => ({ thinking: { a: null, b: null }, quiet: { a: LIVE.quiet, b: LIVE.quiet }, handed: { a: [], b: [] } });

export interface Minds { readonly listener: Mind; readonly listenerName: string; readonly actor: Record<BeingId, Mind>; readonly actorName: Record<BeingId, string> }

/**
 * one beat of a run: both listening halves take the moment in (unless `listen` is false: a closing beat, in which only
 * answers already on their way are done); any acting half whose answer has come acts; any that should be woken is set
 * thinking. Returns the world after it
 */
export async function beat(dir: string, seed: number, minds: Minds, halves: Halves, listen = true, eyes = false): Promise<World> {
    const run = await open(dir, seed);
    let world = worldOf(run.events);
    const happened: Event[] = [];
    const add = (...events: Event[]): void => { for (const e of events) { happened.push(e); world = apply(world, e); } };
    add(...upkeep(world, seeded(seed + run.events.length * 104729)));
    if (!world.live) add({ type: 'mode', live: true });
    add({ type: 'beat', n: run.events.filter((e) => e.type === 'beat').length + 1 });

    // both sense the same moment, and their listening halves take it in together
    const sights = { a: sightOf(world, 'a'), b: sightOf(world, 'b') };
    const recalled = { a: recalledFor(run.memory.a, sights.a), b: recalledFor(run.memory.b, sights.b) };
    const listening = async (who: BeingId): Promise<{ asked: string; answer: unknown; trouble: string }> => {
        if (!listen) return { asked: '', answer: {}, trouble: '' };
        const base: unknown = JSON.parse(ask(sights[who], recalled[who], run.memory[who]));
        const asked = JSON.stringify({ ...(isRecord(base) ? base : {}), yourActingHalf: halves.thinking[who] ? 'is already thinking: it cannot be woken again until it has acted' : 'is at rest', whatItWasLastHanded: halves.handed[who] });
        try {
            return { asked, answer: await minds.listener(LISTENING, asked), trouble: '' };
        } catch (e) {
            return { asked, answer: {}, trouble: e instanceof Error ? e.message : String(e) };
        }
    };
    const [heardA, heardB] = await Promise.all([listening('a'), listening('b')]);
    const listened = { a: heardA, b: heardB };
    // what was sensed has been taken in
    add({ type: 'sensed', who: 'a' }, { type: 'sensed', who: 'b' });

    const lines: string[] = [];
    const memoryBefore = { a: run.memory.a, b: run.memory.b };
    // who goes first changes from beat to beat, so neither always acts into the other's wake
    const order: readonly BeingId[] = world.turn % 4 < 2 ? BEINGS : [...BEINGS].reverse();
    for (const who of order) {
        const said = isRecord(listened[who].answer) ? listened[who].answer : {};
        const absorbed = typeof said.absorbed === 'string' ? said.absorbed.slice(0, 400) : '';
        // the listening half's notes and ways are written (its reply has no deeds in it)
        // (the listening half stores, and only stores: notes, no knowledge and no ways)
        const kept: Reply = { ...readReply({ remember: said.remember }), thought: absorbed };
        if (listen) run.memory[who] = written(run.memory[who], kept, recalled[who].map((r) => r.memo.id), sights[who].turn);
        if (absorbed) halves.handed[who] = [...halves.handed[who], absorbed].slice(-LIVE.handed);
        halves.quiet[who]++;

        // an acting half whose answer has come: what it decided is done now
        const thought = halves.thinking[who];
        let acted: Reply | null = null;
        let came: { mine: string[]; shared: string[] } = { mine: [], shared: [] };
        const from = happened.length;
        if (thought?.done) {
            acted = readReply(thought.answer);
            const next = seeded(seed + (run.events.length + happened.length) * 7919);
            for (const intent of acted.intents) add(...act(world, who, intent, next));
            const knewBefore = run.memory[who].nextFact ?? 1;
            run.memory[who] = written(run.memory[who], acted, [], sights[who].turn);
            came = cameOff(happened.slice(from), world, who, run.events);
            // coming to know something is a thing that came off too: the ways it was following earn by it
            came = { ...came, mine: [...came.mine, ...knownSince(run.memory[who], knewBefore).map(cameToKnow)] };
            run.memory[who] = succeeded(run.memory[who], came.mine, acted.thought, acted.following, sights[who].turn);
            if (came.shared.length > 0) {
                const them = who === 'a' ? 'b' : 'a';
                run.memory[them] = succeeded(run.memory[them], came.shared.map((s) => `${s} (the other completed it; you had done your part before)`), '', [], sights[who].turn);
            }
            halves.thinking[who] = null;
            halves.quiet[who] = 0;
            halves.handed[who] = [];
        } else if (listen && !thought && (said.wake === true || halves.quiet[who] >= LIVE.quiet)) {
            // woken: it is asked now, and thinks while the beats go on
            const base: unknown = JSON.parse(ask(sights[who], recalled[who], run.memory[who]));
            const asked = JSON.stringify({ ...(isRecord(base) ? base : {}), fromYourListeningHalf: halves.handed[who] });
            const thinking: Thinking = { asked, done: false };
            halves.thinking[who] = thinking;
            const seen = await pictured(dir, sights[who], eyes);
            void minds.actor[who](ACTING, seen ? asked.replace('{', '{"yourEyes":"A picture is given you with this: it is what your eyes saw when you opened them, from where you were, looking where you looked.",') : asked, seen).then((answer) => { thinking.answer = answer; }, (e: unknown) => { thinking.trouble = e instanceof Error ? e.message : String(e); }).finally(() => { thinking.done = true; });
        }
        run.memory[who] = { ...run.memory[who], dictionary: sightOf(world, who).dictionary };
        add(...endOfTurn(world, who));
        // a way kept lets it hold more (as in run.ts)
        const [ways, rewarded] = [waysOf(run.memory[who]).length, world.beings[who].waysRewarded ?? 0];
        if (ways > rewarded) {
            add({ type: 'grew', who, by: (ways - rewarded) * WAY_GIFT, ways });
            add({ type: 'told', who, news: `Keeping ${ways - rewarded === 1 ? 'a way' : `${ways - rewarded} ways`} has let you hold more: you can hold ${world.beings[who].holds} now.` });
        }
        const tokens = (name: string, brief: string, asked: string, answer: unknown): { in: number; out: number } => (name === 'plain' || !asked ? { in: 0, out: 0 } : tokensAbout(brief, asked, answer));
        const [l, a] = [tokens(minds.listenerName, LISTENING, listened[who].asked, listened[who].answer), acted && thought ? tokens(minds.actorName[who], ACTING, thought.asked, thought.answer) : { in: 0, out: 0 }];
        const trouble = [listened[who].trouble, thought?.done ? thought.trouble : ''].filter(Boolean).join('; ');
        lines.push(JSON.stringify({
            turn: sights[who].turn, who, mind: acted ? minds.actorName[who] : minds.listenerName, role: acted ? 'acting' : halves.thinking[who] ? 'listening (its acting half is thinking)' : 'listening',
            thought: acted ? acted.thought : absorbed, did: acted ? acted.intents.map((i) => i.do) : [],
            ways: waysOf(run.memory[who]).map((w) => ({ id: w.id, text: w.text, worked: w.worked })), following: acted?.following ?? [], cameOff: came.mine,
            tokens: { in: l.in + a.in, out: l.out + a.out }, ...(trouble ? { trouble } : {}),
        }));
    }
    await appendFile(`${dir}/events.jsonl`, happened.map((e) => `${JSON.stringify(e)}\n`).join(''));
    for (const who of BEINGS) {
        await Bun.write(`${dir}/memory-${who}.json`, `${JSON.stringify(run.memory[who], null, 2)}\n`);
        await writeTree(dir, who, run.memory[who]);
        await keepForgotten(dir, who, memoryBefore[who], run.memory[who]);
    }
    await Bun.write(`${dir}/frequencies.csv`, sheet(frequencies([...run.events, ...happened])));
    await appendFile(`${dir}/thoughts.jsonl`, lines.map((line) => `${line}\n`).join(''));
    // a being that opened its eyes this beat has its picture taken, for its forebrain when it is next woken
    for (const who of BEINGS) await photograph(dir, sights[who].turn + (order.indexOf(who)), who, happened, eyes);
    return world;
}

if (import.meta.main) {
    const args = new Map<string, string>();
    for (let i = 2; i + 1 < process.argv.length; i += 2) args.set((process.argv[i] ?? '').replace(/^--/, ''), process.argv[i + 1] ?? '');
    const name = args.get('run') ?? '';
    if (!/^[a-z0-9][a-z0-9-]{0,40}$/.test(name)) throw new Error('usage: bun src/live.ts --run <name> --beats <n> [--a smart] [--b smart] [--listener fast] [--seed <n>]');
    const seed = Number(args.get('seed') ?? 1);
    const actorName: Record<BeingId, string> = { a: args.get('a') ?? 'plain', b: args.get('b') ?? 'plain' };
    const listenerName = args.get('listener') ?? (actorName.a === 'plain' && actorName.b === 'plain' ? 'plain' : 'fast');
    const minds: Minds = { listener: mindNamed(listenerName), listenerName, actor: { a: mindNamed(actorName.a), b: mindNamed(actorName.b) }, actorName };
    const dir = `${import.meta.dir}/../runs/${name}`;
    const halves = fresh();
    const said = (world: World, what: string): void => console.log(`${what} · turn ${world.turn} · a ${halves.thinking.a ? 'thinking' : 'at rest'} · b ${halves.thinking.b ? 'thinking' : 'at rest'}`);
    for (let n = 0; n < Number(args.get('beats') ?? 4); n++) said(await beat(dir, seed, minds, halves, true, args.get('eyes') === 'true'), `beat ${n + 1}`);
    // thoughts still under way are waited for and done in a last beat, so that nothing decided is thrown away
    const waiting = BEINGS.map((who) => halves.thinking[who]).filter((t): t is Thinking => t !== null);
    if (waiting.length > 0) {
        while (waiting.some((t) => !t.done)) await Bun.sleep(500);
        said(await beat(dir, seed, minds, halves, false), 'the closing beat');
    }
}
