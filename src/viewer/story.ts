// The story: one run told for a reader who has never seen the workshop (Phil, 20 December 2026: "bundle up one of the
// antiphon runs graphics and all and get them published as a clean story"). The same garden, sounds and playing of a
// turn as the working viewer (play.ts, scene.ts, sound.ts), read-only: no menu, no running, no speaking to them, and no
// request but for the page's own files. It opens at the beginning, paused, behind a card that says what this is; it
// plays the key moments (or every turn) at a pace that can be read; chapters jump to the run's landmarks, found in its
// own events; each being's thought and song float over it (bubbles.ts).
import { type BeingId, type Event, type World } from '../world';
import { why } from './draws';
import type { StoryRun } from '../story-run';
import { Bubbles, feed, momentOf } from './bubbles';
import { advance, begin, byId, listening, MINDS, stream, turnsOf, vocabulary, type Playing, type Thought, type Turn } from './play';
import { Garden, stage, type Stage } from './scene';
import { Voices } from './sound';
import { keyStretches, landmarks } from './story-words';

/** how long each turn is held at least, seconds, for so many letters of thought: the animation's own length, at Swift */
const PACES: Readonly<Record<string, (letters: number) => number>> = {
    unhurried: (letters) => Math.min(16, Math.max(4, letters * 0.06)),
    steady: () => 3.5,
    swift: () => 0,
};

//==== the run, from the page's own folder

async function load(): Promise<{ turns: Turn[]; events: readonly Event[] }> {
    // (locally the server may be asked for another run; the published folder has only its one run.json, and ignores it)
    const asked = new URLSearchParams(location.search).get('run');
    const got = await fetch(`run.json${asked && /^[a-z0-9][a-z0-9-]{0,40}$/.test(asked) ? `?run=${asked}` : ''}`);
    if (!got.ok) throw new Error('The run could not be loaded.');
    const run: StoryRun = await got.json();
    const thoughts: Thought[] = run.thoughts.map((t, k) => ({ turn: k, who: t.who === 'b' ? 'b' : 'a', mind: t.mind, role: t.role ?? '', thought: t.thought, did: [] }));
    return { turns: turnsOf(run.events, thoughts), events: run.events };
}

/** the turn an address links to (#turn=31), if it names one: read as a number only */
function linked(total: number): number | null {
    const found = /^#turn=(\d{1,6})$/.exec(location.hash);
    const n = found ? Number(found[1]) : NaN;
    return Number.isInteger(n) && n >= 0 && n <= total ? n : null;
}

/** what the opening card says of the two minds, and of the private names, from the run's own record */
function introduce(turns: readonly Turn[], events: readonly Event[]): void {
    const mostly = (who: BeingId): string => {
        const count = new Map<string, number>();
        for (const t of turns) if (t.who === who && t.thought && !listening(t.thought)) count.set(t.thought.mind, (count.get(t.thought.mind) ?? 0) + 1);
        const mind = [...count.entries()].sort((p, q) => q[1] - p[1])[0]?.[0] ?? '';
        return MINDS[mind] ?? 'a mind';
    };
    byId('intro-minds', HTMLElement).textContent = `Both are Claude, made by Anthropic: the first being (gold) thinks for most of its turns with ${mostly('a')}, the second (blue) with ${mostly('b')}, as the run’s own record has it.`;
    const began = events.find((e) => e.type === 'began');
    const names = began?.type === 'began' ? Object.values(began.names.a ?? {}) : [];
    const example = names.find((name) => turns.some((t) => t.thought?.thought.includes(name)));
    byId('intro-names', HTMLElement).textContent = `${example ? `Words in their thoughts such as “${example}”` : 'Made-up words in their thoughts'} are each being’s own private names for the things in the garden: the other never hears them, and they are not what is sung.`;
}

/** no drawing here: the reason said plainly, and the thoughts left to read */
function sceneless(problem: unknown, turns: readonly Turn[], events: readonly Event[]): void {
    document.body.classList.add('no-webgl');
    byId('intro', HTMLElement).hidden = true;
    const said = document.createElement('p');
    said.className = 'no-scene';
    said.textContent = `${why(problem)} The garden cannot be shown, but every thought of the run can be read.`;
    byId('scene', HTMLDivElement).append(said);
    stream(turns, turns.length, events, { shown: Infinity });
}

//==== the page

