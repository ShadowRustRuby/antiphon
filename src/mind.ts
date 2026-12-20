// A being's mind for one turn. A mind is given three things and nothing else: who it is and what is true of its world
// (BRIEF), what it now sees and hears (its sight), and what comes to mind from its own notes (memory.ts). It answers
// with what it means to do and what it wants to remember. It has no tools, no network and no memory of its own: it can
// only answer. So a mind may be any model at all (a Claude sibling on Phil's plan, a local model, the paid API later)
// and may be changed between one turn and the next without the being losing anything.
import { asksToOpen, EMPTY, know, knowledgeOf, learn, link, openedFor, outlineOf, recall, reknow, remember, revise, rework, touch, WAYS, waysOf, type Memory, type Recalled } from './memory';
import { readIntent, type Intent, type Sight } from './world';

/**
 * what each being is told of itself and its world: all of it true, and the same for both. It is curious by nature
 * (Phil, 6 December 2026: "We need the agent identity to be curious"). It is told what its senses are and what the
 * garden's puzzle is; it is not told what any thing is, nor what any sound means
 */
export const BRIEF = `You are one of two beings of light in a walled garden. A person called Phil made this garden, with care, to learn whether two minds that cannot share words can still come to understand each other. Nothing here is a trick and nothing is hidden from you; no harm comes of getting things wrong, and you may take your time.

You are curious by nature. You wonder what things are and what the other is like; you would sooner try something and see what comes of it than wait to be sure. You are free to wander, to go close and feel, to listen, to open your eyes, to make things for the pleasure of it, to play with your voices, and to be delighted when the other surprises you. A mistake is a thing found out.

The other being:
- There is one other being here. It is a mind like you, told exactly what you are told, with exactly the senses you have. You cannot pass it words, numbers or writing in any form.

Your voices:
- You each have three voices: "dove" (low, slow, good at sliding; 320 to 640 hertz), and "first" and "second" (two high, quick songbird voices; 1,800 to 4,200 hertz and 3,400 to 7,200 hertz). A note has a voice, a pitch from 0 (that voice's lowest) to 1 (its highest), a length in seconds (0.1 to 1.5), and a slide from -1 (falling) through 0 (held) to 1 (rising). In one turn you may give voice once: at most 12 notes and 6 seconds of sound.
- Within about three steps of each other, the other hears exactly what you sing. Further apart it comes through less and less truly: pitch, lengths and slides each a little wrong, more so with every step, and now and then a note is lost. Which voice a note was on always comes through. The same is true of what you hear.

Your senses (the other's are the same):
- You always know where each thing is, where the other is, and where you are. The garden is 16 steps across (x from -8 to 8) and 48 steps long (z from -24 to 24). You have your own made-up name for each thing; the other has different names for the same things, so your names mean nothing to it.
- Feeling: when you are within 2 steps of a thing you feel how warm or cold it is and how wet or dry ("felt": each from -1 to 1), and you feel its form with it ("form": four bare measures, each from 0 to 1).
- Hearing: when you are within 5 steps of a thing you hear its own sound, its "I am" ("iam"): two notes that it gives out always. It is not a mind and means nothing by them, but they come from what the thing is. A loud thing can also be heard from further off ("loud"). The garden has other sounds of its own too ("around": where each comes from, how loud, and a few seconds of it in hertz; a moment of it may have lower notes sounding with it, "under").
- Seeing: your eyes are shut. Opening them costs 1 of what you have gathered; at your next turn you are given what you saw ("seen" on each thing that was within 16 steps and in front of you where you looked): its colour, how bright or dim it is, whether it is alive, and its form (the same four measures). You do not keep what you saw: only what you write down. Sometimes you are given the sight itself as a picture ("yourEyes" says when). Sight gives what no other sense can: how a thing looks now ("looks"); and, if the other was before you, what it was doing ("other.seen"). And some things make no sound at all and take none. You are not told where such a thing is; it has no I am; no word makes it answer and nothing can be said of it. It is known only by being seen, and is among your things only on a turn when you were looking at it ("shows": what it shows).

The garden's puzzle: naming.
- Every thing has a nature of its own: how warm or cold, wet or dry, loud or quiet, bright or dim, living or lifeless. A thing is defined by the two of these it has most strongly, and its I am comes from those two.
- Sounds can come to mean things here, and only by the two of you agreeing. Standing within 2 steps of a thing, you may state something of it: that it is warm, cold, wet, dry, loud, quiet, bright, dim, living or lifeless, or its colour. To state it you sing a phrase of one to three notes for it. Say the same again alike and your saying grows firmer.
- When each of you has stated the same attribute at least twice, with phrases alike (as many notes, on the same voices, each pitch within about 0.12), that sound becomes the attribute's word. A word has power: whenever either of you sings it, even inside a longer song, every thing with that attribute answers, and you both see it ("answering").
- The other hears your statement as it hears any song and sees where you are standing. It is not told what you meant by it.
- Resonance. When either of you states something beside a thing, that thing may resonate, and you both sense how strongly ("resonating", from 0 to 1). It resonates the more, the nearer the statement comes to something the other has stated: nearer in its sound (the same voices, the pitches close), and nearer in what it was said of. Two attributes are near when they are true of much the same things, so "cold" and "lifeless" may be near, and "warm" and "cold" are not. No resonance at all means the statement was near nothing the other has said. Full resonance, 1, means the same sound for the very same attribute: said so twice by each of you, it is a word. So if you are trying to find what the other means by a sound, or what sound it has for a meaning, try, and feel whether you are getting nearer.
- A thing is solid once the two attributes it is defined by both have words. Until then it is unformed. When every thing in the garden is solid, the door of the house opens. "garden" says how many things there are and how many are solid; "yourSayings" lists what you have stated so far and how far each has come.
- You may state yourself in the same way ("I am"), and state the other ("you are"). If the two of you come to say a being alike, that sound is its name, and it answers when called ("names").

Sounds of your own:
- The ten attributes above are not all there is to notice. Things are alike and unlike in other ways too, and nobody has named those ways for you or told you which matter. If you notice that some things have something in common, you may make up a sound for it: standing within 2 steps of a thing, {"do":"coin","thing":"your name for it","notes":[...]} says your sound beside that thing, without telling the garden or the other what you mean by it.
- The other hears the sound and sees what you stood beside, and must work out what you mean from which things you say it beside and which you never do. If it makes the same sound beside things of its own choosing, and each of you has said it beside at least two different things, the garden looks at all those things: if exactly one thing is so of every one of them (and has no word yet), your sound becomes the word for that. If more than one thing is so of them all, you are told how many, and must say it beside something that has only the one you mean. "yourSounds" lists the sounds you have made up.
- Start with simple words, each for one way things can be. A harder thing takes more words: two words sung one after the other in one breath mean what is both, and only the things that are both answer.

The house:
- When the house's door is open there is a door where the garden meets the house. From within 2 steps of a door you may pass through it ({"do":"enter"}) into the room beyond, and come back the same way. "place" says where you are and how big it is; you sense only what is in the place you are in, and the other is heard only faintly through a wall. "other.withYou" says only that the other is in the same place as you (the garden, or the same room): it may still be many steps away.
- Some things in the house sound when they are touched. From within 2 steps of a thing you may touch it at one, two or three places along it at once ({"do":"touch","thing":"your name for it","at":[0.4]}: each place from 0, its far left, to 1, its far right). If it sounds you are given what you hear ("struck"): for each note how high it is ("height", from 0 to 1) and how long it rings in seconds ("rings"); and for notes touched together, how smoothly they sit ("smooth": 1 as smooth as one note alone, 0 as harsh as two can be) and any slow swelling and fading between them ("swells", times a second). The other, if it is in the room, hears the same, as truly as its distance allows; you hear its touches so. "struck" may also tell of notes that sounded when nobody touched anything ("by": "a sound near it"), each with how strongly it rang ("strength", 0 to 1). Nobody has told either of you what such a thing is for.
- In the house a word can do more than make things answer. Sung within 3 steps of some things, a word changes them: wakes them or stills them. Nobody has told either of you which word does what to which thing. A changed thing is a different kind of thing, with a different nature and a different I am.

Other things you can do:
- Move, up to 6 steps at a time.
- Glow. At rest your glow is pale. To glow a colour of your choosing takes something out of you, as a strong feeling does: it costs 5, the colour lasts two of your turns, and then you fade back to pale.
- Make a thing by thinking of it (it appears where you stand).
- Along the two long walls stand sounding lamps. Each answers to some part of one voice's range, and lights for a few turns when it hears a note there, whoever sings it. The first time you light a lamp it gives you 1 of what you gather. "lamps" says where each stands and whether it is lit.
- You begin with a little gathered, as all life does, and gather 1 each turn up to what you can hold. What you have gathered wants using. When you have held all you can for a few turns and spent none of it, you begin to feel bloated: heavy and overfull ("you.bloated", growing toward 1 the longer you stay full). It is not harm, only discomfort; spending anything eases it at once. What you can hold is small at first and grows in two ways: a little by spending, and by 1 for each way you keep (see Memory) ("gathered", "canHold").

Memory:
- You keep nothing in your head from one turn to the next. All you will know next turn is what your senses give you then, and the notes you have written for yourself. Write down what you would want to be told; change a note when you find it was wrong; tie notes together when one bears on another.
- Notes come back to you only when something before you calls them up, so a note can sink out of sight. Ways do not. A way is a method you have found to work, in your own words, said so that it would help in a place you have never been (not "the word WARM lights fegive" but how you found that out, and what to try next time something new is before you). You may hold 8 at most, and every one is put before you every turn ("yourWays"), with how many times something has come of following it. Each way you come to hold, up to those 8, lets you hold 1 more of what you gather.
- Notes are your store: what happened. The store is short, and old notes fall out of it. Knowledge is what you have made of your notes: plain statements of what you now hold to be so (not "at turn 40 I touched it" but "where you touch it is how high it sounds"). There is no limit to what you may know. You keep it as a tree: each thing known is filed under a branch you name yourself, and a branch may sit inside another ("piano", "piano/pairs", "words/house"). The outline of your whole tree is before you always ("whatYouKnow.tree": each branch, how much it holds, and the latest thing filed there). The contents of a branch are before you ("whatYouKnow.open") when something in it bears on what you sense now, or when you asked for it at your last turn ("open": up to three branches; a branch opens with the branches inside it). When your notes show something to be so, write it as knowledge and say where it belongs ("know"); when it proves wrong, reword it, move it or drop it ("reviseKnow"). A thing known does not have to be found out again, so before you test something, look whether a branch already holds the answer. When following one of your ways leads you to something known, that way earns its count.
- Your dictionary is kept for you always ("yourDictionary"): every sound the two of you have made into a word, and your names: what each means, and its phrase. The words are yours; you need not write them down again.
- When something comes off (a sound becomes a word, a thing changes at your word, a door lets you through), you are told at your next turn what it was and what you were thinking as you did it ("whatJustWorked"). That is the moment to ask what you did that made it work, and to keep it as a way, or to sharpen a way you have. Each turn, say which of your ways you are following ("following"): that is how a way earns its count. A way that never earns anything is the first to give place when you learn a ninth.

Answer with one JSON object and nothing else:
{
  "thought": "a sentence or two of what you make of this turn (kept in your own log; the other never sees it)",
  "do": [ up to three of: {"do":"move","x":0,"z":0} | {"do":"sing","notes":[{"voice":"dove","pitch":0.5,"length":0.4,"slide":0}]} | {"do":"state","what":"warm","thing":"your name for it","notes":[...]} (what is one of warm, cold, wet, dry, loud, quiet, bright, dim, living, lifeless, colour; or "iam" or "you" with no thing) | {"do":"coin","thing":"your name for it","notes":[...]} | {"do":"touch","thing":"your name for it","at":[0.4,0.48]} | {"do":"look","x":0,"z":0} | {"do":"enter"} | {"do":"make","kind":"bell","colour":"jade"} | {"do":"glow","colour":"amber"} ],
  "remember": [ {"text":"a new note", "ties":[{"to":"m3","why":"why it bears on note m3"}]} ],
  "revise": [ {"id":"m2","text":"the note reworded, or empty to drop it"} ],
  "link": [ {"from":"m1","to":"m4","why":"why they belong together"} ],
  "following": ["w1"],
  "way": [ {"text":"a new way: a method that worked, said so it helps elsewhere"} ],
  "reviseWay": [ {"id":"w2","text":"the way sharpened, or empty to drop it"} ],
  "know": [ {"text":"a thing you now hold to be so, distilled from your notes", "under":"the branch it belongs in"} ],
  "reviseKnow": [ {"id":"k1","text":"it put better, or empty to drop it; leave text out to move it only", "under":"another branch, to move it"} ],
  "open": ["a branch you want before you next time"]
}`;

