// The playing of a run, shared by Phil's working viewer (main.ts) and the published story (story.ts): a run cut into
// turns, a turn played in the garden with its songs made audible, the thoughts down the left, and their words.
import * as THREE from 'three';
import type { Note } from '../voice';
import { alike, apply, BEFORE, coinedBy, couldMean, placeOf, type BeingId, type Event, type World } from '../world';
import { tuneNow } from '../world';
import { FROM_ABOVE } from '../hint';
import { Garden, VOICE_HUE } from './scene';
import type { Voices } from './sound';
import { conceptOf, plainNotes } from './story-words';

export interface Thought { readonly turn: number; readonly who: BeingId; readonly mind: string; readonly role: string; readonly thought: string; readonly did: readonly string[]; readonly trouble?: string; readonly ways?: readonly { readonly id: string; readonly text: string; readonly worked: number }[]; readonly following?: readonly string[]; readonly cameOff?: readonly string[]; readonly tokens?: { readonly in: number; readonly out: number } }
export interface Turn { readonly who: BeingId; readonly events: readonly Event[]; readonly before: World; readonly after: World; readonly thought: Thought | undefined; /** in a run lived without turns: which beat this belongs to (the two beings' parts of one beat are played as one moment) */ readonly beat?: number }

export const MINDS: Readonly<Record<string, string>> = { fast: 'the youngest (Haiku)', standard: 'the middle one (Sonnet)', smart: 'the eldest (Opus)', local: 'a local model', plain: 'a plain rule, no mind' };

export function byId<T extends HTMLElement>(id: string, kind: new () => T): T {
    const found = document.getElementById(id);
    if (!(found instanceof kind)) throw new Error(`the page has no ${id}`);
    return found;
}
//==== a run, cut into turns

export function turnsOf(events: readonly Event[], thoughts: readonly Thought[]): Turn[] {
    const turns: Turn[] = [];
    let world = BEFORE;
    let before = BEFORE;
    let mine: Event[] = [];
    let beat: number | undefined;
    for (const [k, event] of events.entries()) {
        world = apply(world, event);
        if (event.type === 'beat') beat = event.n;
        if (event.type === 'mode' && !event.live) beat = undefined;
        if (event.type === 'began') {
            before = world;
            continue;
        }
        mine.push(event);
        // a turn ends when its being has turned, and any fading that follows belongs to it
        if (event.type === 'turned' && events[k + 1]?.type !== 'faded' || event.type === 'faded') {
            const who = mine.find((e) => e.type === 'turned')?.who ?? 'a';
            turns.push({ who, events: mine, before, after: world, thought: thoughts[turns.length], ...(beat === undefined ? {} : { beat }) });
            before = world;
            mine = [];
        }
    }
    return turns;
}

/** whether a thought was a listening half's (in a run lived without turns): it takes in, and its being's own mind is the forebrain's */
export const listening = (thought: Thought | undefined): boolean => (thought?.role ?? '').startsWith('listening');
/** the mind a being acts with, as of so many turns in: its forebrain's, never its listening half's */
export const mindOf = (turns: readonly Turn[], who: BeingId): string | undefined => (turns.findLast((t) => t.who === who && !listening(t.thought)) ?? turns.findLast((t) => t.who === who))?.thought?.mind;

/**
 * the run as one conversation down the left of the page (Phil, 9 December 2026: "having the 'chat' on the left in
 * little thought bubbles based on turn each thought bubble gets a color based on the Antiphon speaking"): each
 * being's thought of each turn in a bubble of its own colour, gold for the first and blue for the second, and Phil's
 * words from above among them where they were said. A listening half's taking-in is shown smaller. Only the latest
 * stretch is drawn, up to the turn being shown
 */
const STREAM = { shown: 80 } as const;
/**
 * how the story page asks for the stream (story.ts): only some turns kept (the key moments), a short line where the rest
 * pass, and how many entries to draw at most
 */
