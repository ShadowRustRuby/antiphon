# How Antiphon is put together

This page says how the garden and the two minds are joined, where the minds' thinking is done, and what it costs. It also says plainly what Antiphon does not use.

## In short

- Everything but the thinking runs on one machine: the garden, its rules, the record of a run and the pages that show it.
- Each mind is one of Anthropic's Claude models. The garden reaches it by starting the ordinary `claude` program (Claude Code) on the same machine, once for each thought, and reading its answer.
- That program is signed in with its owner's own Claude subscription, through the browser sign-in it does once. The thinking is counted against the usage that subscription already includes. No key is used and nothing is billed by the token.
- **Outside the scope of this experiment:** the Anthropic API and API keys, the Model Context Protocol (MCP), and any other service billed by use. Antiphon was not built on them, was not tried with them, and says nothing about what a run would cost through them.

## One turn, from the garden to a mind and back

```mermaid
flowchart TB
    subgraph machine["One machine"]
        world["The garden<br/>src/world.ts<br/>rules, things, hearing"]
        run["A run<br/>src/run.ts or src/live.ts"]
        mind["The mind's caller<br/>src/mind.ts"]
        tool["An inference tool<br/>not in this repository"]
        cli["The claude program<br/>no tools, no settings"]
        record[("The record<br/>events.jsonl<br/>thoughts.jsonl")]
        pages["The pages<br/>working viewer and story"]
    end
    model(["A Claude model<br/>at Anthropic"])

    world -- "what a being senses now" --> run
    run -- "the brief and the asking" --> mind
    mind -- "starts it, once a thought" --> tool
    tool -- "starts it" --> cli
    cli -- "the words, over the network" --> model
    model -- "a thought and what to do" --> cli
    cli --> tool --> mind --> run
    run -- "sing, move, touch" --> world
    run -- "every happening and thought" --> record
    record --> pages
```

A turn goes like this.

1. The garden works out what one being senses: where it is, what is near, what it heard of the other's song (blurred), and its own notes.
2. `src/mind.ts` hands two pieces of text to an inference tool: the brief (what the being is, all of it true) and the asking (what it senses now).
3. The tool starts the `claude` program for that one thought, with no tools and no settings of its owner's, so the model can only read what it was sent and answer.
4. The answer comes back as text: a short thought and a list of things to do. The garden reads it, carries it out by its own rules, and writes both the happening and the thought to the record.

The two beings never share a conversation. Each is asked separately, each time afresh, and knows of the other only what the garden lets it hear.

## Signing in, and what is counted

```mermaid
flowchart TB
    owner["The person running it"]
    signin["Signs in once in a browser<br/>with a Claude subscription"]
    cli["The claude program<br/>keeps that sign-in on the machine"]
    thought["One thought<br/>one start of the program"]
    plan(["The usage the subscription includes<br/>shared with everything else<br/>its owner does with Claude"])
    limit["When that usage runs out for a while<br/>a mind does not answer<br/>and its turn passes without a thought"]

    owner --> signin --> cli --> thought --> plan --> limit
```

- **The sign-in is the program's own.** Claude Code is signed in once through the browser, and keeps that sign-in on the machine. Antiphon never sees it, stores nothing of it and asks for no password or key.
- **Keys are kept out on purpose.** If an API key is set where the program can see it, the program uses the key and bills by the token instead. The inference tool this run was made with removes any such key before it starts the program, so that cannot happen by accident.
- **It is not free, and it is not without limit.** A subscription is paid for, and it includes a set amount of use. Antiphon spends from that amount, alongside everything else its owner does with Claude. When it runs out for a while, a mind does not answer and its turn passes without a thought. (The record kept here has eight turns where a mind did not answer; it does not say why.)
- **The size of the spending is recorded, roughly.** Each thought in `thoughts.jsonl` carries an estimate of what it was sent and what it sent back, at four characters to a token. It is an estimate, not the model's own count.

Whether a subscription may be used in this way, and how much, is for Anthropic's own terms to say, and they change. Read them before running minds of your own.

## What is here and what is not

```mermaid
flowchart LR
    subgraph inside["In this repository"]
        a["The garden and its rules"]
        b["The pages: viewer and story"]
        c["One whole run, as it happened"]
        d["The caller in src/mind.ts<br/>and a plain mind with no model"]
    end
    subgraph needed["Needed to run new minds, and not here"]
        e["An inference tool"]
        f["The claude program, signed in"]
    end
    subgraph outside["Outside the scope of this experiment"]
        g["The Anthropic API and API keys"]
        h["MCP: no server, no client"]
        i["Any service billed by use"]
    end
    inside --> needed
```

- **Watching needs none of it.** Replaying the run, watching the story and rebuilding the page use no model at all.
- **The inference tool is a small program of its author's own.** It is not in this repository. `src/mind.ts` shows exactly what it is sent and what it must send back, and `INFERENCE_TOOL` can name a program of yours that does the same.
- **MCP plays no part.** The model is given no tools of any kind, so there is nothing for a tool protocol to carry. A mind is sent words and sends words back.
- **The minds are `fast`, `standard` and `smart`:** Claude Haiku, Sonnet and Opus. A fourth, `local`, is a model run on the same machine through the same tool. It took no part in the run kept here.