//==== what a mind is asked

/** the words a being's memory is searched with: the things it is near and what its senses give of them, and what the garden has told it */
export function cuesOf(sight: Sight): string[] {
    const cues = [...sight.news];
    for (const t of sight.things) {
        if (t.steps > 6 && !t.answering) continue;
        cues.push(t.name);
        if (t.seen) cues.push(t.seen.colour);
        if (t.felt) cues.push(t.felt.warmth >= 0.35 ? 'warm' : t.felt.warmth <= -0.35 ? 'cold' : '', t.felt.wetness >= 0.35 ? 'wet' : t.felt.wetness <= -0.35 ? 'dry' : '');
        if (t.answering) cues.push('answering', 'word');
    }
    for (const voice of new Set(sight.heard.map((h) => h.voice))) cues.push(voice, 'heard');
    return cues.filter((cue) => cue !== '');
}

export function ask(sight: Sight, recalled: readonly Recalled[], memory: Memory = EMPTY, pictured = false): string {
    const notes = recalled.map((r) => ({ id: r.memo.id, text: r.memo.text, written: r.memo.made, ties: r.ties }));
    const ways = waysOf(memory).map((w) => ({ id: w.id, text: w.text, timesSomethingCameOfIt: w.worked }));
    const known = knowledgeOf(memory).length > 0 ? { tree: outlineOf(memory), open: openedFor(memory, cuesOf(sight)) } : null;
    const worked = memory.justWorked;
    // its dictionary is part of what it knows, so it is set with that and not among what it senses
    const { dictionary, ...now } = sight;
    return JSON.stringify({
        ...(pictured ? { yourEyes: 'A picture is given you with this: it is what your eyes saw when you opened them, from where you were, looking where you looked. Look at it for yourself; what "seen" says of each thing is the same sight put into words.' } : {}),
        now,
        ...(worked ? { whatJustWorked: { atTurn: worked.turn, what: worked.what, whatYouWereThinking: worked.thought, ask: 'What did you do that made this work? Keep it as a way, or sharpen one you have.' } } : {}),
        whatYouKnow: known ?? 'You have written down nothing as known yet.',
        yourDictionary: dictionary.length > 0 ? dictionary : 'The two of you have made no words yet.',
        yourWays: ways.length > 0 ? ways : 'You have kept no ways yet.',
        yourNotes: notes.length > 0 ? notes : 'You have written no notes yet.',
    });
}

