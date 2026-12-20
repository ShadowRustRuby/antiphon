// Copied from the Resin Map project's tools/guard.ts (28 November 2026), the guard all the dioramas use.
// The local server's door (serve.ts): it listens only on 127.0.0.1, but a page on any website the browser has
// open can still send requests there. So:
//   - the Host must be this server by one of its two names, or the request is refused: a website that points
//     its own name at 127.0.0.1 (DNS rebinding) then reads nothing
//   - anything that changes something (any method but GET and HEAD) must come from this server's own pages:
//     the browser sends the Origin on those, and another site cannot forge it. A request with no Origin is
//     refused too, since the pages here always send one
// A refusal is a plain 403; null means carry on.
export function guard(req: Request, port: number): Response | null {
    const hosts = [`127.0.0.1:${port}`, `localhost:${port}`];
    if (!hosts.includes(req.headers.get("host") ?? "")) return new Response("Forbidden", { status: 403 });
    if (req.method !== "GET" && req.method !== "HEAD") {
        const origin = req.headers.get("origin") ?? "";
        if (!hosts.some(h => origin === `http://${h}`)) return new Response("Forbidden", { status: 403 });
    }
    return null;
}

// A body that will be read as JSON must say so: a form or text/plain post (the kinds another site can send
// without asking first) is refused before it is read
export function needsJson(req: Request): Response | null {
    const type = (req.headers.get("content-type") ?? "").split(";")[0]?.trim().toLowerCase();
    return type === "application/json" ? null : Response.json({ error: "send JSON (Content-Type: application/json)" }, { status: 415 });
}
