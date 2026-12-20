// The Workplace's plain logic (T-028), kept apart from its drawing so it can be tested without WebGL: where each room
// and thing sits, how the building parts round a room, the camera's moves to a room and to the big screen, when the
// screen comes alive, and where its corners fall on the page. Plain numbers in, plain numbers out: no three.js here.
// The drawing files (workplace.js, workplace-model.js) only call it. Tested by tests/workplace-logic.test.ts.

//==== Where each room and thing sits

// a bay's width, a room's height, the tray under it and the gap between storeys, in metres
export const BAY = 8.25, ROOM_H = 3.4, TRAY = 0.55, GAP = 2.0;
// a room's inside, in its own space: from the left wall at X0, between the back wall at Z0 and the open front at Z1
export const X0 = -4, Z0 = -3, Z1 = 3;
// the garden's height for pointing at: its wall's
export const GARDEN_H = 1.7;

export const storeyY = s => s * (ROOM_H + TRAY + GAP);
// how far a room runs: 8 m inside, and a full bay more for each extra bay it is wide
export const roomX1 = (wide = 1) => X0 + 8 + BAY * (wide - 1);
// where a room stands: in its bay on its storey, or anywhere on its storey with rooms.json "at": [x, z] (the garden)
export const roomHome = (def, storey) => [def.at?.[0] ?? (def.bay - 0.5) * BAY, storeyY(storey), def.at?.[1] ?? 0];
// a room's inside, in its own space: an indoor room is its bays deep and a storey high; the garden is its "size" and as
// high as its wall
export function roomBounds(def) {
    if (def.outdoor) { const [W, D] = def.size ?? [6, 8]; return { x0: X0, x1: X0 + W, z0: Z0, z1: Z0 + D, h: GARDEN_H }; }
    return { x0: X0, x1: roomX1(def.wide ?? 1), z0: Z0, z1: Z1, h: ROOM_H };
}
// the middle of a room, in the building's own space: half way up the room, or two metres for anything lower
export const roomCentre = (home, b) => [home.x + (b.x0 + b.x1) / 2, home.y + Math.max(b.h, 2) / 2, home.z + (b.z0 + b.z1) / 2];
// the box to point at round a room, in its own space: the room's own size, the garden as high as two metres; and its
// name label, just above the box's front edge
export function roomBox(b) {
    const w = b.x1 - b.x0, d = b.z1 - b.z0, h = Math.max(b.h, 2);
    return { size: [w, h, d], centre: [b.x0 + w / 2, h / 2, b.z0 + d / 2], label: [b.x0 + w / 2, h + 0.35, b.z1] };
}
// where a thing stands in its room, and which way it faces (rooms.json "x", "z", "ry")
export const thingPlace = t => ({ x: t.x ?? 0, z: t.z ?? 0, ry: t.ry ?? 0 });

//==== Parting round a room: the storeys above lift away, those below sink, the bays either side slide off

export const PART = 40, CHIMNEY_LIFT = 60;
// how far room r moves from its home when the building is parted round room `at` by k (0 together, 1 fully parted)
export function partOffset(r, at, k) {
    if (!at || k <= 0) return [0, 0, 0];   // the room itself shares its own storey and bay, so it stays put
    const e = PART * k * k;
    if (r.storey > at.storey) return [0, e, 0];
    if (r.storey < at.storey) return [0, -e, 0];
    return [Math.sign(r.bay - at.bay) * e, 0, 0];
}
// the chimney rises out of the way whenever the building is parted round a room
export const chimneyLift = (at, k) => at && k > 0 ? CHIMNEY_LIFT * k * k : 0;

//==== The camera's moves

export const VIEW = 27;     // metres of building visible top to bottom at zoom 1
export const RADIUS = 60;   // how far the camera stands from what it looks at
// the whole building, as it opens: where the camera looks, how close, and from which way round
export const HOME = { target: [0, 2.4, 0], zoom: 0.92, turn: { radius: RADIUS, phi: 1.06, theta: 0.42 } };
// up to a room: from a little above and to the right, close enough for the room to fill the view
export const ROOM_TURN = { radius: RADIUS, phi: 1.0, theta: 0.5 };
export const roomZoom = (wide, b) => VIEW / (wide > 1 ? 13 : Math.max(9.5, (b.z1 - b.z0) * 0.85));
// onto the big screen: square on to it (n is the way its face points), framed as the whole television with a little
// wall round it (T-014); the view's size is the camera's left, right, top and bottom at zoom 1
export const SCREEN_MARGIN = 0.94;
export const screenTurn = n => ({ radius: RADIUS, phi: Math.PI / 2 - 0.02, theta: Math.atan2(n.x, n.z) });
export const screenZoom = (view, w, h) => Math.min((view.right - view.left) * SCREEN_MARGIN / w, (view.top - view.bottom) * SCREEN_MARGIN / h);
// back from the screen with no pose kept from the way in: the room, from its usual angle, two and a half times further out
export const screenBackZoom = zoom => zoom / 2.5;