export interface StreamAsked {
    readonly keep?: (turn: number) => boolean;
    readonly gaps?: readonly { readonly after: number; readonly text: string }[];
    readonly shown?: number;
}
export function stream(turns: readonly Turn[], at: number, events: readonly Event[], asked: StreamAsked = {}): void {
    const list = byId('stream', HTMLDivElement);
    const entries: { after: number; kind: 'a' | 'b' | 'above' | 'gap'; head: string; text: string; small: boolean }[] = [];
    for (const gap of asked.gaps ?? []) if (gap.after <= at) entries.push({ after: gap.after + 0.25, kind: 'gap', head: '', text: gap.text, small: true });
    for (const [k, turn] of turns.slice(0, at).entries()) {
        const t = turn.thought;
        if (!t?.thought || (asked.keep && !asked.keep(k))) continue;
        const half = listening(t) ? ', listening' : t.role === 'acting' ? ', its forebrain' : '';
        entries.push({ after: k + 1, kind: turn.who, head: `${k + 1} · the ${turn.who === 'a' ? 'first' : 'second'} · ${MINDS[t.mind]?.replace(/ \(.*$/, '') ?? t.mind}${half}`, text: t.thought, small: listening(t) });
    }
    // Phil's words, each set after the turns that had ended when it was said
    let ended = 0;
    for (const e of events) {
        if (e.type === 'turned') ended++;
        if (e.type === 'told' && e.news.startsWith(FROM_ABOVE) && ended <= at) entries.push({ after: ended + 0.5, kind: 'above', head: `from above, to the ${e.who === 'a' ? 'first' : 'second'}`, text: e.news.slice(FROM_ABOVE.length), small: false });
    }
    entries.sort((p, q) => p.after - q.after);
    const atFoot = list.scrollHeight - list.scrollTop - list.clientHeight < 60;
    list.replaceChildren(...entries.slice(-(asked.shown ?? STREAM.shown)).map((entry) => {
        const bubble = document.createElement('div');
        if (entry.kind === 'gap') {
            bubble.className = 'gap';
            bubble.textContent = entry.text;
            return bubble;
        }
        bubble.className = `bubble ${entry.kind}${entry.small ? ' small-one' : ''}`;
        const head = document.createElement('span');
        head.textContent = entry.head;
        const body = document.createElement('p');
        body.textContent = entry.text;
        bubble.append(head, body);
        return bubble;
    }));
    if (atFoot) list.scrollTop = list.scrollHeight;
}

/**
 * their vocabulary, between their thoughts (Phil: "the table would have concept/word, Being 1, being 2"): a row to each
 * concept either has stated, the agreed words first; under each being, its own sound for it (pressed, it is sounded),
 * how often it has said it, and whether the two now agree
 */
export function vocabulary(world: World, voices: Voices): void {
    const rows = byId('vocab-rows', HTMLTableSectionElement);
    rows.replaceChildren();
    const entries = Object.entries(world.words).sort(([, p], [, q]) => Number(Boolean(q.agreed)) - Number(Boolean(p.agreed)));
    for (const [key, word] of entries) {
        const row = rows.insertRow();
        row.className = word.agreed ? 'agreed' : '';
        row.insertCell().textContent = conceptOf(key);
        for (const who of ['a', 'b'] as const) {
            const cell = row.insertCell();
            const said = word.agreed ? { phrase: word.agreed, times: word[who]?.times ?? 0 } : word[who];
            if (!said) {
                cell.textContent = '–';
                continue;
            }
            const hear = document.createElement('button');
            hear.type = 'button';
            hear.className = 'hear';
            hear.textContent = plainNotes(said.phrase);
            hear.title = `Hear it${word.agreed ? ' (the word they agreed)' : `: said ${said.times} ${said.times === 1 ? 'time' : 'times'}`}`;
            hear.addEventListener('click', () => {
                voices.wake();
                voices.sing(said.phrase, who === 'a' ? -0.4 : 0.4);
            });
            cell.append(hear);
        }
    }
    // the sounds they have made up that are not words yet: for the watcher, what each could still mean
    const sounds: { phrase: readonly Note[]; by: Partial<Record<BeingId, number>> }[] = [];
    for (const who of ['a', 'b'] as const) for (const c of coinedBy(world, who)) {
        if (Object.values(world.words).some((w) => w.agreed && alike(w.agreed, c.phrase))) continue;
        const same = sounds.find((x) => alike(x.phrase, c.phrase));
        if (same) same.by[who] = c.things.length;
        else sounds.push({ phrase: c.phrase, by: { [who]: c.things.length } });
    }
    for (const sound of sounds) {
        const row = rows.insertRow();
        row.className = 'made-up';
        const could = couldMean(world, sound.phrase).map((key) => key.replace(/^(is|form):/, '').replace(':', ' '));
        row.insertCell().textContent = could.length === 0 ? 'a sound of their own: nothing shared' : `a sound of their own: ${could.join(' or ')}?`;
        for (const who of ['a', 'b'] as const) {
            const cell = row.insertCell();
            const n = sound.by[who];
            if (n === undefined) {
                cell.textContent = '–';
                continue;
            }
            const hear = document.createElement('button');
            hear.type = 'button';
            hear.className = 'hear';
            hear.textContent = `${plainNotes(sound.phrase)} ×${n}`;
            hear.title = `Hear it: said beside ${n} ${n === 1 ? 'thing' : 'things'}`;
            hear.addEventListener('click', () => {
                voices.wake();
                voices.sing(sound.phrase, who === 'a' ? -0.4 : 0.4);
            });
            cell.append(hear);
        }
    }
    const agreed = entries.filter(([, w]) => w.agreed).length;
    byId('vocab-said', HTMLElement).textContent = entries.length === 0 ? 'Nothing has been stated yet.' : `${agreed} agreed, ${entries.length - agreed} still each their own${sounds.length > 0 ? `, ${sounds.length} made up` : ''}.`;
}

