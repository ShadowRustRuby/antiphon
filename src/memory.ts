// A being's memory (Phil, 6 December 2026: "we need to be able to ... save state and so some form of semantic link
// memory will be important"). A being keeps nothing in its head between turns: everything it knows is here, as short
// notes it writes for itself and links it draws between them ("three rising coos" - came before - "it went to the blue
// stone"; "rising" - might mean - "come"). So the whole of a being can be saved, stopped, carried to another model and
// started again. Each turn it is handed only the notes that bear on what is before it: recall starts from the words of
// what it now sees and hears, and spreads along the links, so a note is found by what it is tied to and not only by
// the words in it. Nothing here needs a model or the network.

export interface Memo {
    readonly id: string;
    readonly text: string;
    /** the turn it was written, and the turn it was last written or recalled: what is used stays near the top */
    readonly made: number;
    readonly touched: number;
}

export interface Link {
    readonly from: string;
    readonly to: string;
    /** why they are tied, in the being's own words */
    readonly why: string;
}

export interface Memory {
    readonly memos: readonly Memo[];
    readonly links: readonly Link[];
    readonly next: number;
    /** the ways it has found to work (none, in a memory from before there were ways) */
    readonly ways?: readonly Way[];
    readonly nextWay?: number;
    /** what last came off, until it has been shown it */
    readonly justWorked?: Success;
    /** what it has come to know: distilled from its notes into a few plain statements, all put before it always (none, in a memory from before there was any) */
    readonly knowledge?: readonly Fact[];
    readonly nextFact?: number;
    /** the branches of its knowledge it has asked to have open before it */
    readonly open?: readonly string[];
    /** its dictionary: every word the two have made, as it stood at its last turn (kept here because it is the being's own; the world is where it is worked out) */
    readonly dictionary?: readonly unknown[];
}

/** one thing a being has come to know, in its own words, and the branch of its knowledge it is filed under */
export interface Fact {
    readonly id: string;
    readonly text: string;
    readonly made: number;
    /** where in the tree: a branch, or a branch within a branch ("piano/pairs"); none yet if it was never filed */
    readonly under?: string;
}
/**
 * what a being knows (Phil, 9 December 2026: "The thing that the memory does is store, the main 'forebrain' can
 * distil and produce a knowledge base from stored memory"; and later that evening: "we should not limit their
 * knowledge, but the memory can be kept short. We should allow them to have a knowledge tree where deeper knowledge
 * resides classified in sub files"). Notes are the store: what happened, kept short. Knowledge is what has been made of
 * them, and there is no limit to it: it is filed in a tree of branches the being names itself. The whole tree's
 * outline is always before it; a branch's contents are before it when something there bears on what it senses, or when
 * it asks for that branch to be opened. Each branch is also written out as a file of its own (tree.ts)
 */
export const KNOWLEDGE = { text: 400, deep: 3, asked: 3, called: 2, shown: 40 } as const;
/** the branch a thing known sits in until it is filed */
export const UNFILED = 'unfiled';
export const knowledgeOf = (memory: Memory): readonly Fact[] => memory.knowledge ?? [];
/** a branch's name as it is kept: small letters, at most so many branches deep */
export function branchNamed(said: string): string {
    const parts = said.toLowerCase().split('/').map((p) => p.replace(/[^a-z0-9 -]/g, '').trim().replace(/\s+/g, ' ').slice(0, 32)).filter(Boolean).slice(0, KNOWLEDGE.deep);
    return parts.join('/') || UNFILED;
}
export const branchOf = (fact: Fact): string => fact.under ?? UNFILED;
/** a new thing known, filed under a branch */
export function know(memory: Memory, text: string, turn: number, under = ''): Memory {
    const said = text.trim().slice(0, KNOWLEDGE.text);
    if (!said || knowledgeOf(memory).some((f) => f.text === said)) return memory;
    const number = memory.nextFact ?? 1;
    return { ...memory, knowledge: [...knowledgeOf(memory), { id: `k${number}`, text: said, made: turn, under: branchNamed(under) }], nextFact: number + 1 };
}
/** the things known that were written at or after a count of them: what a turn added */
export const knownSince = (memory: Memory, count: number): readonly Fact[] => knowledgeOf(memory).filter((f) => Number(f.id.slice(1)) >= count);
/** what coming to know something is called when it is counted as a thing that came off */
export const cameToKnow = (fact: Fact): string => `You came to know something and wrote it down: "${fact.text}"`;

/** a thing known put better, moved to another branch, or dropped (reworded to nothing) because it proved wrong */
export function reknow(memory: Memory, id: string, text: string | undefined, under?: string): Memory {
    const said = text?.trim().slice(0, KNOWLEDGE.text);
    return { ...memory, knowledge: knowledgeOf(memory).flatMap((f) => (f.id !== id ? [f] : said === '' ? [] : [{ ...f, ...(said ? { text: said } : {}), ...(under?.trim() ? { under: branchNamed(under) } : {}) }])) };
}
/** the branches it has asked to have open before it: the latest asking takes the place of the last */
export const asksToOpen = (memory: Memory, branches: readonly string[]): Memory => (branches.length === 0 ? memory : { ...memory, open: branches.map(branchNamed).slice(0, KNOWLEDGE.asked) });