async function main(): Promise<void> {
    const { turns, events } = await load();
    if (turns.length === 0) throw new Error('This run has no turns.');
    introduce(turns, events);
    let staged: Stage;
    try {
        staged = stage(byId('scene', HTMLDivElement));
    } catch (problem) {
        return sceneless(problem, turns, events);
    }
    const { renderer, scene, camera, controls, tick, shadows, frame } = staged;
    const garden = new Garden(scene);
    const voices = new Voices();
    const bubbles = new Bubbles(byId('scene', HTMLDivElement), camera, garden.lights);
    const marks = landmarks(turns);
    const stretches = keyStretches(turns, marks);
    const inKey = (k: number): boolean => stretches.some(([p, q]) => k >= p && k <= q);
    /** where "Key moments" goes on from turn k: k itself if it is in a stretch, else the next stretch's start; -1 at the end */
    const nextKey = (k: number): number => {
        const s = stretches.find(([, q]) => q >= k);
        return s ? Math.max(s[0], k) : -1;
    };
    const gaps = stretches.slice(1).map(([p], k) => {
        const after = (stretches[k]?.[1] ?? 0) + 1;
        const passed = p - after;
        return { after, text: `… ${passed} ${passed === 1 ? 'turn passes' : 'turns pass'} …` };
    });

    const [follow, tickBubbles, scrub, playButton, pace, reading, chapters] = [byId('follow', HTMLInputElement), byId('bubbles', HTMLInputElement), byId('scrub', HTMLInputElement), byId('play', HTMLButtonElement), byId('pace', HTMLSelectElement), byId('reading', HTMLSelectElement), byId('chapters', HTMLSelectElement)];
    const [intro, outro] = [byId('intro', HTMLElement), byId('outro', HTMLElement)];
    controls.addEventListener('start', () => { follow.checked = false; });
    tickBubbles.addEventListener('change', () => { bubbles.visible = tickBubbles.checked; });
    for (const [k, mark] of marks.entries()) chapters.add(new Option(`${mark.turn + 1} · ${mark.label}`, String(k)));

    let at = linked(turns.length) ?? 0;
    let playing: Playing | null = null;
    /** how long the turn in play is held at least, seconds */
    let hold = 0;
    let running = false;
    let turned = 0;
    const keyMode = (): boolean => reading.value === 'key';
    const opening = turns[0]?.before;
    if (!opening) throw new Error('This run has no turns.');
    const world = (): World => turns[at]?.before ?? turns[turns.length - 1]?.after ?? opening;
    const setRunning = (on: boolean): void => {
        running = on;
        playButton.textContent = on ? 'Pause' : 'Play';
    };

    const show = (): void => {
        const now = world();
        if (!playing) garden.show(now);
        const asNow = playing ? playing.turn.after : now;
        // (the dictionary as of the turn shown, never the run's last words)
        vocabulary(asNow, voices);
        const agreed = Object.values(asNow.words).filter((w) => w.agreed).length;
        byId('blob-words-count', HTMLElement).textContent = String(agreed);
        byId('words-label', HTMLElement).textContent = agreed === 1 ? 'word' : 'words';
        stream(turns, at, events, keyMode() ? { keep: (k) => inKey(k) || k === at - 1, gaps } : {});
        if (!playing) feed(bubbles, turns, at, momentOf(turns, at - 1), false, performance.now());
        scrub.max = String(turns.length);
        scrub.value = String(at);
        byId('where', HTMLElement).textContent = `turn ${at} of ${turns.length} · ${agreed} ${agreed === 1 ? 'word' : 'words'} agreed${asNow.houseOpen ? ' · the house is open' : ''}`;
        const chapter = marks.findLastIndex((m) => m.turn < at);
        chapters.value = chapter < 0 ? '' : String(chapter);
    };

    const finish = (): void => {
        setRunning(false);
        if (at < turns.length) return;
        const last = turns[turns.length - 1]?.after;
        const words = last ? Object.values(last.words).filter((w) => w.agreed).length : 0;
        byId('outro-said', HTMLElement).textContent = `In ${turns.length.toLocaleString('en-GB')} turns they agreed ${words} ${words === 1 ? 'word' : 'words'}${last?.houseOpen ? ', opened the house and made music in it' : ''}. ${keyMode() ? 'You saw the key moments; every turn can be watched too.' : ''}`;
        outro.hidden = false;
    };

    const play = (): void => {
        if (playing) return;
        if (keyMode()) {
            const next = nextKey(at);
            at = next < 0 ? turns.length : next;
        }
        const turn = turns[at];
        if (!turn) return finish();
        garden.show(turn.before);
        playing = begin(turn, garden, voices, performance.now() / 1000, false);
        let letters = turn.thought?.thought.length ?? 0;
        at++;
        // lived without turns, the other being's part of the same beat happens in the same moment
        const pair = turns[at];
        if (pair && turn.beat !== undefined && pair.beat === turn.beat) {
            const also = begin(pair, garden, voices, performance.now() / 1000, false, false);
            playing = { turn: pair, began: playing.began, lasts: Math.max(playing.lasts, also.lasts), moves: [...playing.moves, ...also.moves], lifts: [...playing.lifts, ...also.lifts] };
            letters = Math.max(letters, pair.thought?.thought.length ?? 0);
            at++;
        }
        hold = (PACES[pace.value] ?? PACES.steady ?? (() => 0))(letters);
        show();
        feed(bubbles, turns, at, momentOf(turns, at - 1), true, performance.now());
    };

    const start = (): void => {
        voices.wake();
        intro.hidden = true;
        outro.hidden = true;
        setRunning(true);
        play();
    };
    byId('begin', HTMLButtonElement).addEventListener('click', start);
    if (at > 0) byId('begin', HTMLButtonElement).textContent = `Begin from turn ${at}`;
    playButton.addEventListener('click', () => {
        voices.wake();
        intro.hidden = true;
        if (running) return setRunning(false);
        if (at >= turns.length) at = 0;
        outro.hidden = true;
        setRunning(true);
        play();
    });
    byId('step', HTMLButtonElement).addEventListener('click', () => {
        voices.wake();
        intro.hidden = true;
        play();
    });
    scrub.addEventListener('input', () => {
        playing = null;
        // (moved by hand, the story waits: left "playing" with no turn in play it would sit still under a Pause button)
        setRunning(false);
        at = scrub.valueAsNumber;
        outro.hidden = true;
        show();
    });
    const jump = (turn: number): void => {
        voices.wake();
        intro.hidden = true;
        outro.hidden = true;
        playing = null;
        at = turn;
        history.replaceState(null, '', `#turn=${turn + 1}`);
        // the landmark's own turn is played, with its sound; then on, if playing
        play();
    };
    chapters.addEventListener('change', () => {
        const mark = marks[Number(chapters.value)];
        if (mark) jump(mark.turn);
    });
    window.addEventListener('hashchange', () => {
        const n = linked(turns.length);
        if (n === null) return;
        playing = null;
        setRunning(false);
        at = n;
        show();
    });
    reading.addEventListener('change', show);
    byId('again', HTMLButtonElement).addEventListener('click', () => {
        at = 0;
        start();
    });
    byId('every', HTMLButtonElement).addEventListener('click', () => {
        reading.value = 'every';
        at = 0;
        start();
    });
    byId('loud', HTMLInputElement).addEventListener('input', (e) => { if (e.target instanceof HTMLInputElement) voices.loudness(e.target.valueAsNumber); });
    byId('garden-loud', HTMLInputElement).addEventListener('input', (e) => {
        voices.wake();
        if (e.target instanceof HTMLInputElement) voices.gardenLoudness(e.target.valueAsNumber);
    });
    const words = byId('words-sheet', HTMLDialogElement);
    byId('blob-words', HTMLButtonElement).addEventListener('click', () => words.showModal());
    byId('words-close', HTMLButtonElement).addEventListener('click', () => words.close());
    words.addEventListener('click', (e) => { if (e.target === words) words.close(); });
    const toggle = byId('narration-toggle', HTMLButtonElement);
    toggle.addEventListener('click', () => {
        const open = document.body.classList.toggle('reading');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? 'Hide thoughts' : 'Thoughts';
    });
    // a hidden tab: the playing and the sound wait for the reader to come back
    let wasRunning = false;
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            wasRunning = running;
            setRunning(false);
            voices.sleep();
            return;
        }
        if (intro.hidden) voices.wake();
        if (wasRunning) {
            wasRunning = false;
            setRunning(true);
            if (!playing) play();
        }
    });
    // (for the page's own checks, only when asked for with ?check: where the camera is and where the beings are)
    if (new URLSearchParams(location.search).has('check')) Object.assign(window, { antiphonCheck: { camera, lights: garden.lights, state: () => ({ at, playing: playing !== null, running }) } });

    show();
    let drawn = 0;
    controls.addEventListener('change', () => { turned = performance.now(); });
    renderer.setAnimationLoop(() => {
        const since = performance.now() - drawn;
        const busy = playing !== null || garden.busy || follow.checked || performance.now() - turned < 400;
        if (document.hidden || since < (busy ? 30 : 160)) return;
        drawn = performance.now();
        const now = performance.now() / 1000;
        if (playing && advance(playing, garden, now) && now - playing.began >= hold) {
            const done = playing.turn;
            playing = null;
            garden.show(done.after);
            shadows();
            show();
            if (running) play();
        }
        garden.tick(now);
        if (follow.checked) frame(garden.places(playing?.turn.after ?? world()));
        tick(performance.now());
        controls.update();
        renderer.render(scene, camera);
        bubbles.place(renderer.domElement.clientWidth, renderer.domElement.clientHeight, performance.now());
    });
}

main().catch((e: unknown) => {
    byId('where', HTMLElement).textContent = e instanceof Error ? e.message : String(e);
});
