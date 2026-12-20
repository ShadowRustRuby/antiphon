// The viewer: a run played back turn by turn, in the garden, with its songs made audible. The watcher sees what
// neither being is shown: which thing is true (a gold ring), what each sang and how the other heard it, and what each
// said to itself. If the run is still going, new turns are picked up as they are saved.
import { apply, BEFORE, GLOW, placeOf, solid, type BeingId, type Event, type World } from '../world';
import { FROM_ABOVE } from '../hint';
import { TOKEN_BUDGET } from '../mind';
import { dominant } from '../nature';
import { Bubbles, feed, momentOf } from './bubbles';
import { advance, begin, byId, MINDS, mindOf, stream, turnsOf, vocabulary, type Playing, type Thought, type Turn } from './play';
import { Garden, stage } from './scene';
import { Voices } from './sound';

//==== a run, as the local server has it

async function load(name: string): Promise<{ turns: Turn[]; start: World; running: boolean; events: Event[] }> {
    const got = await fetch(`api/run/${name}`, { cache: 'no-store' });
    if (!got.ok) throw new Error(`there is no run called ${name}`);
    const run: { events: Event[]; thoughts: Thought[]; running?: boolean } = await got.json();
    const first = run.events[0];
    return { turns: turnsOf(run.events, run.thoughts), start: first ? apply(BEFORE, first) : BEFORE, running: run.running === true, events: run.events };
}

/** the menu's meter: about how many tokens the run's minds have used, of the million it is given */
function meter(turns: readonly Turn[]): void {
    const counted = turns.filter((t) => t.thought?.tokens);
    const used = counted.reduce((sum, t) => sum + (t.thought?.tokens?.in ?? 0) + (t.thought?.tokens?.out ?? 0), 0);
    const uncounted = turns.length - counted.length;
    const mark = byId('tokens', HTMLElement);
    mark.title = `About ${used.toLocaleString('en-GB')} tokens used by their minds so far (${((used / TOKEN_BUDGET) * 100).toFixed(0)}% of the ${TOKEN_BUDGET.toLocaleString('en-GB')} this run is gauged against). An estimate from what was sent and answered${uncounted > 0 ? `; ${uncounted} earlier ${uncounted === 1 ? 'turn was' : 'turns were'} not counted` : ''}.`;
    mark.setAttribute('aria-label', mark.title);
    // the mark warms as the gauge fills, and is ringed once it is past
    mark.classList.toggle('past', used > TOKEN_BUDGET);
}

//==== the garden's controls (the side menu)