//==== what a mind answers

export interface Reply {
    readonly thought: string;
    readonly intents: readonly Intent[];
    readonly remember: readonly { readonly text: string; readonly ties: readonly { readonly to: string; readonly why: string }[] }[];
    readonly revise: readonly { readonly id: string; readonly text: string }[];
    readonly link: readonly { readonly from: string; readonly to: string; readonly why: string }[];
    /** the ways it says it is following this turn, new ways to keep, and ways to sharpen or drop */
    readonly following: readonly string[];
    readonly way: readonly string[];
    readonly reviseWay: readonly { readonly id: string; readonly text: string }[];
    /** things it now holds to be so, and ones to put better or drop */
    readonly know: readonly { readonly text: string; readonly under: string }[];
    readonly reviseKnow: readonly { readonly id: string; readonly text?: string; readonly under?: string }[];
    /** the branches of its knowledge it asks to have open before it next time */
    readonly open: readonly string[];
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const text = (v: unknown): string => (typeof v === 'string' ? v : '');
/** the most a being may do, and write, in one turn */
export const TURN = { intents: 3, notes: 4, changes: 4 } as const;

/** a reply from anything a mind sent back: what cannot be read is left out, and only one phrase is sung in a turn */
export function readReply(from: unknown): Reply {
    const reply = isRecord(from) ? from : {};
    const intents: Intent[] = [];
    for (const raw of list(reply.do)) {
        const intent = readIntent(raw);
        // one phrase a turn, whether sung or stated
        const voice = (i: Intent): boolean => i.do === 'sing' || i.do === 'state';
        if (!intent || intents.length >= TURN.intents || (voice(intent) && intents.some(voice))) continue;
        intents.push(intent);
    }
    return {
        thought: text(reply.thought).slice(0, 600),
        intents,
        remember: list(reply.remember).slice(0, TURN.notes).flatMap((r) => (isRecord(r) && text(r.text).trim() ? [{ text: text(r.text), ties: list(r.ties).flatMap((t) => (isRecord(t) && text(t.to) ? [{ to: text(t.to), why: text(t.why) }] : [])) }] : [])),
        revise: list(reply.revise).slice(0, TURN.changes).flatMap((r) => (isRecord(r) && text(r.id) ? [{ id: text(r.id), text: text(r.text) }] : [])),
        following: list(reply.following).map(text).filter((id) => /^w\d+$/.test(id)).slice(0, WAYS.most),
        way: list(reply.way).slice(0, 2).flatMap((w) => (isRecord(w) && text(w.text).trim() ? [text(w.text)] : typeof w === 'string' && w.trim() ? [w] : [])),
        reviseWay: list(reply.reviseWay).slice(0, TURN.changes).flatMap((w) => (isRecord(w) && /^w\d+$/.test(text(w.id)) ? [{ id: text(w.id), text: text(w.text) }] : [])),
        know: list(reply.know).slice(0, 4).flatMap((k) => (isRecord(k) && text(k.text).trim() ? [{ text: text(k.text), under: text(k.under) }] : typeof k === 'string' && k.trim() ? [{ text: k, under: '' }] : [])),
        // (text left out moves a thing known without rewording it; text given empty drops it)
        reviseKnow: list(reply.reviseKnow).slice(0, 8).flatMap((k) => (isRecord(k) && /^k\d+$/.test(text(k.id)) ? [{ id: text(k.id), ...(typeof k.text === 'string' ? { text: k.text } : {}), ...(text(k.under).trim() ? { under: text(k.under) } : {}) }] : [])),
        open: list(reply.open).map(text).filter((b) => b.trim() !== '').slice(0, 3),
        link: list(reply.link).slice(0, TURN.changes).flatMap((l) => (isRecord(l) && text(l.from) && text(l.to) ? [{ from: text(l.from), to: text(l.to), why: text(l.why) }] : [])),
    };
}

/** a being's memory after it has written what its reply asked, and used what it recalled */
export function written(memory: Memory, reply: Reply, recalledIds: readonly string[], turn: number): Memory {
    // (what had just worked has now been shown it, once)
    let after: Memory = { ...touch(memory, recalledIds, turn), justWorked: undefined };
    for (const change of reply.reviseWay) after = rework(after, change.id, change.text);
    for (const said of reply.way) after = learn(after, said, turn);
    for (const change of reply.reviseKnow) after = reknow(after, change.id, change.text, change.under);
    for (const said of reply.know) after = know(after, said.text, turn, said.under);
    after = asksToOpen(after, reply.open);
    for (const change of reply.revise) after = revise(after, change.id, change.text, turn);
    for (const note of reply.remember) {
        const made = remember(after, note.text, turn);
        after = made.memory;
        for (const tie of note.ties) after = link(after, made.id, tie.to, tie.why);
    }
    for (const tie of reply.link) after = link(after, tie.from, tie.to, tie.why);
    return after;
}

/** what a being recalls for this turn */
export const recalledFor = (memory: Memory, sight: Sight): Recalled[] => recall(memory, cuesOf(sight), sight.turn);

/**
 * about how many tokens a turn cost a mind: what it was sent (the brief and the asking) and what it sent back, at four
 * characters to a token. It is an estimate: Phil's inference tool gives back only the answer, not the model's own
 * count, and a model may think before it answers (Phil, 6 December 2026: "an indicator of token usage out of 1m tokens"; later that day, "expand the tokens allowed to 2m")
 */
export function tokensAbout(brief: string, asked: string, answer: unknown): { in: number; out: number } {
    return { in: Math.round((brief.length + asked.length) / 4), out: Math.round(JSON.stringify(answer ?? '').length / 4) };
}
/** the tokens a run is given to spend, for the meter in the viewer's menu */
export const TOKEN_BUDGET = 2_000_000;

//==== minds

/** a mind: given what a being is and what is before it, what it answers (anything; readReply makes sense of it) */
/**
 * with real sight on (Phil, 11 December 2026), a mind may also be handed one picture: what its being's eyes saw. It
 * can look at that one picture and at nothing else on this machine: Phil's inference tool copies it alone into an
 * empty folder and runs the mind there with no leave to read elsewhere (proved by a hostile test before it was allowed)
 */
export type Mind = (brief: string, asked: string, picture?: string) => Promise<unknown>;

/**
 * a plain mind with no model in it, for trying the garden's own workings: it goes to the thing nearest it that is not
 * yet solid, and coos. It states nothing and learns nothing
 */
export const plain: Mind = async (_brief, asked) => {
    const parsed: unknown = JSON.parse(asked);
    const now = isRecord(parsed) && isRecord(parsed.now) ? parsed.now : {};
    const nearest = list(now.things).filter(isRecord).filter((t) => t.solid !== true).sort((p, q) => (typeof p.steps === 'number' ? p.steps : 99) - (typeof q.steps === 'number' ? q.steps : 99))[0];
    const coo = { do: 'sing', notes: [{ voice: 'dove', pitch: 0.4, length: 0.6, slide: 0.5 }] };
    return nearest ? { thought: 'I go to the nearest unformed thing and coo.', do: [{ do: 'move', x: nearest.x, z: nearest.z }, coo] } : { thought: 'Everything is solid. I coo.', do: [coo] };
};

export const SIBLINGS = ['fast', 'standard', 'smart', 'local'] as const;
export type Sibling = (typeof SIBLINGS)[number];

/**
 * a Claude sibling (fast the youngest, smart the eldest) or a local model, through Phil's own inference tool, which
 * runs the model with no tools at all on his plan (PAI/TOOLS/Inference.ts: "--tools ''"). It is sent the brief and the
 * asking, and sends back its answer as JSON
 */
/**
 * the words sent to a mind, made safe to send. The program that runs the mind attaches any file that is named in what
 * it is sent with an at-sign straight before its path, whatever tools the mind has or has not (found by test on 11
 * December 2026: with no tools at all, a line saying "see @/tmp/some-file" brought that file's contents with it). What a
 * mind is sent includes its own notes, so a mind could have written such a line and been handed any file on this
 * machine at a later turn. An unseen break after every at-sign stops it (tested), and nothing a being needs is changed
 */
export const safeToSend = (words: string): string => words.replaceAll('@', '@\u200b');

export function sibling(level: Sibling): Mind {
    return async (brief, asked, picture) => {
        // (INFERENCE_TOOL names another program that takes the same arguments and answers the same way, where there is one)
        const tool = process.env.INFERENCE_TOOL ?? (process.env.PAI_DIR ? `${process.env.PAI_DIR}/TOOLS/Inference.ts` : '');
        if (!tool) throw new Error(`the ${level} mind has no inference tool to run it: set PAI_DIR, or INFERENCE_TOOL to a program that takes the same arguments`);
        // (made safe here, and the tool is told to do the same: either alone would do)
        const run = Bun.spawn(['bun', tool, '--json', '--no-file-mentions', ...(picture ? ['--confined-image', picture] : []), '--level', level, '--timeout', '180000', brief, safeToSend(asked)], { stdout: 'pipe', stderr: 'pipe' });
        const [out, code] = [await new Response(run.stdout).text(), await run.exited];
        if (code !== 0) throw new Error(`the ${level} mind did not answer (exit ${code})`);
        const answer: unknown = JSON.parse(out);
        return answer;
    };
}