/** the tree's outline: every branch, how much it holds, and the latest thing filed there cut short, so the being knows what is where */
export function outlineOf(memory: Memory): { branch: string; holds: number; latest: string }[] {
    const by = new Map<string, Fact[]>();
    for (const f of knowledgeOf(memory)) by.set(branchOf(f), [...(by.get(branchOf(f)) ?? []), f]);
    return [...by.entries()].sort(([p], [q]) => p.localeCompare(q)).map(([branch, facts]) => ({ branch, holds: facts.length, latest: (facts[facts.length - 1]?.text ?? '').slice(0, 70) }));
}
/**
 * the branches opened before a being now: those it asked for, whatever is not yet filed, and the ones that best match
 * what is before it (the words of what it senses, against each branch's name and what is filed there). A branch asked
 * for opens with every branch inside it. No more than so many things in all, the ones asked for first
 */
export function openedFor(memory: Memory, cues: readonly string[]): Record<string, { id: string; text: string }[]> {
    const facts = knowledgeOf(memory);
    const wanted = new Set(cues.flatMap(wordsOf));
    const score = new Map<string, number>();
    for (const f of facts) {
        let shared = 0;
        for (const w of new Set([...wordsOf(f.text), ...wordsOf(branchOf(f).replaceAll('/', ' '))])) if (wanted.has(w)) shared++;
        score.set(branchOf(f), (score.get(branchOf(f)) ?? 0) + shared);
    }
    const asked = memory.open ?? [];
    const inAsked = (branch: string): boolean => asked.some((a) => branch === a || branch.startsWith(`${a}/`));
    const called = [...score.entries()].filter(([branch, s]) => s > 0 && !inAsked(branch) && branch !== UNFILED).sort((p, q) => q[1] - p[1]).slice(0, KNOWLEDGE.called).map(([branch]) => branch);
    const order = [...new Set([...facts.map(branchOf).filter(inAsked), ...(facts.some((f) => branchOf(f) === UNFILED) ? [UNFILED] : []), ...called])];
    const open: Record<string, { id: string; text: string }[]> = {};
    let room: number = KNOWLEDGE.shown;
    for (const branch of order) {
        const here = facts.filter((f) => branchOf(f) === branch).slice(-room);
        if (here.length === 0) continue;
        open[branch] = here.map((f) => ({ id: f.id, text: f.text }));
        room -= here.length;
        if (room <= 0) break;
    }
    return open;
}

export const EMPTY: Memory = { memos: [], links: [], next: 1 };
/** the most a being may hold, and the longest a note or a reason may be: memory is to be chosen, not hoarded */
// (the store of notes held 400 until 9 December 2026. Phil: "the memory can be kept short". A store fuller than this
// comes down to it a little at a time, two notes for each new one, so that what is in it can be distilled first)
export const LIMITS = { memos: 150, text: 240, why: 80 } as const;

