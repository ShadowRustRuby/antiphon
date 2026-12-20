// Flat bubbles over the garden, one column to each being (Phil, 20 December 2026: "little flat thought bubbles coming
// out of each antiphon ... when they speak ... their words (with translated in brackets) ... in a speech bubble. the
// flat speech bubble thought bubble should follow the camera eye and remain centred on each antiphon"). Each column is
// plain HTML over the canvas, placed every time the garden is drawn by projecting its being's light through the camera,
// so it stays centred on the being as it moves, as the view turns or zooms, and as the window changes size. From the
// being upwards: what it sang (a small score, the notes in words, and their meaning in brackets), then its thought.
// Two beings close together on the screen overlap: they are never pushed apart (Phil's rule: fix the mechanism, never
// rearrange to dodge the case). The being whose turn is shown is drawn in front and the other's thought is faded back.
// Positions are set through the style object (CSSOM), which a strict Content-Security-Policy allows; no style is ever
// written into markup.
import * as THREE from 'three';
import type { Note } from '../voice';
import type { BeingId } from '../world';
import { listening, type Turn } from './play';
import { VOICE_HUE, type Light } from './scene';
import { plainNotes, translate } from './story-words';

/** a song as its bubble shows it */
export interface Sung {
    readonly phrase: readonly Note[];
    readonly meaning: string;
}

const SVG = 'http://www.w3.org/2000/svg';
/** how far above a being's light its column begins, in metres of the garden (clear of its name) */
const ABOVE = 0.95;
/** how long a song's bubble stays once its turn is over, ms */
export const LINGER = 1500;
/** under this width the page is a phone's: the other being's column is folded to its meaning alone */
export const NARROW = 760;

/** a song as a tiny flat score: a dot to each note, set by its pitch, in its voice's colour, longer for a longer note */
function score(phrase: readonly Note[]): SVGSVGElement {
    const svg = document.createElementNS(SVG, 'svg');
    const widths = phrase.map((n) => Math.max(6, Math.round(n.length * 16)));
    const wide = widths.reduce((sum, w) => sum + w + 3, 1);
    svg.setAttribute('width', String(wide));
    svg.setAttribute('height', '22');
    svg.setAttribute('viewBox', `0 0 ${wide} 22`);
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('bub-score');
    let x = 1;
    for (const [k, note] of phrase.entries()) {
        const dot = document.createElementNS(SVG, 'rect');
        const w = widths[k] ?? 6;
        dot.setAttribute('x', String(x));
        dot.setAttribute('y', (17 - note.pitch * 14).toFixed(1));
        dot.setAttribute('width', String(w));
        dot.setAttribute('height', '4');
        dot.setAttribute('rx', '2');
        dot.setAttribute('fill', `#${VOICE_HUE[note.voice].toString(16).padStart(6, '0')}`);
        svg.append(dot);
        x += w + 3;
    }
    return svg;
}

interface Column {
    readonly anchor: HTMLDivElement;
    readonly thought: HTMLDivElement;
    readonly head: HTMLSpanElement;
    readonly text: HTMLParagraphElement;
    readonly trail: HTMLDivElement;
    readonly speech: HTMLDivElement;
    /** when the song's bubble goes (ms on the page's clock), or Infinity while it is the song of the turn shown */
    until: number;
}

export class Bubbles {
    private readonly layer = document.createElement('div');
    private readonly columns: Record<BeingId, Column>;
    private readonly at = new THREE.Vector3();
    private shown = true;

    constructor(parent: HTMLElement, private readonly camera: THREE.Camera, private readonly lights: Readonly<Record<BeingId, Light>>) {
        this.layer.className = 'bub-layer';
        this.layer.setAttribute('aria-hidden', 'true');
        const column = (who: BeingId): Column => {
            const anchor = document.createElement('div');
            anchor.className = `bub ${who} hidden`;
            const col = document.createElement('div');
            col.className = 'bub-col';
            const thought = document.createElement('div');
            thought.className = 'bub-thought';
            const head = document.createElement('span');
            const text = document.createElement('p');
            thought.append(head, text);
            const trail = document.createElement('div');
            trail.className = 'bub-trail';
            trail.append(document.createElement('i'), document.createElement('i'), document.createElement('i'));
            const speech = document.createElement('div');
            speech.className = 'bub-speech gone';
            col.append(thought, trail, speech);
            anchor.append(col);
            this.layer.append(anchor);
            return { anchor, thought, head, text, trail, speech, until: 0 };
        };
        this.columns = { a: column('a'), b: column('b') };
        parent.append(this.layer);
    }

    /** whether the reader wants them at all (the "Bubbles" tick) */
    set visible(on: boolean) {
        this.shown = on;
        this.layer.classList.toggle('off', !on);
    }

    /** a being's thought, or none yet; a listening half's is smaller and fainter */
    thought(who: BeingId, text: string | undefined, head: string, small: boolean): void {
        const c = this.columns[who];
        c.thought.classList.toggle('gone', !text);
        c.trail.classList.toggle('gone', !text);
        c.thought.classList.toggle('small-one', small);
        c.head.textContent = head;
        c.text.textContent = text ?? '';
        if (text) c.thought.title = text;
    }