const post = (name: string, what: string, body: unknown): Promise<Response> => fetch(`api/run/${name}/${what}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

/**
 * the side menu: which run, whose minds, how many turns, and Run and Stop; how loud the voices and the garden are for
 * the watcher; and how loud the garden is for the beings. `minds` are the minds the run has used so far, if any
 */
/**
 * Phil's chat with the beings, top left: what has been said from above so far (from the run's events), and a box to say
 * more. A thing said is told to a being when its own turn next ends, so it is shown as waiting until the run has it
 */
function chat(name: string, events: () => readonly Event[]): () => void {
    const [said, words, to, status] = [byId('chat-said', HTMLElement), byId('chat-words', HTMLTextAreaElement), byId('chat-to', HTMLSelectElement), byId('chat-status', HTMLElement)];
    const waiting: { to: string; words: string }[] = [];
    const line = (who: string, text: string, pending: boolean): HTMLElement => {
        const p = document.createElement('p');
        p.className = pending ? 'pending' : '';
        const whom = document.createElement('span');
        whom.textContent = `${who === 'a' ? 'to the first' : who === 'b' ? 'to the second' : 'to both'}${pending ? ' (waiting for its turn to end)' : ''}`;
        p.append(whom, text);
        return p;
    };
    const show = (): void => {
        // (every event of the run, not only its finished turns: a word just said waits after the last of them)
        // (what has been heard is shown among the thoughts, in the stream above: here only what is still waiting)
        const heard = events().flatMap((e) => (e.type === 'told' && e.news.startsWith(FROM_ABOVE) ? [{ who: e.who, text: e.news.slice(FROM_ABOVE.length) }] : []));
        // what the run now has is no longer waiting
        for (let k = waiting.length - 1; k >= 0; k--) if (heard.some((h) => h.text.slice(0, 24) === waiting[k]?.words.replace(/\s+/g, ' ').trim().slice(0, 24))) waiting.splice(k, 1);
        said.replaceChildren(...waiting.map((w) => line(w.to, w.words, true)));
        said.scrollTop = said.scrollHeight;
    };
    const send = async (): Promise<void> => {
        const text = words.value.trim();
        if (!text) return;
        status.textContent = '';
        const answer = await post(name, 'hint', { to: to.value, words: text });
        if (!answer.ok) {
            status.textContent = (await answer.json().catch(() => ({ error: 'It could not be said.' }))).error ?? 'It could not be said.';
            return;
        }
        waiting.push({ to: to.value, words: text });
        words.value = '';
        show();
    };
    byId('chat-send', HTMLButtonElement).addEventListener('click', () => void send());
    words.addEventListener('keydown', (e) => {
        // (so that typing does not turn the garden or play a turn)
        e.stopPropagation();
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            void send();
        }
    });
    show();
    return show;
}

function sideMenu(name: string, voices: Voices, minds: Readonly<Record<BeingId, string | undefined>>, ambient: number, begun: () => void, onNow = 'ode'): void {
    const run = byId('run-name', HTMLInputElement);
    run.value = name;
    for (const who of ['a', 'b'] as const) {
        const choose = byId(`mind-${who}`, HTMLSelectElement);
        for (const [mind, label] of Object.entries(MINDS)) choose.add(new Option(label, mind, false, mind === (minds[who] ?? (who === 'a' ? 'fast' : 'smart'))));
    }
    const status = byId('run-status', HTMLElement);
    byId('go', HTMLButtonElement).addEventListener('click', async () => {
        voices.wake();
        const to = run.value.trim().toLowerCase();
        if (!/^[a-z0-9][a-z0-9-]{0,40}$/.test(to)) return void (status.textContent = 'A run’s name is small letters, numbers and dashes.');
        const sent = await post(to, 'turns', { turns: byId('turns', HTMLInputElement).valueAsNumber, a: byId('mind-a', HTMLSelectElement).value, b: byId('mind-b', HTMLSelectElement).value, live: byId('live', HTMLInputElement).checked, eyes: byId('eyes', HTMLInputElement).checked });
        if (!sent.ok) return void (status.textContent = String((await sent.json().catch(() => ({ error: 'It could not be started.' }))).error));
        // another run's name: go and watch that one
        if (to !== name) return void (location.search = `?run=${to}`);
        begun();
    });
    byId('stop', HTMLButtonElement).addEventListener('click', () => void post(name, 'stop', {}));
    byId('loud', HTMLInputElement).addEventListener('input', (e) => { if (e.target instanceof HTMLInputElement) voices.loudness(e.target.valueAsNumber); });
    byId('garden-loud', HTMLInputElement).addEventListener('input', (e) => {
        voices.wake();
        if (e.target instanceof HTMLInputElement) voices.gardenLoudness(e.target.valueAsNumber);
    });
    const forThem = byId('ambient', HTMLInputElement);
    const said = byId('ambient-value', HTMLElement);
    forThem.value = String(ambient);
    said.textContent = `${Math.round(ambient * 100)}%`;
    forThem.addEventListener('input', () => { said.textContent = `${Math.round(forThem.valueAsNumber * 100)}%`; });
    forThem.addEventListener('change', () => void post(name, 'ambient', { level: forThem.valueAsNumber }));
    const record = byId('record', HTMLSelectElement);
    record.value = onNow;
    record.addEventListener('change', async () => {
        const sent = await post(name, 'record', { name: record.value });
        if (sent.ok) return void (status.textContent = 'The record is changed: they will hear it at their next moment.');
        status.textContent = String((await sent.json().catch(() => ({ error: 'The record could not be changed.' }))).error);
        record.value = onNow;
    });
}

//==== each being's ways and what is said of it

/**
 * two small lights at the foot of the page, one for each being, each with the number of ways it holds; pressed, a
 * light opens a sheet of those ways, as of the turn being shown (Phil, 9 December 2026: "2 little glowing blobs at the
 * bottom left with a 'ways' count inside that when clicked shows a modal dialog with the ways each individual has
 * learned")
 */
type Held = NonNullable<Thought['ways']>;
const heldNow: Record<BeingId, { ways: Held; mind: string | undefined; turn: number }> = { a: { ways: [], mind: undefined, turn: 0 }, b: { ways: [], mind: undefined, turn: 0 } };
function blobs(turns: readonly Turn[], at: number): void {
    for (const who of ['a', 'b'] as const) {
        const upTo = turns.slice(0, at);
        heldNow[who] = { ways: upTo.findLast((t) => t.who === who)?.thought?.ways ?? [], mind: mindOf(upTo, who), turn: at };
        byId(`blob-${who}-count`, HTMLElement).textContent = String(heldNow[who].ways.length);
        byId(`blob-${who}`, HTMLButtonElement).title = `The ways the ${who === 'a' ? 'first' : 'second'} being has learned: ${heldNow[who].ways.length}`;
    }
}
function waysSheet(): void {
    const sheet = byId('ways-sheet', HTMLDialogElement);
    for (const who of ['a', 'b'] as const) {
        byId(`blob-${who}`, HTMLButtonElement).addEventListener('click', () => {
            const { ways, mind, turn } = heldNow[who];
            sheet.className = `sheet ${who}`;
            byId('ways-title', HTMLElement).textContent = `The ways the ${who === 'a' ? 'first' : 'second'} being has learned`;
            void mind;
            byId('ways-about', HTMLElement).textContent = `${aboutNow[who]} · as of turn ${turn} · ${ways.length === 0 ? 'no ways yet' : `${ways.length} of the 8 ways it may hold`}`;
            byId('ways-list', HTMLOListElement).replaceChildren(...ways.map((w) => {
                const li = document.createElement('li');
                const text = document.createElement('p');
                text.textContent = w.text;
                const count = document.createElement('span');
                count.textContent = w.worked === 0 ? 'not yet borne out' : `borne out ${w.worked} ${w.worked === 1 ? 'time' : 'times'}`;
                li.append(text, count);
                return li;
            }));
            sheet.showModal();
        });
    }
    byId('ways-close', HTMLButtonElement).addEventListener('click', () => sheet.close());
    // their words: the same kind of sheet, opened from the little table beside the two lights (Phil: "a little table icon on the bottom left that opens a modal to see the dictionary")
    const words = byId('words-sheet', HTMLDialogElement);
    byId('blob-words', HTMLButtonElement).addEventListener('click', () => words.showModal());
    byId('words-close', HTMLButtonElement).addEventListener('click', () => words.close());
    words.addEventListener('click', (e) => { if (e.target === words) words.close(); });
    // a press outside the sheet closes it
    sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
}

/** what is said of each being on its sheet of ways: its mind, its glow, what it has gathered */
const aboutNow: Record<BeingId, string> = { a: '', b: '' };
function about(who: BeingId, world: World, mind: string | undefined): void {
    const b = world.beings[who];
    // (its part in the old guessing game is said only for runs made then)
    const part = world.round.candidates.length === 0 ? '' : world.round.seer === who ? ' · sees which is true, cannot touch' : ' · can touch, does not know which';
    const name = world.words[`being:${who}`]?.agreed ? ' · it has a name' : '';
    aboutNow[who] = `${mind ? (MINDS[mind] ?? mind) : ''}${part} · ${b.colour === GLOW.rest ? 'pale' : `glowing ${b.colour}`} · gathered ${b.energy} of ${b.holds}${name}`;
}

//==== a being's own eyes

/**
 * the page as one being's eyes (?eye=a&turn=12): the garden as that being's turn ended, seen from where it hovered,
 * looking where it chose, with nothing written over it and nothing shown that it may not know (the true thing's gold
 * ring only if it is the seer). src/eye.ts takes a picture of this for the being
 */
async function eyes(name: string, who: BeingId, turnNumber: number): Promise<void> {
    document.body.classList.add('eye');
    const { renderer, scene, camera, tick } = stage(byId('scene', HTMLDivElement));
    const garden = new Garden(scene);
    const { turns } = await load(name);
    const world = turns[turnNumber]?.after;
    if (!world) throw new Error(`the run has no turn ${turnNumber}`);
    garden.show(world, world.round.seer === who);
    // it does not see its own light
    garden.lights[who].group.visible = false;
    const me = world.beings[who];
    const towards = me.looked ?? world.beings[who === 'a' ? 'b' : 'a'];
    camera.fov = 78;
    camera.near = 0.03;
    // from where it hovers, in the place it is in (the garden or a room of the house), toward where it looked
    camera.position.copy(Garden.over(me.x, me.z, placeOf(me)));
    camera.lookAt(Garden.over(towards.x, towards.z, placeOf(me)).setY(0.45));
    camera.updateProjectionMatrix();
    tick(0);
    renderer.render(scene, camera);
    renderer.render(scene, camera);
    document.body.dataset.eye = 'ready';
}

//==== the page

async function main(): Promise<void> {
    const asked = new URLSearchParams(location.search);
    const name = asked.get('run') ?? (await (await fetch('api/runs')).json())[0] ?? '';
    const eye = asked.get('eye');
    if (eye === 'a' || eye === 'b') return eyes(name, eye, Number(asked.get('turn') ?? 0));
    const { renderer, scene, camera, controls, tick, shadows, frame } = stage(byId('scene', HTMLDivElement));
    const garden = new Garden(scene);
    const voices = new Voices();
    // each being's thought and song in flat bubbles over it, which the watcher may hide (shared with the story page)
    const bubbles = new Bubbles(byId('scene', HTMLDivElement), camera, garden.lights);
    const bubblesTick = byId('bubbles', HTMLInputElement);
    bubblesTick.addEventListener('change', () => { bubbles.visible = bubblesTick.checked; });
    // the camera keeps the two beings and the things in play in view, until the watcher takes hold of it
    const follow = byId('follow', HTMLInputElement);
    controls.addEventListener('start', () => { follow.checked = false; });
    let { turns, start, running: atWork, events } = await load(name);
    // the page opens on the run as it is now, not at its beginning: opened at turn 0 with Play pressed, an old run
    // playing back looked like a new one being lived (Phil, 6 December 2026: "ah am i watching a playback?")
    let at = turns.length;
    let playing: Playing | null = null;
    let running = false;
    let turned = 0;
    const scrub = byId('scrub', HTMLInputElement);
    /** a thing a being named is shown: the camera goes to it, it gives off a ring, and what it is is written at the top */
    const point = (id: string, name: string): void => {
        const now = playing?.turn.after ?? world();
        const thing = now.things.find((t) => t.id === id);
        const at = garden.where(id);
        if (!thing || !at) return;
        follow.checked = false;
        const away = camera.position.clone().sub(controls.target).normalize().multiplyScalar(5.5);
        controls.target.copy(at).setY(0.4);
        camera.position.copy(controls.target).add(away);
        turned = performance.now() + 5000;
        garden.answer(id, performance.now() / 1000);
        garden.beacon(id, performance.now() / 1000);
        byId('pointed', HTMLElement).textContent = `“${name}” is the ${thing.colour} ${thing.kind} at ${thing.x}, ${thing.z}: ${dominant(thing).join(' and ')}${solid(now, thing) ? ' (solid)' : ' (not yet named)'}`;
    };
    const world = (): World => turns[at]?.before ?? turns[turns.length - 1]?.after ?? start;
    const show = (): void => {
        const now = world();
        if (!playing) garden.show(now);
        const turn = playing?.turn ?? turns[at - 1];
        const asNow = playing ? playing.turn.after : now;
        vocabulary(asNow, voices);
        byId('blob-words-count', HTMLElement).textContent = String(Object.values(asNow.words).filter((w) => w.agreed).length);
        for (const who of ['a', 'b'] as const) {
            // whose mind each being has: the mind of its latest turn so far (a mind may be changed between turns)
            about(who, playing ? playing.turn.after : now, mindOf(turns.slice(0, Math.max(at, 2)), who));
            // the light of the being whose turn is shown burns a little brighter
            byId(`blob-${who}`, HTMLElement).classList.toggle('turn', turn?.who === who);
        }
        meter(turns);
        stream(turns, at, events);
        if (!playing) feed(bubbles, turns, at, momentOf(turns, at - 1), false, performance.now());
        blobs(turns, at);
        scrub.max = String(turns.length);
        scrub.value = String(at);
        byId('where', HTMLElement).textContent = `${name} · ${at < turns.length ? 'PLAYBACK of an earlier turn' : atWork ? 'LIVE' : 'as it is now'} · turn ${at} of ${turns.length} · ${Object.values(now.words).filter((w) => w.agreed).length} words agreed · ${now.things.filter((t) => t.kind !== 'picture' && solid(now, t)).length} of ${now.things.filter((t) => t.kind !== 'picture').length} things solid${now.houseOpen ? ' · the house is open' : ''}`;
    };
    const play = (): void => {
        const turn = turns[at];
        if (!turn || playing) return;
        garden.show(turn.before);
        playing = begin(turn, garden, voices, performance.now() / 1000, false);
        at++;
        // lived without turns, the other being's part of the same beat happens at the same moment: sung together, heard together
        const pair = turns[at];
        if (pair && turn.beat !== undefined && pair.beat === turn.beat) {
            // (the record's tune is already sounding for this beat: it is not played a second time over itself)
            const also = begin(pair, garden, voices, performance.now() / 1000, false, false);
            playing = { turn: pair, began: playing.began, lasts: Math.max(playing.lasts, also.lasts), moves: [...playing.moves, ...also.moves], lifts: [...playing.lifts, ...also.lifts] };
            at++;
        }
        show();
        feed(bubbles, turns, at, momentOf(turns, at - 1), true, performance.now());
    };
    byId('play', HTMLButtonElement).addEventListener('click', () => {
        voices.wake();
        running = !running;
        byId('play', HTMLButtonElement).textContent = running ? 'Pause' : 'Play';
        if (running) play();
    });
    byId('step', HTMLButtonElement).addEventListener('click', () => {
        voices.wake();
        play();
    });
    scrub.addEventListener('input', () => {
        playing = null;
        at = scrub.valueAsNumber;
        show();
    });
    /** the turns last asked for: how many, how many turns the run had then, and how many of the page's turns make one of them (a moment is the two beings' parts) */
    let lastAsking: { wanted: number; from: number; each: number } | null = null;
    const turnsControl = byId('turns', HTMLInputElement);
    const turnsSaid = byId('turns-said', HTMLOutputElement);
    turnsControl.addEventListener('input', () => { turnsSaid.textContent = turnsControl.value; });
    const countDown = (): void => {
        if (!lastAsking) return;
        if (!atWork) {
            // they are used up, or the run was stopped: the control goes back to what was asked for
            turnsControl.value = String(lastAsking.wanted);
            turnsControl.disabled = false;
            lastAsking = null;
        } else {
            turnsControl.value = String(Math.max(0, lastAsking.wanted - Math.floor((turns.length - lastAsking.from) / lastAsking.each)));
            turnsControl.disabled = true;
        }
        turnsSaid.textContent = turnsControl.value;
    };
    const status = (): void => { byId('run-status', HTMLElement).textContent = atWork ? 'The turns are being run: each appears here as it is finished.' : turns.length === 0 ? 'This run has not begun.' : ''; };
    const said = chat(name, () => events);
    waysSheet();
    sideMenu(name, voices, { a: mindOf(turns, 'a'), b: mindOf(turns, 'b') }, (turns[turns.length - 1]?.after ?? start).ambient, () => {
        // the turns asked for are watched as they come: from the latest turn on, playing; and the turns control runs down as they are used
        const wanted = byId('turns', HTMLInputElement);
        lastAsking = { wanted: wanted.valueAsNumber, from: turns.length, each: byId('live', HTMLInputElement).checked ? 2 : 1 };
        atWork = true;
        at = turns.length;
        running = true;
        byId('play', HTMLButtonElement).textContent = 'Pause';
        status();
        show();
    }, (turns[turns.length - 1]?.after ?? start).record ?? 'ode');
    status();
    // a run still going: new turns are picked up as they are saved
    setInterval(() => {
        if (document.hidden) return;
        void load(name).then((fresh) => {
            if (fresh.events.length !== events.length) {
                events = fresh.events;
                said();
            }
            if (fresh.running !== atWork) {
                atWork = fresh.running;
                status();
            }
            if (fresh.turns.length > turns.length) {
                turns = fresh.turns;
                start = fresh.start;
                if (!playing) show();
                if (running && !playing) play();
            }
            countDown();
        }).catch(() => undefined);
    }, 4000);
    show();
    // how often it is drawn: smoothly while a turn is playing or the view is being turned, and only a few times a
    // second otherwise (the lights bob and the bees fly, which needs little); not at all while the page is hidden
    let drawn = 0;
    controls.addEventListener('change', () => { turned = performance.now(); });
    renderer.setAnimationLoop(() => {
        const since = performance.now() - drawn;
        const busy = playing !== null || garden.busy || follow.checked || performance.now() - turned < 400;
        if (document.hidden || since < (busy ? 30 : 160)) return;
        drawn = performance.now();
        const now = performance.now() / 1000;
        if (playing && advance(playing, garden, now)) {
            const done = playing.turn;
            playing = null;
            garden.show(done.after);
            shadows();
            show();
            if (running) play();
        }
        // the small light beside the voices' loudness is dim until the browser lets sound out (it holds it back until something is pressed), and stirs when sound is coming
        const sound = voices.state();
        const light = byId('vol-beings', HTMLElement);
        light.classList.toggle('asleep', !sound.awake);
        light.style.transform = `scale(${(1 + Math.min(0.5, sound.level * 1.5)).toFixed(2)})`;
        light.title = sound.awake ? 'The beings’ voices, for you' : 'The beings’ voices, for you. No sound yet: the browser holds it back until you press Play, One turn or Run them.';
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