//==== a turn played

export interface Playing { readonly turn: Turn; readonly began: number; readonly lasts: number; readonly moves: { who: BeingId; from: THREE.Vector3; to: THREE.Vector3 }[]; readonly lifts: { id: string; at: number }[] }

/** a turn set going at `now`: its song sounded and set flying, its moves and touches timed; says how long it will take */
export function begin(turn: Turn, garden: Garden, voices: Voices, now: number, asHeard: boolean, withTune = true): Playing {
    const moves: Playing['moves'] = [];
    const lifts: Playing['lifts'] = [];
    let lasts = 1.2;
    // the turntable, while it plays: the same few notes of its tune the beings are given this turn, quietly, on the
    // piano's own strings (Phil, 9 December 2026: "should i hear the record player")
    const tune = withTune ? tuneNow(turn.before) : null;
    if (tune) {
        let at = 0.1;
        for (const step of tune) {
            // the melody a little above the notes under it, which are left to ring longer, as a left hand's are
            step.hz.forEach((hz, k) => voices.piano([49 + Math.round(12 * Math.log2(hz / 440))], at, k === 0 ? 0.16 : 0.1, k === 0 ? step.seconds * 1.6 : step.seconds * 3.2));
            at += step.seconds;
        }
        lasts = Math.max(lasts, at + 0.6);
    }
    for (const event of turn.events) {
        if (event.type === 'moved') moves.push({ who: event.who, from: Garden.over(turn.before.beings[event.who].x, turn.before.beings[event.who].z, placeOf(turn.before.beings[event.who])), to: Garden.over(event.x, event.z, placeOf(turn.before.beings[event.who])) });
        if (event.type === 'sang') {
            const phrase = asHeard ? event.heard : event.phrase;
            const sounded = voices.sing(phrase, event.who === 'a' ? -0.45 : 0.45);
            const lost = new Set(asHeard ? [] : (event.lost ?? []));
            for (const [k, note] of phrase.entries()) {
                const [colour, starts] = [new THREE.Color(VOICE_HUE[note.voice]), now + (sounded.starts[k] ?? 0)];
                garden.pulse(event.who, colour, starts);
                garden.mote(event.who, colour, starts, 1.1, lost.has(k));
            }
            lasts = Math.max(lasts, sounded.seconds + 1.1);
        }
        if (event.type === 'rang') garden.flare(event.lamp, now + 0.4);
        // a thing resonating to a statement: shown as answering is, when it is strong enough to matter
        if (event.type === 'resonated' && event.strength >= 0.3) garden.answer(event.thing, now + Math.max(0.4, lasts - 0.9));
        // the piano touched: its real sound, after any song this turn; and its strings ringing to a song, softly, as the song ends
        if (event.type === 'pressed') {
            voices.piano(event.keys, Math.max(0.2, lasts - 1.0));
            garden.answer(event.thing, now + Math.max(0.2, lasts - 1.0));
            lasts += 3.2;
        }
        if (event.type === 'resounded') {
            voices.piano(event.strings.map((s) => s.key), Math.max(0.3, lasts - 1.0), 0.12, 2);
            garden.answer(event.thing, now + Math.max(0.3, lasts - 1.0));
            lasts += 1.5;
        }
        // a word sung: what it names answers, once the song is done
        if (event.type === 'answered') for (const id of event.things) garden.answer(id, now + Math.max(0.4, lasts - 0.9));
        if (event.type === 'touched') {
            lifts.push({ id: event.thing, at: 0.8 });
            garden.reach(event.who, event.thing, event.right, now + Math.max(0.2, lasts - 1.0));
        }
        if (event.type === 'bloomed' || event.type === 'made') lifts.push({ id: event.thing.id, at: 1 });
    }
    return { turn, began: now, lasts: lasts + (lifts.length > 0 ? 0.8 : 0), moves, lifts };
}

/** the turn in play moved on to `now`; true once it is over */
export function advance(p: Playing, garden: Garden, now: number): boolean {
    const t = now - p.began;
    for (const m of p.moves) garden.lights[m.who].group.position.lerpVectors(m.from, m.to, Math.min(1, t / 1.0) ** 0.7);
    for (const l of p.lifts) garden.lift(l.id, Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (t - (p.lasts - 1.2)) / 0.9)))) * l.at);
    return t >= p.lasts;
}