const WORD = /[a-z0-9]+/g;
const DULL = new Set(['the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'on', 'at', 'it', 'is', 'was', 'i', 'my', 'me', 'that', 'this', 'with', 'for', 'as', 'be', 'by']);
export const wordsOf = (text: string): string[] => (text.toLowerCase().match(WORD) ?? []).filter((w) => !DULL.has(w));

//==== writing

/** a new note; returns the memory and the note's id. When memory is full the note longest untouched makes way */
export function remember(memory: Memory, text: string, turn: number): { memory: Memory; id: string } {
    const id = `m${memory.next}`;
    let memos = [...memory.memos, { id, text: text.trim().slice(0, LIMITS.text), made: turn, touched: turn }];
    let links = memory.links;
    for (let dropped = 0; dropped < 2 && memos.length > LIMITS.memos; dropped++) {
        const oldest = memos.reduce((a, b) => (b.touched < a.touched ? b : a));
        memos = memos.filter((m) => m.id !== oldest.id);
        links = links.filter((l) => l.from !== oldest.id && l.to !== oldest.id);
    }
    return { memory: { ...memory, memos, links, next: memory.next + 1 }, id };
}

/** two notes tied, if both are there and they are not tied that way already */
export function link(memory: Memory, from: string, to: string, why: string): Memory {
    const has = (id: string): boolean => memory.memos.some((m) => m.id === id);
    if (from === to || !has(from) || !has(to)) return memory;
    const reason = why.trim().slice(0, LIMITS.why);
    if (memory.links.some((l) => l.from === from && l.to === to && l.why === reason)) return memory;
    return { ...memory, links: [...memory.links, { from, to, why: reason }] };
}

/** a note reworded (a being changes its mind), or dropped with its links when given no words */
export function revise(memory: Memory, id: string, text: string, turn: number): Memory {
    if (!memory.memos.some((m) => m.id === id)) return memory;
    if (text.trim() === '') return { ...memory, memos: memory.memos.filter((m) => m.id !== id), links: memory.links.filter((l) => l.from !== id && l.to !== id) };
    return { ...memory, memos: memory.memos.map((m) => (m.id === id ? { ...m, text: text.trim().slice(0, LIMITS.text), touched: turn } : m)) };
}

//==== recalling

export interface Recalled {
    readonly memo: Memo;
    /** how strongly it came to mind */
    readonly weight: number;
    /** the notes it is tied to, and why */
    readonly ties: readonly { readonly id: string; readonly why: string }[];
}

/**
 * what comes to mind at `turn`, given the words of what is now seen and heard (`cues`): each note is first lit by the
 * cue words it shares and by how lately it was used; then light spreads once along the links, a share to each
 * neighbour, so a note with none of the words can still come to mind through one that has them. The brightest come back
 */
export function recall(memory: Memory, cues: readonly string[], turn: number, most = 12): Recalled[] {
    const wanted = new Set(cues.flatMap(wordsOf));
    const lit = new Map<string, number>();
    for (const memo of memory.memos) {
        const words = new Set(wordsOf(memo.text));
        let shared = 0;
        for (const w of words) if (wanted.has(w)) shared++;
        const fresh = 1 / (1 + (turn - memo.touched) / 8);
        lit.set(memo.id, shared + 0.5 * fresh);
    }
    const spread = new Map(lit);
    for (const l of memory.links) {
        spread.set(l.to, (spread.get(l.to) ?? 0) + 0.5 * (lit.get(l.from) ?? 0));
        spread.set(l.from, (spread.get(l.from) ?? 0) + 0.5 * (lit.get(l.to) ?? 0));
    }
    return memory.memos
        .map((memo) => ({
            memo,
            weight: Math.round((spread.get(memo.id) ?? 0) * 1000) / 1000,
            ties: memory.links.flatMap((l) => (l.from === memo.id ? [{ id: l.to, why: l.why }] : l.to === memo.id ? [{ id: l.from, why: l.why }] : [])),
        }))
        .sort((a, b) => b.weight - a.weight || b.memo.touched - a.memo.touched)
        .slice(0, most);
}

/** the notes that were recalled marked as used this turn, so they stay near the top */
export function touch(memory: Memory, ids: readonly string[], turn: number): Memory {
    const used = new Set(ids);
    return { ...memory, memos: memory.memos.map((m) => (used.has(m.id) ? { ...m, touched: turn } : m)) };
}

//==== ways: what has worked

/**
 * a way of going about things that a being has found to work, in its own words. Unlike a note, a way is never left
 * to chance recall: every way it holds is put before it every turn. It holds few, and each keeps count of how often
 * something came of following it, so the ways that go on working stay and the others give place (Phil, 6 December
 * 2026: "I think we need to give them a better memory for successful discovery behaviours")
 */
export interface Way {
    readonly id: string;
    readonly text: string;
    readonly made: number;
    /** how many times something came of a turn in which the being said it was following this */
    readonly worked: number;
    readonly lastWorked?: number;
}
/** something that has just come off, kept until the being has been shown it once: what, when, and what it was thinking as it did it */
export interface Success {
    readonly turn: number;
    readonly what: readonly string[];
    readonly thought: string;
}
// (a way was cut at 240 letters until 9 December 2026, which ended many in the middle of a sentence)
export const WAYS = { most: 8, text: 500 } as const;
export const waysOf = (memory: Memory): readonly Way[] => memory.ways ?? [];

/** a new way kept; if it already holds all it may, the one that has worked least (and of those the oldest) gives place */
export function learn(memory: Memory, text: string, turn: number): Memory {
    const said = text.trim().slice(0, WAYS.text);
    if (!said) return memory;
    const held = [...waysOf(memory)];
    if (held.length >= WAYS.most) {
        const least = [...held].sort((p, q) => p.worked - q.worked || p.made - q.made)[0];
        if (least) held.splice(held.indexOf(least), 1);
    }
    const number = (memory.nextWay ?? 1);
    return { ...memory, ways: [...held, { id: `w${number}`, text: said, made: turn, worked: 0 }], nextWay: number + 1 };
}
/** a way reworded, keeping its count; or dropped, if reworded to nothing */
export function rework(memory: Memory, id: string, text: string): Memory {
    const said = text.trim().slice(0, WAYS.text);
    return { ...memory, ways: waysOf(memory).flatMap((w) => (w.id !== id ? [w] : said ? [{ ...w, text: said }] : [])) };
}
/** something came off: the ways the being said it was following are counted, and the success is kept to be shown it */
export function succeeded(memory: Memory, what: readonly string[], thought: string, used: readonly string[], turn: number): Memory {
    if (what.length === 0) return memory;
    return { ...memory, ways: waysOf(memory).map((w) => (used.includes(w.id) ? { ...w, worked: w.worked + 1, lastWorked: turn } : w)), justWorked: { turn, what, thought: thought.slice(0, 300) } };
}
