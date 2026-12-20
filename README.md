# Antiphon

Two minds, three voices each, no words.

Two beings of light share a walled garden. They cannot speak: each can only sing, on three voices (a dove and two songbirds), and each hears the other blurred, more so the further apart they are. The garden is full of things with names neither of them knows, and it sets them a game that neither can win alone. The question Antiphon asks is whether two Claude minds, put in that place, find a way to understand each other, and what it sounds like when they do.

This repository holds the garden, the beings' world and the way it is told, and one run of it from beginning to end: the run called `leviticus`, with every event and every thought the two minds wrote down as it happened.

**Watch the story:** https://shadowrustruby.github.io/antiphon/

## Watching the story on your own machine

You need [Bun](https://bun.sh).

```
bun install
bun src/serve.ts
```

Then open `http://127.0.0.1:4780/story` (set `PORT` to use another port). The story page plays the run back in the garden with its songs made audible, each being's thought and song in bubbles over it. It is read-only: it shows what happened, and asks nothing of anyone.

The same server also serves the working viewer at `/`, which plays any run in `runs/` turn by turn with the controls used while the run was being made.

## Rebuilding the published page

The page in `docs/` is what GitHub Pages serves. It is built from the source and the run, and can be built again at any time:

```
bun tools/build-story.ts docs --pages
```

The build bundles and minifies the page's script, gathers its stylesheet, sound and credits, and trims the run to what the page reads. It refuses to finish if the page would carry a script or style written into it, or anything that looks private, local or from another site. With `--pages` it leaves out the Apache header file and puts the security policy in the page itself. Without `--pages` (and with no folder named) it builds for an ordinary Apache host into `dist/story`.

## Running the tests

```
bun test
bunx tsc --noEmit
```

## About the minds

How the garden reaches a mind, how that is signed in and what it costs, with pictures, is in [ARCHITECTURE.md](ARCHITECTURE.md). In one line: the minds run through the ordinary `claude` program on its owner's Claude subscription; the Anthropic API, MCP and anything billed by use are outside the scope of this experiment.

Anyone can replay a run, watch the story and rebuild the page: none of that needs a model.

Running new turns is another matter. Each being's mind is a Claude model, and `src/mind.ts` runs it through an inference tool that is not part of this repository: a small program, kept with its author's own tooling, that runs the model with no tools at all and hands back its answer as JSON. Without it, the minds `fast`, `standard` and `smart` (Claude models, youngest to eldest) and `local` (a model run on the same machine, through the same tool) cannot be used. If you have a program of your own that takes the same arguments and answers the same way, point `INFERENCE_TOOL` at it; `src/mind.ts` shows exactly what it is sent and what it must send back.

What works without any model is the `plain` mind. It is not clever: it goes to the nearest thing that has not yet taken shape and coos. It is there for trying the garden's own workings, and it learns nothing.

```
bun src/run.ts --run trying --turns 20 --a plain --b plain
```

The optional "real sight" (`bun src/eye.ts`) takes a picture of what a being sees with a headless Chrome, found at `/usr/bin/google-chrome` unless `CHROME` names another.

## How the source is laid out

- `src/world.ts`: the garden, the game, every happening as an event, and what each being is shown.
- `src/voice.ts`, `src/hearing.ts`: the three voices, and what the other being hears of them.
- `src/memory.ts`, `src/tree.ts`: a being's notes, knowledge and ways, and that knowledge written out as a tree of files.
- `src/mind.ts`: the brief each being is given, how its answer is read, and the minds.
- `src/run.ts`, `src/live.ts`: a run lived turn by turn, or without turns (each being a listening half and a forebrain).
- `src/nature.ts`, `src/frequencies.ts`, `src/hint.ts`, `src/carry.ts`, `src/eye.ts`: what things are in themselves, a record of every note sung, words and help from above, and sight.
- `src/serve.ts`, `src/guard.ts`: the local server, which listens on this machine only and answers only to its own name.
- `src/story-run.ts`: a run trimmed to what the story reads.
- `src/viewer/`: the working viewer (`main.ts`), the story (`story.ts`), and what they share: the garden and the music room, the sound, the bubbles and the plain words.
- `src/piano/`: the garden's piano, worked out from its strings and soundboard: what the beings feel of it (`felt.ts`) and what the watcher hears (`engine.ts`, `bank.ts`). It is drawn from a fuller piano model kept elsewhere.
- `src/scenery/`: the walled garden's model and its sounds.
- `public/`: the pages, their stylesheets and the garden's recordings.
- `runs/leviticus/`: the run the story tells (`events.jsonl`, every happening; `thoughts.jsonl`, what each mind said it made of each turn).
- `tools/build-story.ts`: builds the published page.
- `tests/`: the tests.

## Credits

Made by Phil Rust with Claude (Anthropic), December 2026. The two beings' minds are Claude models: what they think, sing and do is theirs, recorded as it happened.

- The garden is drawn with [three.js](https://threejs.org) (MIT licence).
- The piano's tone is shaped by measurements of the Salamander Grand Piano V3 (a Yamaha C5), recorded by Alexander Holm, [CC-BY 3.0](https://creativecommons.org/licenses/by/3.0/): only the strengths of each note's overtones were measured; no recording of the piano is here.
- The tunes on the turntable are the openings of Beethoven's Ode to Joy and Für Elise, long out of copyright, written out note by note.
- The garden's sounds (the garden, the fountain, the hive) are Phil Rust's own, made with ElevenLabs under his Pro plan.

The full credits go out with the page, in `docs/credits.txt`.

## Licence

Copyright Phil Rust, 2026. All rights reserved. You are welcome to read the code and watch the story; please ask before reusing either. The credits above keep their own licences.