// a glide's easing: slow away, quick in the middle, slow to rest
export const ease = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
export const mix = (a, b, k) => a + (b - a) * k;
// how far through its glide the camera is at `now`: t in time, k eased, and whether it has arrived
export function glideAt(t0, secs, now) {
    const t = Math.min(1, (now - t0) / (secs * 1000));
    return { t, k: ease(t), done: t >= 1 };
}
// the way round the camera stands, part way from one pose's to another's
export const turnBetween = (a, b, k) => ({ radius: mix(a.radius, b.radius, k), phi: mix(a.phi, b.phi, k), theta: mix(a.theta, b.theta, k) });

//==== The big screen: its corners, on the wall and on the page, and when Plumbline comes alive over it

// its size and height on the wall (rooms.json "w", "h", "y"): 6.4 m by 2.4 m, its foot 0.75 m up
export const screenSize = t => ({ w: t.w ?? 6.4, h: t.h ?? 2.4, y0: t.y ?? 0.75 });
// the corners in the screen's own space (top left, top right, bottom left): the picture, and the whole television with
// its bezel and name plaque (T-014); both just proud of the wall
export const SCREEN_FACE = 0.09;
export function screenCorners({ w, h, y0 }) {
    return {
        picture: [[-w / 2, y0 + h], [w / 2, y0 + h], [-w / 2, y0]],
        whole: [[-w / 2 - 0.08, y0 + h + 0.08], [w / 2 + 0.08, y0 + h + 0.08], [-w / 2 - 0.08, y0 - 0.36]],
    };
}
// a projected point (-1 to 1 across and up) on the page, in CSS pixels from the top left
export const toPage = (p, width, height) => ({ x: (p.x + 1) / 2 * width, y: (1 - p.y) / 2 * height });

export const smooth01 = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// how much of the view the screen fills: the more of its width or its height, from its corners on the page
export const screenFill = (tl, tr, bl, width, height) => Math.max(Math.hypot(tr.x - tl.x, tr.y - tl.y) / width, Math.hypot(bl.x - tl.x, bl.y - tl.y) / height);
// how clear Plumbline is over it: not at all below 42% of the view, fully by three quarters, so a screen framed with its
// bezel and plaque round it is still live (T-014)
export const FADE_FROM = 0.42, FADE_TO = 0.75;
export const screenOpacity = fill => smooth01(FADE_FROM, FADE_TO, fill);
// the steps along the way: UP, the room steps aside and the way back shows; LIVE, Plumbline is there to use
// (and OPEN, far enough in that Esc, or putting the place down in the tray, leaves the screen rather than the room)
export const UP = 0.6, LIVE = 0.97, SNAP_AGAIN = 0.3, CLICK_ON = 0.3, OPEN = 0.5;
export const screenUp = o => o > UP;
export const screenOpen = o => o > OPEN;
export const screenLive = o => o > LIVE;
// square on: its top edge level and its left edge upright on the page, to within a pixel and a half
export const screenSquare = (tl, tr, bl) => Math.abs(tr.y - tl.y) < 1.5 && Math.abs(bl.x - tl.x) < 1.5;
// coming in by the wheel, once Plumbline is well up the view glides onto the screen once (go), unless it is already
// moving (busy); zooming back out below SNAP_AGAIN lets it happen again
export function screenSnap(o, snapped, busy) {
    const go = o > UP && !snapped && !busy;
    return { go, snapped: go || (o < SNAP_AGAIN ? false : snapped) };
}
// a click on the building while the screen is up: on the screen, still coming in, it zooms in; anywhere else, or once
// Plumbline is live and covering it, it goes back out to the room; with the screen not up, the click is the room's
export function screenClick(o, onScreen) {
    if (o <= CLICK_ON) return null;
    return o < LIVE && onScreen ? 'zoom' : 'leave';
}
// where Plumbline's page goes over the screen: up and square on, laid out at the screen's own size in pixels, so its
// text is drawn sharp (T-003); otherwise its own page (page.w by page.h) carried onto the screen by one CSS matrix,
// since under this camera a rectangle on the wall is a parallelogram on the page
export function screenCss(tl, tr, bl, page, sharp) {
    if (sharp) return { width: `${Math.round(tr.x - tl.x)}px`, height: `${Math.round(bl.y - tl.y)}px`, transform: `translate(${Math.round(tl.x)}px, ${Math.round(tl.y)}px)` };
    return { width: '', height: '', transform: `matrix(${(tr.x - tl.x) / page.w}, ${(tr.y - tl.y) / page.w}, ${(bl.x - tl.x) / page.h}, ${(bl.y - tl.y) / page.h}, ${tl.x}, ${tl.y})` };
}
// the second line of a room's tag, under its name: its status when it has one worth saying (the garden's open air), and
// none at all otherwise, so a room with nothing to say shows its name alone (T-057)
export function roomTag(room) {
    const s = (room.status ?? '').trim();
    return s ? s : null;
}