    /** what a being sang this turn, shown until told otherwise; or nothing */
    speech(who: BeingId, songs: readonly Sung[] | null): void {
        const c = this.columns[who];
        if (!songs || songs.length === 0) {
            c.until = 0;
            c.speech.classList.add('gone');
            return;
        }
        c.until = Infinity;
        c.speech.replaceChildren(...songs.map((song) => {
            const line = document.createElement('div');
            line.className = 'bub-song';
            const notes = document.createElement('span');
            notes.className = 'bub-notes';
            notes.textContent = plainNotes(song.phrase);
            const meaning = document.createElement('span');
            meaning.className = 'bub-meaning';
            meaning.textContent = song.meaning;
            line.append(score(song.phrase), notes, meaning);
            return line;
        }));
        c.speech.classList.remove('gone', 'fading');
    }

    /** a song's bubble let go: it fades a little after now, unless it is already going */
    release(who: BeingId, now: number): void {
        const c = this.columns[who];
        if (c.until === Infinity) c.until = now + LINGER;
    }

    /** which column is in front (the being whose turn is shown), and whether both act in the same moment */
    order(front: BeingId | null, together: boolean): void {
        for (const who of ['a', 'b'] as const) {
            const c = this.columns[who];
            const ahead = front === null || front === who;
            c.anchor.classList.toggle('front', front === who);
            // (in the same moment both are the turn shown: neither is faded back)
            c.anchor.classList.toggle('back', !ahead && !together);
            // on a phone the other being is folded to what its song meant
            c.anchor.classList.toggle('folded', !ahead);
        }
    }

    /**
     * each column set over its being, as the camera now sees it (called each time the garden is drawn, after the
     * camera has moved); a column is hidden while its being is behind the camera or off the screen
     */
    place(width: number, height: number, now: number): void {
        this.layer.classList.toggle('narrow', width < NARROW);
        if (!this.shown) return;
        for (const who of ['a', 'b'] as const) {
            const c = this.columns[who];
            if (c.until !== Infinity && c.until > 0) {
                if (now >= c.until) {
                    c.until = 0;
                    c.speech.classList.add('gone');
                    c.speech.classList.remove('fading');
                } else c.speech.classList.add('fading');
            }
            const group = this.lights[who].group;
            // across the screen it sits on the being itself; only its height is taken from a point above the being
            // (seen from close by and off to one side, a point above a thing is not straight above it on the screen,
            // and the column drifted a dozen pixels off its being)
            const x = (this.at.copy(group.position).project(this.camera).x + 1) / 2 * width;
            this.at.copy(group.position);
            this.at.y += ABOVE * group.scale.y;
            this.at.project(this.camera);
            const y = (1 - this.at.y) / 2 * height;
            // (behind the camera a point projects past the far side of the view; off the screen it is out of reach anyway)
            const out = !group.visible || this.at.z > 1 || this.at.z < -1 || x < -40 || x > width + 40 || y < 0 || y > height + 40;
            c.anchor.classList.toggle('hidden', out);
            if (!out) c.anchor.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        }
    }
}

/** the turns a moment is made of: the turn shown, and in a run lived without turns its partner in the same beat */
export function momentOf(turns: readonly Turn[], last: number): Turn[] {
    const turn = turns[last];
    if (!turn) return [];
    const partner = turns[last - 1];
    return turn.beat !== undefined && partner?.beat === turn.beat ? [partner, turn] : [turn];
}

/**
 * the bubbles set for the turn shown: each being's latest thought as of `at` turns, and the songs of the moment being
 * played or shown, each read as of the world after its own turn (never the run's end). `playing`: a turn has just begun,
 * so a song from before it is let go to fade; otherwise (paused, scrubbed, at rest) only the moment's songs are shown
 */
export function feed(bubbles: Bubbles, turns: readonly Turn[], at: number, moment: readonly Turn[], playing: boolean, now: number): void {
    const upTo = turns.slice(0, at);
    for (const who of ['a', 'b'] as const) {
        const k = upTo.findLastIndex((t) => t.who === who && Boolean(t.thought?.thought));
        const t = upTo[k]?.thought;
        bubbles.thought(who, t?.thought, k < 0 ? '' : `${k + 1} · the ${who === 'a' ? 'first' : 'second'}${listening(t) ? ', listening' : ''}`, listening(t));
        const songs = moment.flatMap((turn) => turn.events.flatMap((e) => (e.type === 'sang' && e.who === who ? [{ phrase: e.phrase, meaning: translate(e, turn.after) }] : [])));
        if (songs.length > 0) bubbles.speech(who, songs);
        else if (playing) bubbles.release(who, now);
        else bubbles.speech(who, null);
    }
    const whose = new Set(moment.map((t) => t.who));
    bubbles.order(moment[moment.length - 1]?.who ?? null, whose.size > 1);
}
