// The Workplace as a model: a converted cotton mill, cut away. Red brick with tall arched windows and sandstone
// sills, cast-iron columns carrying timber beams, floorboards, and a brick-vaulted basement. Every room is at its
// true size (8 m by 6 m inside, the basement two bays wide), with its back and left walls standing and the front
// and right cut away; the storeys float a little apart, an exploded drawing, so every room can be seen into.
//
// The rooms and the things in them come from rooms.json: a thing's `kind` says how to draw it, so a new thing is
// an edit there, not new code. Each thing gets a box to point at; part(id, k) moves the rest of the building away
// from one room so it stands alone.
//
// The way of building (box helpers, trays, part, mergeStill, keepLights) is adapted from
// the House project's public/js/house-model.js, copied 28 October 2026.
import * as THREE from 'three';
// where the rooms and things sit, the parting, and the big screen's corners are plain logic, in workplace-logic.js (T-028)
import { BAY, ROOM_H, X0, Z0, Z1, storeyY, roomX1, roomHome, roomBounds, roomCentre, thingPlace, partOffset, chimneyLift, screenSize, screenCorners, SCREEN_FACE } from './workplace-logic.js';

export { BAY, ROOM_H, storeyY };
const T = 0.3;                                       // the walls' thickness (a room's inside is X0, Z0, Z1, in workplace-logic.js)
const WIN_W = 1.3, SILL = 0.85, SPRING = 2.45;      // the arched windows: width, sill, where the arch starts
const BEAM_Z = 0.3;                                  // the line of columns and the beam they carry
const ARCH_BLUE = 0x6b9fc7, ARCH_GLOW = 0x39ff14;   // the basement vaults: a pale ocean blue (T-058, was 0x13507f), outlined in electric green (T-019)

// `live` carries what the screens show and may change while the page is open: live.top is the job board's top three.
export function buildMill(parent, { floors, rooms: list }, live = { top: [] }) {
    // ---- materials and shapes ----
    const mats = new Map();
    const mat = (hex, o = {}) => {
        const k = hex + JSON.stringify(o);
        if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: hex, roughness: 0.8, ...o }));
        return mats.get(k);
    };
    const M = m => typeof m === 'number' || typeof m === 'string' ? mat(m) : m;
    const box = (g, w, h, d, m, x, y, z) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(m));
        b.position.set(x, y + h / 2, z); b.castShadow = b.receiveShadow = true; g.add(b); return b;
    };
    const cyl = (g, rt, rb, h, m, x, y, z, seg = 16) => {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), M(m));
        c.position.set(x, y + h / 2, z); c.castShadow = c.receiveShadow = true; g.add(c); return c;
    };
    let seedN = 11;
    const rnd = () => (seedN = seedN * 16807 % 2147483647) / 2147483647;
    const canvasTex = (w, h, draw) => {
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        draw(c.getContext('2d'), w, h);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
        t.userData.canvas = c;
        return t;
    };
    // brick, one metre to a tile: bricks a quarter of a metre long in stretcher bond
    const brickTex = (tones, mortar) => canvasTex(256, 256, (c, w, h) => {
        c.fillStyle = mortar; c.fillRect(0, 0, w, h);
        for (let row = 0; row < 16; row++) for (let k = -1; k < 4; k++) {
            c.fillStyle = tones[Math.floor(rnd() * tones.length)];
            c.fillRect(k * 64 + (row % 2) * 32 + 1.5, row * 16 + 1.5, 61, 13);
        }
    });
    const redBrick = new THREE.MeshStandardMaterial({ map: brickTex(['#8c3b2a', '#7d3425', '#9a4530', '#86402c', '#a14b33', '#73301f'], '#b9a58e'), roughness: 0.92 });
    // the basement's brick, painted a matt military grey (T-019)
    const greyBrick = new THREE.MeshStandardMaterial({ map: brickTex(['#5d6358', '#585e53', '#61675c', '#5a6056'], '#4d5249'), roughness: 1 });
    const sandstone = mat(0xc9b48a, { roughness: 0.9 });
    const iron = mat(0x2b2e31, { roughness: 0.55, metalness: 0.4 });
    const timber = mat(0x6b4a2f, { roughness: 0.7 });
    const darkTimber = mat(0x3e2a1b, { roughness: 0.7 });
    // floorboards, two metres to a tile, running along the room; and the basement's flagstones
    const boards = canvasTex(256, 256, (c, w, h) => {
        for (let p = 0; p < 10; p++) {
            const y = p * 25.6, tone = 60 + rnd() * 30;
            c.fillStyle = `hsl(28, 38%, ${tone / 2.2}%)`; c.fillRect(0, y, w, 25.6);
            c.fillStyle = 'rgba(30, 18, 10, .55)'; c.fillRect(0, y, w, 1.5);
            const joint = rnd() * w; c.fillRect(joint, y, 1.5, 25.6);
            c.fillStyle = 'rgba(255, 230, 200, .05)'; for (let k = 0; k < 6; k++) c.fillRect(rnd() * w, y + 4 + rnd() * 18, 30 + rnd() * 60, 1);
        }
    });
    const flags = canvasTex(256, 256, (c, w, h) => {
        c.fillStyle = '#6f675c'; c.fillRect(0, 0, w, h);
        for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { c.fillStyle = `hsl(35, 8%, ${36 + rnd() * 10}%)`; c.fillRect(k * 64 + 2, r * 64 + 2, 60, 60); }
    });
    const floorMat = (tex, w, d, size) => { const t = tex.clone(); t.repeat.set(w / size, d / size); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }); };
    // writing on a canvas: a title and some lines, for screens, boards, plaques and the arcade
    const FONT = '"IBM Plex Mono", ui-monospace, monospace', SERIF = '"Young Serif", Georgia, serif';
    const panel = (w, h, draw) => canvasTex(w, h, draw);
    const glowing = t => new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.75, roughness: 0.5 });
    // words wrapped to a width, at most `max` lines, the last cut with an ellipsis if it runs over
    const wrap = (c, text, x, y, width, lineH, max) => {
        const lines = [];
        let line = '';
        for (const word of String(text).split(/\s+/)) {
            const tryLine = line ? `${line} ${word}` : word;
            if (c.measureText(tryLine).width <= width || !line) line = tryLine; else { lines.push(line); line = word; }
        }
        if (line) lines.push(line);
        if (lines.length > max) { lines.length = max; lines[max - 1] = lines[max - 1].replace(/\s*\S*$/, '…'); }
        lines.forEach((l, k) => c.fillText(l, x, y + k * lineH));
    };

    // ---- a wall with arched windows, built as a flat shape with holes and given depth: the inside face is at
    // local z = T, so a wall placed with its back against the outside reads correctly from inside the room ----
    // doors are arched openings down to a threshold just above the floor: { at, w, spring } along the wall
    function wall(g, len, h, windows, wallMat, doors = []) {
        const s = new THREE.Shape();
        s.moveTo(0, 0); s.lineTo(len, 0); s.lineTo(len, h); s.lineTo(0, h); s.lineTo(0, 0);
        const arch = (cx, p, hw = WIN_W / 2, sill = SILL, spring = SPRING) => {
            p.moveTo(cx - hw, sill); p.lineTo(cx + hw, sill); p.lineTo(cx + hw, spring);
            p.absarc(cx, spring, hw, 0, Math.PI, false); p.lineTo(cx - hw, sill);
            return p;
        };
        for (const cx of windows) s.holes.push(arch(cx, new THREE.Path()));
        for (const d of doors) s.holes.push(arch(d.at, new THREE.Path(), d.w / 2, 0.05, d.spring));
        const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: T, bevelEnabled: false, curveSegments: 14 }), wallMat);
        mesh.castShadow = mesh.receiveShadow = true;
        g.add(mesh);
        const glass = mat(0xb9cfda, { roughness: 0.15, metalness: 0.1, emissive: 0x5f7684, emissiveIntensity: 0.55 });
        for (const cx of windows) {
            const pane = new THREE.Mesh(new THREE.ShapeGeometry(arch(cx, new THREE.Shape()), 14), glass);
            pane.position.z = T * 0.4; g.add(pane);
            // glazing bars: one upright, four across, in iron
            box(g, 0.04, SPRING + WIN_W / 2 - SILL, 0.04, iron, cx, SILL, T * 0.45);
            for (let k = 1; k <= 4; k++) box(g, WIN_W, 0.035, 0.04, iron, cx, SILL + k * (SPRING - SILL) / 4.5, T * 0.45);
            box(g, WIN_W + 0.3, 0.1, T + 0.18, sandstone, cx, SILL - 0.1, T / 2 + 0.04);   // the sill
            // a sandstone keystone at the top of the arch
            box(g, 0.22, 0.26, 0.06, sandstone, cx, SPRING + WIN_W / 2 - 0.08, T + 0.01);
        }
        return mesh;
    }

    // ---- the things in a room, by kind. Each is drawn round its own origin, standing on the floor, its back to
    // -z and its front to +z (towards the room). ----
    const bookTones = [0x6b2b25, 0x2f4a6b, 0x3f5b3a, 0x8a6a2f, 0x5a3a5e, 0x24423f, 0x9a8a6a, 0x3a3a3a].map(c => mat(c, { roughness: 0.75 }));
    const clocks = [], liveScreens = [];
    const kinds = {
        shelves(g, t) {
            const w = t.w ?? 2.4, h = 2.5, d = 0.36;
            box(g, w, h, 0.03, darkTimber, 0, 0, -d / 2 + 0.015);
            for (const s of [-1, 1]) box(g, 0.05, h, d, timber, s * (w / 2 - 0.025), 0, 0);
            for (let k = 0; k < 6; k++) {
                const y = 0.08 + k * 0.47;
                box(g, w - 0.1, 0.03, d, timber, 0, y, 0);
                if (k === 5) break;
                for (let x = -w / 2 + 0.08; x < w / 2 - 0.12;) {
                    const bw = 0.03 + rnd() * 0.04, bh = 0.24 + rnd() * 0.14;
                    if (rnd() > 0.06) box(g, bw, bh, d * 0.75, bookTones[Math.floor(rnd() * bookTones.length)], x + bw / 2, y + 0.03, 0.02);
                    x += bw + 0.004;
                }
            }
        },
        cabinet(g, t) {
            const w = t.w ?? 1.2, h = t.h ?? 1.4, d = 0.55, rows = t.rows ?? 4, cols = t.cols ?? 2;
            const body = t.colour ? mat(t.colour, { roughness: 0.55, metalness: 0.25 }) : timber;
            box(g, w, h, d, body, 0, 0, 0);
            const front = t.colour ? mat(new THREE.Color(t.colour).offsetHSL(0, 0, 0.06).getHex(), { roughness: 0.5, metalness: 0.25 }) : mat(0x7d5838);
            const brass = mat(0xc9a24a, { roughness: 0.35, metalness: 0.8 });
            const dw = (w - 0.08) / cols, dh = (h - 0.12) / rows;
            for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
                const x = -w / 2 + 0.04 + dw * (c + 0.5), y = 0.06 + dh * r;
                box(g, dw - 0.03, dh - 0.03, 0.02, front, x, y + 0.015, d / 2 + 0.01);
                box(g, 0.1, 0.025, 0.03, brass, x, y + dh * 0.62, d / 2 + 0.03);
            }
            if (t.sign) {
                const sign = panel(512, 96, (c, cw, ch) => { c.fillStyle = '#e9dfc6'; c.fillRect(0, 0, cw, ch); c.fillStyle = '#2a2420'; c.font = `500 46px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t.sign, cw / 2, ch / 2 + 2); });
                const p = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, w * 0.8 * 96 / 512), new THREE.MeshStandardMaterial({ map: sign, roughness: 0.6 }));
                p.position.set(0, h + 0.14, 0.05); g.add(p);
                box(g, w * 0.84, w * 0.8 * 96 / 512 + 0.04, 0.03, darkTimber, 0, h + 0.14 - (w * 0.8 * 96 / 512 + 0.04) / 2, 0.03);
            }
        },
        desk(g, t) {
            const w = t.w ?? 1.6, d = 0.8;
            box(g, w, 0.05, d, timber, 0, 0.72, 0);
            for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.06, 0.72, 0.06, darkTimber, sx * (w / 2 - 0.06), 0, sz * (d / 2 - 0.06));
            box(g, w - 0.2, 0.18, 0.04, darkTimber, 0, 0.54, -d / 2 + 0.08);
            // the chair, pulled up
            box(g, 0.48, 0.05, 0.46, darkTimber, 0, 0.44, d / 2 + 0.28); box(g, 0.48, 0.5, 0.05, darkTimber, 0, 0.49, d / 2 + 0.5);
            for (const sx of [-1, 1]) for (const sz of [0.08, 0.48]) box(g, 0.04, 0.44, 0.04, darkTimber, sx * 0.2, 0, d / 2 + sz);
            const on = t.on ?? [];
            if (on.includes('screen')) {
                box(g, 0.25, 0.02, 0.18, iron, -0.1, 0.77, -0.15); box(g, 0.04, 0.3, 0.04, iron, -0.1, 0.77, -0.18);
                const s = panel(320, 180, (c, cw, ch) => { c.fillStyle = '#10141a'; c.fillRect(0, 0, cw, ch); c.fillStyle = '#e2a24c'; c.font = `500 22px ${FONT}`; c.fillText(t.name.toUpperCase().slice(0, 20), 16, 34); c.fillStyle = '#5f7a8c'; for (let k = 0; k < 5; k++) c.fillRect(16, 60 + k * 22, 80 + rnd() * 200, 8); });
                box(g, 0.78, 0.46, 0.04, iron, -0.1, 0.95, -0.2);
                const m = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.4), glowing(s)); m.position.set(-0.1, 1.18, -0.177); g.add(m);
            }
            if (on.includes('lamp')) {
                const x = w / 2 - 0.25;
                cyl(g, 0.09, 0.1, 0.03, iron, x, 0.77, -0.2); box(g, 0.025, 0.42, 0.025, iron, x, 0.8, -0.2);
                const shade = cyl(g, 0.07, 0.15, 0.14, mat(0x2f4a3a, { roughness: 0.45, metalness: 0.3 }), x, 1.17, -0.15);
                shade.rotation.x = 0.35;
                cyl(g, 0.05, 0.05, 0.02, mat(0xfff0d0, { emissive: 0xffd28a, emissiveIntensity: 1.2 }), x, 1.14, -0.13);
            }
            if (on.includes('paper')) {
                box(g, 0.56, 0.012, 0.4, mat(0xece4d0, { roughness: 0.9 }), -0.15, 0.77, 0.05);
                box(g, 0.5, 0.004, 0.06, mat(0x2a2a2a), -0.15, 0.782, -0.08);
            }
            if (on.includes('book')) {
                for (const s of [-1, 1]) { const p = box(g, 0.24, 0.02, 0.32, mat(0xf2ead8, { roughness: 0.9 }), s * 0.125, 0.77, 0.05); p.rotation.z = s * -0.06; }
                box(g, 0.52, 0.012, 0.34, mat(0x5a2a22), 0, 0.765, 0.05);
            }
        },
        screen(g, t) {
            const list = t.screens ?? [t.name];
            const w = t.screens ? 1.25 : (t.w ?? 1.8), h = t.screens ? 0.72 : (t.h ?? 1.05), gap = 0.12;
            list.forEach((title, i) => {
                const x = (i - (list.length - 1) / 2) * (w + gap), y = 1.25;
                box(g, w + 0.08, h + 0.08, 0.06, iron, x, y - 0.04, 0.03);
                const draw = (c, cw, ch) => {
                    c.fillStyle = '#0f1419'; c.fillRect(0, 0, cw, ch);
                    if (title === 'clock') {
                        const now = new Date();
                        c.fillStyle = '#e2a24c'; c.font = `500 120px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
                        c.fillText(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), cw / 2, ch / 2 - 18);
                        c.fillStyle = '#8fa3b3'; c.font = `500 30px ${FONT}`;
                        c.fillText(now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }), cw / 2, ch / 2 + 70);
                        return;
                    }
                    c.textAlign = 'left'; c.textBaseline = 'alphabetic';
                    c.fillStyle = '#e2a24c'; c.font = `500 40px ${FONT}`; c.fillText(title.toUpperCase(), 32, 64);
                    if (title === 'Top three jobs') {   // the job board's top three, as they are now
                        c.font = `400 28px ${FONT}`;
                        if (!live.top.length) { c.fillStyle = '#8fa3b3'; c.fillText('Nothing waiting.', 32, 130); }
                        live.top.forEach((j, k) => { c.fillStyle = '#e2a24c'; c.fillText(`${k + 1}`, 32, 130 + k * 86); c.fillStyle = '#c9d4dc'; wrap(c, j.title, 70, 130 + k * 86, cw - 100, 34, 2); });
                    } else {
                        c.fillStyle = '#c9d4dc'; c.font = `400 30px ${FONT}`;
                        (t.lines ?? []).forEach((l, k) => c.fillText(`· ${l}`, 32, 130 + k * 46));
                        c.fillStyle = '#5f7a8c';
                        if (!t.lines) for (let k = 0; k < 5; k++) c.fillRect(32, 110 + k * 40, 120 + rnd() * 320, 12);
                    }
                    c.fillStyle = '#6f8592'; c.font = `400 22px ${FONT}`; c.fillText(t.page ? 'CLICK TO OPEN' : 'BEING BUILT', 32, ch - 28);
                };
                const tex = panel(640, Math.round(640 * h / w), draw);
                const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glowing(tex)); m.position.set(x, y + h / 2, 0.065); g.add(m);
                if (title === 'clock' || title === 'Top three jobs') liveScreens.push({ tex, draw });
            });
        },
        board(g, t) {
            const w = 1.5, h = 1.0;
            box(g, w + 0.1, h + 0.1, 0.05, darkTimber, 0, 1.25, 0.025);
            // cork, with the job board's top three pinned to it as cards; redrawn when the jobs change
            const draw = (c, cw, ch) => {
                c.fillStyle = '#b38a5a'; c.fillRect(0, 0, cw, ch);
                for (let k = 0; k < 900; k++) { c.fillStyle = `rgba(80, 50, 20, ${rnd() * 0.25})`; c.fillRect(rnd() * cw, rnd() * ch, 2, 2); }
                c.fillStyle = '#2a1e14'; c.font = `400 34px ${SERIF}`; c.fillText('Top three', 24, 46);
                for (let k = 0; k < 3; k++) {
                    const x = 24 + k * 190, y = 80, job = live.top[k];
                    c.fillStyle = ['#f3ecd8', '#f6e7b0', '#dfeadb'][k]; c.fillRect(x, y, 170, 280);
                    c.fillStyle = '#c0392b'; c.beginPath(); c.arc(x + 85, y + 14, 8, 0, Math.PI * 2); c.fill();
                    c.fillStyle = '#2a2420'; c.font = `500 44px ${FONT}`; c.fillText(String(k + 1), x + 14, y + 72);
                    c.font = `500 19px ${FONT}`;
                    if (job) wrap(c, job.title, x + 14, y + 112, 146, 24, 6);
                    else { c.fillStyle = '#9a8e78'; c.fillText('free', x + 14, y + 112); }
                }
            };
            const tex = panel(600, 400, draw);
            liveScreens.push({ tex, draw });
            const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }));
            m.position.set(0, 1.3 + h / 2, 0.055); g.add(m);
        },
        clock(g) {
            g.userData.live = true;   // its hands move, so it is never merged
            const face = cyl(g, 0.36, 0.36, 0.05, mat(0xf1e8d2, { roughness: 0.6 }), 0, 0, 0, 40);
            face.rotation.x = Math.PI / 2; face.position.set(0, 2.25, 0.04);
            const rim = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.03, 8, 40), iron); rim.position.set(0, 2.25, 0.07); g.add(rim);
            for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; box(g, 0.02, k % 3 ? 0.04 : 0.07, 0.01, iron, Math.sin(a) * 0.3, 2.25 + Math.cos(a) * 0.3 - 0.02, 0.07); }
            const hand = (len, wid) => { const p = new THREE.Group(); p.position.set(0, 2.25, 0.08); const b = new THREE.Mesh(new THREE.BoxGeometry(wid, len, 0.01), iron); b.position.y = len / 2 - 0.03; p.add(b); g.add(p); return p; };
            clocks.push({ hour: hand(0.18, 0.03), minute: hand(0.27, 0.02) });
            // today's date, on a small card below
            const tex = panel(320, 80, (c, cw, ch) => { c.fillStyle = '#efe6cf'; c.fillRect(0, 0, cw, ch); c.fillStyle = '#2a2420'; c.font = `400 34px ${SERIF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }), cw / 2, ch / 2 + 2); });
            const card = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 0.16), new THREE.MeshStandardMaterial({ map: tex })); card.position.set(0, 1.7, 0.03); g.add(card);
        },
        wave(g) {
            // a small Great Wave diorama hung on the wall (T-034): a timber shadow box with the print cut into paper
            // layers set one behind another, sky and Fuji at the back, the great wave, then the near sea and boats
            const w = 0.6, h = 0.42, d = 0.14, y0 = 1.54;
            box(g, w + 0.06, h + 0.06, 0.02, darkTimber, 0, y0 - 0.03, 0.01);   // the back board
            for (const s of [-1, 1]) {
                box(g, 0.03, h + 0.06, d, darkTimber, s * (w / 2 + 0.015), y0 - 0.03, d / 2);   // the sides
                box(g, w + 0.06, 0.03, d, darkTimber, 0, s < 0 ? y0 - 0.03 : y0 + h, d / 2);    // the bottom and the top
            }
            const W2 = 512, H2 = 360;
            const layer = (z, draw) => {
                const tex = panel(W2, H2, (c, cw, ch) => { c.clearRect(0, 0, cw, ch); draw(c, cw, ch); });
                tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
                const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.5, roughness: 0.9, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.15 }));
                m.position.set(0, y0 + h / 2, z); m.receiveShadow = true; g.add(m);
            };
            const foam = (c, pts, r) => { c.fillStyle = '#f4efe2'; for (const [x, y] of pts) { c.beginPath(); c.arc(x, y, r * (0.6 + rnd() * 0.6), 0, Math.PI * 2); c.fill(); } };
            const along = (p0, p1, p2, p3, n) => Array.from({ length: n }, (_, k) => {   // points along a cubic curve
                const u = k / (n - 1), v = 1 - u;
                return [0, 1].map(i => v * v * v * p0[i] + 3 * v * v * u * p1[i] + 3 * v * u * u * p2[i] + u * u * u * p3[i]);
            });
            // the back: a pale sky, Fuji under its snow, and the sea far off
            layer(0.025, (c, cw, ch) => {
                const sky = c.createLinearGradient(0, 0, 0, ch); sky.addColorStop(0, '#d9c7a0'); sky.addColorStop(1, '#efe3c6');
                c.fillStyle = sky; c.fillRect(0, 0, cw, ch);
                c.fillStyle = '#4a5c78'; c.beginPath(); c.moveTo(300, 305); c.lineTo(352, 258); c.lineTo(372, 258); c.lineTo(430, 305); c.fill();
                c.fillStyle = '#f4efe2'; c.beginPath(); c.moveTo(340, 269); c.lineTo(352, 258); c.lineTo(372, 258); c.lineTo(386, 270); c.lineTo(372, 266); c.lineTo(362, 272); c.lineTo(352, 266); c.fill();
                c.fillStyle = '#2f4f7f'; c.fillRect(0, 300, cw, ch - 300);
            });
            // the great wave, rising from the left and curling over into claws of foam
            layer(0.06, (c, cw, ch) => {
                const crest = [[0, 250], [40, 150], [110, 60], [210, 55]], curl = [[210, 55], [290, 50], [335, 95], [322, 138]];
                c.fillStyle = '#1d3d6e'; c.beginPath(); c.moveTo(0, ch); c.lineTo(...crest[0]);
                c.bezierCurveTo(...crest[1], ...crest[2], ...crest[3]); c.bezierCurveTo(...curl[1], ...curl[2], ...curl[3]);
                c.bezierCurveTo(300, 112, 270, 106, 255, 126); c.bezierCurveTo(236, 160, 250, 232, 330, 300);
                c.bezierCurveTo(370, 330, 440, 345, cw, 350); c.lineTo(cw, ch); c.closePath(); c.fill();
                c.strokeStyle = '#5b84b1'; c.lineWidth = 5;   // the lighter bands inside the wave
                for (let k = 1; k <= 3; k++) { c.beginPath(); c.moveTo(18 + k * 22, ch); c.bezierCurveTo(30 + k * 22, 200, 120 + k * 10, 90 + k * 22, 215 + k * 4, 80 + k * 20); c.stroke(); }
                foam(c, along(...crest, 30), 9); foam(c, along(...curl, 18), 8);
                foam(c, Array.from({ length: 14 }, () => [300 + rnd() * 30, 122 + rnd() * 30]), 5);   // the claws
            });
            // the near sea: a lesser wave on the right with its own foam, and a long boat riding the trough
            layer(0.1, (c, cw, ch) => {
                c.fillStyle = '#e8dcc0'; c.save(); c.translate(250, 318); c.rotate(-0.25); c.fillRect(-95, -7, 190, 14); c.restore();
                c.fillStyle = '#26497a'; c.beginPath(); c.moveTo(0, ch); c.lineTo(0, 335);
                c.bezierCurveTo(120, 318, 300, 345, 380, 300); c.bezierCurveTo(410, 270, 440, 262, 470, 280);
                c.bezierCurveTo(490, 292, 505, 300, cw, 302); c.lineTo(cw, ch); c.closePath(); c.fill();
                foam(c, along([380, 300], [410, 268], [440, 260], [470, 280], 10), 6);
            });
            // its name, on a small brass plate under the box
            const tex = panel(320, 60, (c, cw, ch) => { c.fillStyle = '#b8954a'; c.fillRect(0, 0, cw, ch); c.fillStyle = '#2a2014'; c.font = `400 30px ${SERIF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('The Great Wave', cw / 2, ch / 2 + 2); });
            const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.045), new THREE.MeshStandardMaterial({ map: tex, metalness: 0.5, roughness: 0.4 }));
            plate.position.set(0, y0 - 0.09, 0.01); g.add(plate);
        },
        counter(g) {
            const w = 2.6;
            box(g, w, 1.0, 0.6, timber, 0, 0, 0);
            for (let k = 0; k < 4; k++) box(g, w / 4 - 0.1, 0.7, 0.02, mat(0x7d5838), -w / 2 + w / 8 + k * w / 4, 0.14, 0.31);
            box(g, w + 0.12, 0.06, 0.72, sandstone, 0, 1.0, 0);
            box(g, 0.3, 0.02, 0.22, mat(0xece4d0), 0.6, 1.06, 0); cyl(g, 0.05, 0.06, 0.05, mat(0xc9a24a, { metalness: 0.8, roughness: 0.3 }), -0.8, 1.06, 0.1);
        },
        lectern(g) {
            cyl(g, 0.2, 0.25, 0.05, iron, 0, 0, 0); box(g, 0.08, 1.0, 0.08, iron, 0, 0.05, 0);
            const top = box(g, 0.6, 0.04, 0.45, timber, 0, 1.05, 0); top.rotation.x = 0.3;
            for (const s of [-1, 1]) { const p = box(g, 0.27, 0.025, 0.36, mat(0xf2ead8), s * 0.14, 1.09, 0.01); p.rotation.x = 0.3; p.rotation.z = s * -0.05; }
        },
        door(g) {
            // an arched timber door in a sandstone surround, like the mill's own front door
            const s = new THREE.Shape(), hw = 0.7, sp = 2.0;
            s.moveTo(-hw, 0); s.lineTo(hw, 0); s.lineTo(hw, sp); s.absarc(0, sp, hw, 0, Math.PI, false); s.lineTo(-hw, 0);
            const d = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false, curveSegments: 14 }), mat(0x3f5b4a, { roughness: 0.6 }));
            d.castShadow = true; g.add(d);
            for (let k = -2; k <= 2; k++) box(g, 0.012, sp + 0.4, 0.01, mat(0x2c4236), k * 0.25, 0.05, 0.085);
            box(g, 0.03, 0.03, 0.06, mat(0xc9a24a, { metalness: 0.8, roughness: 0.3 }), 0.5, 1.05, 0.1);
            for (const sx of [-1, 1]) box(g, 0.18, sp, 0.14, sandstone, sx * (hw + 0.09), 0, 0.04);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(hw + 0.09, 0.09, 6, 20, Math.PI), sandstone); ring.position.set(0, sp, 0.07); g.add(ring);
        },
        jerry(g) {
            // Jerry's armchair, and Jerry himself: a small blue light, waiting
            const seat = mat(0x6b3a2e, { roughness: 0.6 });
            box(g, 0.85, 0.42, 0.8, seat, 0, 0, 0); box(g, 0.85, 0.6, 0.18, seat, 0, 0.42, -0.31);
            for (const s of [-1, 1]) box(g, 0.15, 0.25, 0.8, seat, s * 0.42, 0.42, 0);
            const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), mat(0x3b82f6, { emissive: 0x3b82f6, emissiveIntensity: 1.4, roughness: 0.3 }));
            orb.position.set(0, 0.95, 0.05); g.add(orb);
            const glow = new THREE.PointLight(0x5b9bff, 2.2, 3, 1.6); glow.position.set(0, 1.0, 0.3); g.add(glow);
            g.userData.live = true; g.userData.orb = orb;
            jerrys.push(orb);
        },
        sofa(g, t) {
            const leather = mat(t.colour ?? 0x6e2f24, { roughness: 0.55 });
            box(g, 2.2, 0.42, 0.9, leather, 0, 0, 0); box(g, 2.2, 0.5, 0.2, leather, 0, 0.42, -0.35);
            for (const s of [-1, 1]) box(g, 0.2, 0.25, 0.9, leather, s * 1.0, 0.42, 0);
            for (const s of [-0.5, 0.5]) box(g, 0.88, 0.1, 0.62, mat(0x7d3a2c, { roughness: 0.55 }), s * 0.9, 0.42, 0.08);
            const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.8), mat(0x5a6b5e, { roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.006, 1.3); rug.receiveShadow = true; g.add(rug);
        },
        diorama(g) {
            // a small Mictlan shadowbox (T-035), after Phil's own at rustweb.co.uk/mictlan: a gilt case split by the
            // earth, Tenochtitlan's temple and the volcanoes under a Prussian-blue sky above, the underworld's river
            // cavern and its skull gateway below. Hung on the wall, its back at the brick.
            const W = 0.84, H = 0.64, D = 0.16, Y = 1.3, F = 0.04;   // outside size, the height of its foot, the frame's width
            const gilt = mat(0xc9a24a, { roughness: 0.35, metalness: 0.8 }), earth = mat(0x6b4a2f, { roughness: 0.95 });
            const scene = panel(384, 288, (c, cw, ch) => {
                const mid = ch * 0.5;
                const sky = c.createLinearGradient(0, 0, 0, mid); sky.addColorStop(0, '#0f2a4a'); sky.addColorStop(1, '#3d6f94');
                c.fillStyle = sky; c.fillRect(0, 0, cw, mid);
                c.fillStyle = '#f2b23a'; c.beginPath(); c.arc(cw * 0.78, mid * 0.32, 22, 0, Math.PI * 2); c.fill();   // Tonatiuh, the sun
                c.fillStyle = '#e9dfc6'; for (const [x, y] of [[0.18, 0.25], [0.42, 0.18], [0.6, 0.34]]) { c.beginPath(); c.ellipse(cw * x, mid * y, 26, 8, 0, 0, Math.PI * 2); c.fill(); }
                const below = c.createLinearGradient(0, mid, 0, ch); below.addColorStop(0, '#5a3a24'); below.addColorStop(0.35, '#2b1a14'); below.addColorStop(1, '#120b0a');
                c.fillStyle = below; c.fillRect(0, mid, cw, ch - mid);
                c.strokeStyle = 'rgba(201, 162, 74, .35)'; c.lineWidth = 2;   // the strata
                for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(0, mid + k * 20); for (let x = 0; x <= cw; x += 32) c.lineTo(x, mid + k * 20 + Math.sin(x / 40 + k) * 4); c.stroke(); }
                c.fillStyle = '#2f6f8a'; c.beginPath(); c.ellipse(cw / 2, ch - 22, cw * 0.42, 14, 0, 0, Math.PI * 2); c.fill();   // the underground river
            });
            box(g, W - 2 * F, H - 2 * F, 0.01, new THREE.MeshStandardMaterial({ map: scene, emissive: 0xffffff, emissiveMap: scene, emissiveIntensity: 0.35, roughness: 0.8 }), 0, Y + F, 0.005);
            box(g, W, F, D, gilt, 0, Y, D / 2); box(g, W, F, D, gilt, 0, Y + H - F, D / 2);
            for (const s of [-1, 1]) box(g, F, H - 2 * F, D, gilt, s * (W - F) / 2, Y + F, D / 2);
            for (const s of [-1, 1]) box(g, W - 2 * F, F / 2, 0.01, mat(0x2f8a7a, { roughness: 0.5 }), 0, s > 0 ? Y + H - F - F / 2 : Y + F, D - 0.005);   // the turquoise mosaic inlay
            // the earth between the worlds, the lake on it, the temple and the two volcanoes
            const ground = Y + H / 2;
            box(g, W - 2 * F, 0.03, D - 0.02, earth, 0, ground - 0.03, D / 2);
            box(g, W - 2 * F, 0.005, 0.05, mat(0x4f8fb0, { roughness: 0.2, metalness: 0.1 }), 0, ground, D - 0.04);
            [[0.14, 0.035], [0.105, 0.03], [0.07, 0.03]].reduce((y, [w, h]) => { box(g, w, h, w, mat(0xd8c8a0, { roughness: 0.85 }), 0.12, y, 0.08); return y + h; }, ground);
            box(g, 0.05, 0.035, 0.04, mat(0xb8352b), 0.12, ground + 0.095, 0.08);   // the shrine on top
            for (const [x, r, h] of [[-0.22, 0.07, 0.17], [-0.1, 0.055, 0.12]]) cyl(g, 0.012, r, h, mat(0x5b5550, { roughness: 0.95 }), x, ground, 0.075, 10);
            // the skull gateway in the cavern, eyes lit
            const skull = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), mat(0xe8dcc0, { roughness: 0.7 }));
            skull.scale.set(1, 0.9, 0.7); skull.position.set(0, Y + F + 0.1, 0.05); skull.castShadow = true; g.add(skull);
            for (const s of [-1, 1]) box(g, 0.022, 0.018, 0.01, mat(0xffd26a, { emissive: 0xffb020, emissiveIntensity: 1.4 }), s * 0.022, Y + F + 0.105, 0.09);
        },
        watercooler(g) {
            box(g, 0.36, 0.95, 0.36, mat(0xdedad2, { roughness: 0.5 }), 0, 0, 0);
            cyl(g, 0.15, 0.15, 0.45, mat(0x8fc3e6, { roughness: 0.1, metalness: 0.1, emissive: 0x24506e, emissiveIntensity: 0.4 }), 0, 0.95, 0, 20);
            box(g, 0.05, 0.05, 0.06, mat(0x3b82f6), -0.08, 0.7, 0.2); box(g, 0.05, 0.05, 0.06, mat(0xc0392b), 0.08, 0.7, 0.2);
            for (let k = 0; k < 3; k++) cyl(g, 0.035, 0.03, 0.08, mat(0xf4f1ea), 0.24, k * 0.08, 0.1, 10);
        },
        coffee(g) {
            box(g, 1.4, 0.85, 0.5, timber, 0, 0, 0);
            box(g, 0.45, 0.5, 0.38, mat(0xb8bcc0, { metalness: 0.7, roughness: 0.3 }), -0.25, 0.85, -0.02);
            box(g, 0.2, 0.05, 0.1, mat(0x222222), -0.25, 1.05, 0.18);
            for (let k = 0; k < 4; k++) cyl(g, 0.045, 0.04, 0.09, mat([0xe8e2d6, 0x2f4a6b, 0xc0392b, 0xe2a24c][k]), 0.25 + (k % 2) * 0.13, 0.85, -0.05 + Math.floor(k / 2) * 0.14, 12);
        },
        arcade(g) {
            const body = mat(0x24423f, { roughness: 0.5 });
            box(g, 0.75, 1.0, 0.75, body, 0, 0, 0); box(g, 0.75, 0.85, 0.5, body, 0, 1.0, -0.12);
            box(g, 0.75, 0.25, 0.6, body, 0, 1.85, -0.05);
            const screen = panel(480, 400, (c, cw, ch) => {
                c.fillStyle = '#0b0f14'; c.fillRect(0, 0, cw, ch);
                c.fillStyle = '#e2a24c'; c.font = `500 46px ${FONT}`; c.textAlign = 'center'; c.fillText('RISK TIERS', cw / 2, 70);
                [['#c0392b', 'UNACCEPTABLE'], ['#e2a24c', 'HIGH'], ['#d8c35a', 'LIMITED'], ['#9cc27a', 'MINIMAL']].forEach(([col, n], k) => { c.fillStyle = col; c.fillRect(60, 110 + k * 62, cw - 120, 46); c.fillStyle = '#0b0f14'; c.font = `500 26px ${FONT}`; c.fillText(n, cw / 2, 142 + k * 62); });
                c.fillStyle = '#c9d4dc'; c.font = `400 20px ${FONT}`; c.fillText('INSERT COIN', cw / 2, ch - 16);
            });
            const s = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.52), glowing(screen)); s.position.set(0, 1.42, 0.135); s.rotation.x = -0.12; g.add(s);
            const panelTop = box(g, 0.75, 0.05, 0.35, mat(0x1b1f22), 0, 1.0, 0.3); panelTop.rotation.x = 0.25;
            cyl(g, 0.025, 0.025, 0.1, iron, -0.15, 1.04, 0.3, 8);
            for (let k = 0; k < 3; k++) cyl(g, 0.035, 0.035, 0.03, mat([0xc0392b, 0xe2a24c, 0x3b82f6][k], { emissive: [0xc0392b, 0xe2a24c, 0x3b82f6][k], emissiveIntensity: 0.4 }), 0.05 + k * 0.1, 1.05, 0.3, 12);
            const marquee = panel(480, 100, (c, cw, ch) => { c.fillStyle = '#e2a24c'; c.fillRect(0, 0, cw, ch); c.fillStyle = '#24170c'; c.font = `400 52px ${SERIF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Arcade', cw / 2, ch / 2 + 3); });
            const mq = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.18), glowing(marquee)); mq.position.set(0, 1.97, 0.252); g.add(mq);
        },
        record(g) {
            box(g, 1.2, 0.7, 0.45, timber, 0, 0, 0);
            box(g, 0.5, 0.1, 0.38, darkTimber, 0, 0.7, 0);
            cyl(g, 0.15, 0.15, 0.012, mat(0x111111, { roughness: 0.3 }), -0.04, 0.8, 0, 32);
            box(g, 0.02, 0.02, 0.2, mat(0xb8bcc0, { metalness: 0.8 }), 0.17, 0.82, 0.02);
            for (let k = 0; k < 8; k++) box(g, 0.02, 0.32, 0.32, mat([0x2f4a6b, 0xe2a24c, 0x6b2b25, 0xe8e2d6][k % 4]), -0.5 + k * 0.035, 0.32, 0);
        },
        plant(g) {
            cyl(g, 0.22, 0.17, 0.4, mat(0xa65a3a, { roughness: 0.9 }), 0, 0, 0, 14);
            const leaf = mat(0x3f6b3a, { roughness: 0.8 }), leaf2 = mat(0x557f45, { roughness: 0.8 });
            for (let k = 0; k < 9; k++) {
                const a = k / 9 * Math.PI * 2, r = 0.18 + rnd() * 0.12;
                const l = new THREE.Mesh(new THREE.SphereGeometry(0.2 + rnd() * 0.1, 10, 8), k % 2 ? leaf : leaf2);
                l.scale.set(1, 0.6, 1.4); l.position.set(Math.cos(a) * r, 0.75 + rnd() * 0.6, Math.sin(a) * r); l.rotation.y = a; l.castShadow = true; g.add(l);
            }
        },
        rack(g) {
            box(g, 0.65, 2.0, 0.8, mat(0x1b1d20, { roughness: 0.5, metalness: 0.3 }), 0, 0, 0);
            for (let k = 0; k < 9; k++) {
                box(g, 0.56, 0.16, 0.02, mat(0x2a2d31), 0, 0.15 + k * 0.2, 0.41);
                for (let l = 0; l < 3; l++) box(g, 0.025, 0.025, 0.01, mat([0x3ad06a, 0x7fb0ff, 0xffb020][(k + l) % 3], { emissive: [0x3ad06a, 0x7fb0ff, 0xffb020][(k + l) % 3], emissiveIntensity: 1.2 }), -0.2 + l * 0.05, 0.22 + k * 0.2, 0.425);
            }
        },

        // ---- the garden's things. Drawn here from simple shapes; the plants were studied from reference models
        // Phil gathered (a saucer magnolia, golden bamboo, Japanese anemones, potatoes, daisies), none of which is
        // used or copied. Small repeated parts (flowers, leaves) are instanced: one draw for hundreds. ----
        magnolia(g) {
            // a saucer magnolia: several grey stems from low down, spreading into a wide crown of cup-shaped flowers,
            // white flushed with magenta at the base, before the leaves come
            const bark = mat(0x7a756c, { roughness: 0.9 }), tips = [];
            const limb = (from, to, r0, r1) => {
                const d = new THREE.Vector3().subVectors(to, from), len = d.length();
                const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, 7), bark);
                c.position.copy(from).addScaledVector(d, 0.5);
                c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
                c.castShadow = true; g.add(c);
            };
            for (let s = 0; s < 4; s++) {
                const a = s / 4 * Math.PI * 2 + 0.4, fork = new THREE.Vector3(Math.cos(a) * 0.35, 1.3 + rnd() * 0.3, Math.sin(a) * 0.35);
                limb(new THREE.Vector3(Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05), fork, 0.09, 0.06);
                for (let b = 0; b < 4; b++) {
                    const ab = a + (b - 1.5) * 0.45, r = 1.0 + rnd() * 0.6, tip = new THREE.Vector3(Math.cos(ab) * r, 2.3 + rnd() * 1.1, Math.sin(ab) * r);
                    limb(fork, tip, 0.05, 0.015); tips.push(tip);
                }
            }
            const cup = new THREE.LatheGeometry([[0, 0], [0.035, 0.008], [0.065, 0.05], [0.08, 0.11], [0.075, 0.15]].map(([x, y]) => new THREE.Vector2(x, y)), 8);
            const flowers = new THREE.InstancedMesh(cup, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, side: THREE.DoubleSide, emissive: 0x3a2030, emissiveIntensity: 0.3 }), 320);
            const dummy = new THREE.Object3D(), tones = [0xf8ecf2, 0xf5e0ea, 0xf1d3e1, 0xeac0d4, 0xdc9dbd, 0xcf7ea8].map(c => new THREE.Color(c));
            for (let i = 0; i < flowers.count; i++) {
                const t = tips[i % tips.length], spread = 0.55 + rnd() * 0.25;
                dummy.position.set(t.x * (0.55 + rnd() * 0.5) + (rnd() - 0.5) * spread, t.y - rnd() * 0.9, t.z * (0.55 + rnd() * 0.5) + (rnd() - 0.5) * spread);
                dummy.rotation.set((rnd() - 0.5) * 0.7, rnd() * 6.3, (rnd() - 0.5) * 0.7);
                dummy.scale.setScalar(0.6 + rnd() * 0.35); dummy.updateMatrix();
                flowers.setMatrixAt(i, dummy.matrix); flowers.setColorAt(i, tones[Math.floor(rnd() * tones.length)]);
            }
            flowers.castShadow = true; g.add(flowers);
            // fallen petals on the grass underneath
            const petals = new THREE.InstancedMesh(new THREE.CircleGeometry(0.035, 6), mat(0xf0d2df, { roughness: 0.9, side: THREE.DoubleSide }), 90);
            for (let i = 0; i < petals.count; i++) {
                const a = rnd() * 6.3, r = Math.sqrt(rnd()) * 0.95;   // kept within the walls round it
                dummy.position.set(Math.cos(a) * r, 0.012, Math.sin(a) * r); dummy.rotation.set(-Math.PI / 2, 0, rnd() * 6.3); dummy.scale.set(1, 1.6, 1); dummy.updateMatrix();
                petals.setMatrixAt(i, dummy.matrix);
            }
            g.add(petals);
        },
        bamboo(g) {
            // a clump of golden bamboo: yellow canes with green-banded nodes, arching a little, leaves in sprays up top
            const cane = mat(0xd2ad45, { roughness: 0.45 }), node = mat(0x6f8a3a, { roughness: 0.6 }), tops = [];
            for (let k = 0; k < 15; k++) {
                const a = rnd() * 6.3, r = Math.sqrt(rnd()) * 0.45, h = 3.2 + rnd() * 1.4, lean = 0.08 + rnd() * 0.1;
                const c = new THREE.Group(); c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
                c.rotation.set(Math.sin(a) * lean, 0, -Math.cos(a) * lean); g.add(c);
                const w = 0.025 + rnd() * 0.02;
                cyl(c, w * 0.7, w, h, cane, 0, 0, 0, 8);
                for (let y = 0.35; y < h - 0.2; y += 0.32 + rnd() * 0.1) cyl(c, w * 1.15, w * 1.15, 0.025, node, 0, y, 0, 8);
                c.updateMatrix(); tops.push({ c, h });
            }
            const leaf = new THREE.PlaneGeometry(0.035, 0.24); leaf.translate(0, 0.12, 0);
            const leaves = new THREE.InstancedMesh(leaf, mat(0x5f8a35, { roughness: 0.7, side: THREE.DoubleSide }), 900);
            const dummy = new THREE.Object3D(), p = new THREE.Vector3();
            for (let i = 0; i < leaves.count; i++) {
                const { c, h } = tops[i % tops.length];
                p.set((rnd() - 0.5) * 0.5, h * (0.45 + rnd() * 0.55), (rnd() - 0.5) * 0.5).applyMatrix4(c.matrix);
                dummy.position.copy(p); dummy.rotation.set(0.9 + rnd() * 0.9, rnd() * 6.3, (rnd() - 0.5) * 0.6); dummy.updateMatrix();
                leaves.setMatrixAt(i, dummy.matrix);
            }
            leaves.castShadow = true; g.add(leaves);
        },
        anemones(g, t) {
            // a border of Japanese anemones: a long bed of dark leaves, white flowers with yellow eyes on tall stems
            const L = t.w ?? 4.4;
            box(g, L, 0.06, 0.75, mat(0x3b2a1e, { roughness: 1 }), 0, 0, 0);
            const leaf = mat(0x2f5a2a, { roughness: 0.8 });
            for (let x = -L / 2 + 0.2; x < L / 2; x += 0.32) {
                const s = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), leaf);
                s.scale.set(1, 0.55, 0.9); s.position.set(x + (rnd() - 0.5) * 0.1, 0.18, (rnd() - 0.5) * 0.25); s.castShadow = true; g.add(s);
            }
            const n = Math.round(L * 16), dummy = new THREE.Object3D();
            const stems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.006, 0.008, 1, 4).translate(0, 0.5, 0), mat(0x4d7a3a), n);
            const heads = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.035, 0.018, 7), mat(0xfbf7f0, { roughness: 0.7, emissive: 0x302c28, emissiveIntensity: 0.4 }), n);
            const eyes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.018, 6, 4), mat(0xe8c040, { roughness: 0.6 }), n);
            for (let i = 0; i < n; i++) {
                const x = (rnd() - 0.5) * (L - 0.2), z = (rnd() - 0.5) * 0.55, h = 0.75 + rnd() * 0.35, tilt = (rnd() - 0.5) * 0.3;
                dummy.position.set(x, 0.05, z); dummy.rotation.set(tilt, 0, (rnd() - 0.5) * 0.3); dummy.scale.set(1, h, 1); dummy.updateMatrix(); stems.setMatrixAt(i, dummy.matrix);
                dummy.position.set(x + Math.sin(dummy.rotation.z) * -h, 0.05 + h, z + Math.sin(tilt) * h); dummy.rotation.set(tilt * 0.5, 0, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); heads.setMatrixAt(i, dummy.matrix);
                dummy.position.y += 0.012; dummy.updateMatrix(); eyes.setMatrixAt(i, dummy.matrix);
            }
            g.add(stems, heads, eyes);
        },
        vegbed(g) {
            // a raised bed of railway sleepers, two rows of potatoes, earthed up, some in white flower
            const W = 1.2, D = 2.4, sleeper = mat(0x4a3a2c, { roughness: 0.95 });
            box(g, W, 0.36, 0.12, sleeper, 0, 0, -D / 2 + 0.06); box(g, W, 0.36, 0.12, sleeper, 0, 0, D / 2 - 0.06);
            box(g, 0.12, 0.36, D, sleeper, -W / 2 + 0.06, 0, 0); box(g, 0.12, 0.36, D, sleeper, W / 2 - 0.06, 0, 0);
            box(g, W - 0.24, 0.3, D - 0.24, mat(0x3b2a1e, { roughness: 1 }), 0, 0, 0);
            const leafA = mat(0x4f7a32, { roughness: 0.8 }), leafB = mat(0x5f8c3a, { roughness: 0.8 }), bloom = mat(0xf4eef4), eye = mat(0xe8c040);
            for (const x of [-0.25, 0.25]) for (let z = -0.85; z <= 0.86; z += 0.567) {
                box(g, 0.34, 0.06, 0.4, mat(0x4a3424, { roughness: 1 }), x, 0.3, z);   // the earthed-up ridge
                for (let k = 0; k < 7; k++) {
                    const s = new THREE.Mesh(new THREE.SphereGeometry(0.1 + rnd() * 0.05, 7, 5), k % 2 ? leafA : leafB);
                    s.scale.set(1, 0.7, 1); s.position.set(x + (rnd() - 0.5) * 0.24, 0.42 + rnd() * 0.18, z + (rnd() - 0.5) * 0.24); s.castShadow = true; g.add(s);
                }
                if (rnd() > 0.35) for (let k = 0; k < 3; k++) {
                    const fx = x + (rnd() - 0.5) * 0.16, fy = 0.64 + rnd() * 0.08, fz = z + (rnd() - 0.5) * 0.16;
                    cyl(g, 0.025, 0.02, 0.01, bloom, fx, fy, fz, 5); cyl(g, 0.008, 0.008, 0.02, eye, fx, fy + 0.005, fz, 4);
                }
            }
        },
        pool(g) {
            // an octagonal stone pool where the paths cross, with a small fountain: a nod to the four-part gardens of Persia
            const kerb = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.0, 0.32, 8), sandstone); kerb.position.y = 0.16; kerb.rotation.y = Math.PI / 8; kerb.castShadow = kerb.receiveShadow = true; g.add(kerb);
            const water = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.02, 8), mat(0x3f6e78, { roughness: 0.08, metalness: 0.35, emissive: 0x0d2228, emissiveIntensity: 0.6 }));
            water.position.y = 0.32; water.rotation.y = Math.PI / 8; g.add(water);
            cyl(g, 0.12, 0.16, 0.35, sandstone, 0, 0.3, 0, 8); cyl(g, 0.22, 0.1, 0.08, sandstone, 0, 0.65, 0, 8);
            const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.03, 0.42, 6), new THREE.MeshStandardMaterial({ color: 0xdff2f5, transparent: true, opacity: 0.55, roughness: 0.1 }));
            jet.position.y = 0.94; g.add(jet);
            for (let k = 0; k < 3; k++) { const lily = new THREE.Mesh(new THREE.CircleGeometry(0.09, 7), mat(0x3f7a3a, { side: THREE.DoubleSide })); lily.rotation.x = -Math.PI / 2; lily.position.set(Math.cos(k * 2.1) * 0.5, 0.335, Math.sin(k * 2.1) * 0.5); g.add(lily); }
        },
        bench(g, t) {
            // a garden bench: timber slats on cast-iron ends
            for (const s of [-1, 1]) { box(g, 0.06, 0.45, 0.5, iron, s * 0.75, 0, 0); box(g, 0.06, 0.45, 0.06, iron, s * 0.75, 0.45, -0.22); box(g, 0.06, 0.06, 0.45, iron, s * 0.75, 0.65, 0); }
            for (let k = 0; k < 4; k++) box(g, 1.6, 0.03, 0.09, timber, 0, 0.45, -0.18 + k * 0.12);
            for (let k = 0; k < 3; k++) box(g, 1.6, 0.09, 0.03, timber, 0, 0.55 + k * 0.13, -0.25);
            // a newspaper left folded on the seat: The Harvester, with today's date under the masthead
            if (t?.paper) {
                const day = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
                const tex = panel(512, 360, (c, w, h) => {
                    c.fillStyle = '#f4ecd6'; c.fillRect(0, 0, w, h);
                    c.fillStyle = '#d4121e'; c.fillRect(0, 0, w, 74);
                    c.fillStyle = '#fff'; c.font = `italic 700 48px Georgia, serif`; c.textAlign = 'center'; c.fillText(t.paper, w / 2, 54);
                    c.fillStyle = '#5f5643'; c.font = `500 15px ${FONT}`; c.fillText(day.toUpperCase(), w / 2, 98);
                    c.fillRect(20, 108, w - 40, 2);
                    c.fillStyle = '#22201b'; c.font = `700 30px Georgia, serif`; c.textAlign = 'left'; c.fillText('Today in the garden', 20, 146);
                    c.fillStyle = '#8a8270';
                    for (let col = 0; col < 3; col++) for (let l = 0; l < 9; l++) c.fillRect(20 + col * 160, 166 + l * 20, 120 + (l % 4 === 3 ? -50 : rnd() * 20), 8);
                });
                // opened out and a little larger than life, so its masthead can be seen from across the garden
                const paper = new THREE.Group(); paper.position.set(t.paperAt ?? 0.2, 0.485, 0.0); paper.rotation.y = 0.18 + Math.PI; g.add(paper);   // its masthead away from you, the right way up to read
                box(paper, 0.62, 0.012, 0.43, mat(0xe9e0c8, { roughness: 0.95 }), 0, 0, 0);
                const top = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.43), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.15 }));
                top.rotation.x = -Math.PI / 2; top.position.y = 0.0135; paper.add(top);
            }
        },
        potting(g) {
            // the potting bench against the wall: terracotta pots, seedlings, a watering can
            box(g, 1.4, 0.05, 0.6, timber, 0, 0.82, 0);
            for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.06, 0.82, 0.06, darkTimber, sx * 0.64, 0, sz * 0.26);
            box(g, 1.4, 0.04, 0.5, timber, 0, 0.18, 0);
            box(g, 1.4, 0.5, 0.03, darkTimber, 0, 0.87, -0.29); box(g, 1.4, 0.03, 0.22, timber, 0, 1.18, -0.18);
            const pot = mat(0xb5603a, { roughness: 0.9 }), seed = mat(0x6f9a3e);
            for (let k = 0; k < 5; k++) { const x = -0.55 + k * 0.17; cyl(g, 0.06, 0.045, 0.1, pot, x, 0.87, 0.12, 10); const s = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 4), seed); s.position.set(x, 1.0, 0.12); s.scale.y = 0.7; g.add(s); }
            for (let k = 0; k < 4; k++) cyl(g, 0.07, 0.05, 0.12, pot, -0.5 + k * 0.2, 1.21, -0.18, 10);
            for (let k = 0; k < 3; k++) cyl(g, 0.1, 0.075, 0.16, pot, -0.4 + k * 0.25, 0.22, 0.05, 10);
            const can = mat(0x3f6b4a, { roughness: 0.5, metalness: 0.3 });
            cyl(g, 0.09, 0.09, 0.2, can, 0.45, 0.87, 0.05, 14);
            const spout = cyl(g, 0.012, 0.02, 0.3, can, 0.6, 0.92, 0.05, 6); spout.rotation.z = -0.9;
        },
        livescreen(g, t) {
            // Plumbline's big screen, across the wall like a television: it shows a deep space of its own, with its own
            // perspective camera, drawn onto the screen each frame, so it has true depth inside a building drawn without
            // any. Floating in it is the live map of the project Plumbline is watching: each file a planet, sized by its
            // length, coloured by what has changed, updated as the code is. Zooming in on it brings Plumbline itself up
            // over it (workplace.js), so the screen's corners are given by quad().
            g.userData.live = true;   // the name strip and the picture change, so nothing here is merged
            const size = screenSize(t), { w, y0 } = size, H = size.h, corners = screenCorners(size);
            const frame = new THREE.Group(); g.add(frame); g.userData.hitFrom = frame;
            const bezel = mat(0x15171a, { roughness: 0.4, metalness: 0.3 });
            box(frame, w + 0.16, H + 0.16, 0.08, bezel, 0, y0 - 0.08, 0.04);
            for (const s of [-1, 1]) box(frame, 0.05, 0.2, 0.05, iron, s * (w / 2 - 0.4), y0 + H + 0.08, 0.02);   // the brackets it hangs from
            // a brass strip under the screen, naming what it is watching
            const plaqueDraw = name => (c, cw, ch) => {
                const gr = c.createLinearGradient(0, 0, 0, ch); gr.addColorStop(0, '#d8b45a'); gr.addColorStop(1, '#9a7428');
                c.fillStyle = gr; c.fillRect(0, 0, cw, ch); c.strokeStyle = '#5a4218'; c.lineWidth = 5; c.strokeRect(5, 5, cw - 10, ch - 10);
                c.fillStyle = '#2a1e0c'; c.textAlign = 'center'; c.textBaseline = 'middle';
                c.font = `500 34px ${FONT}`; c.fillText(`PLUMBLINE  ·  ${(name || 'asleep').toUpperCase()}`, cw / 2, ch / 2 + 2);
            };
            let plaqueName = '';
            const plaqueTex = panel(1024, 80, plaqueDraw(''));
            const plaque = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.19), new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.35, metalness: 0.6 }));
            plaque.position.set(0, y0 - 0.26, 0.03); frame.add(plaque);

            // ---- the space: a scene of its own, drawn to a texture each frame by render() ----
            const space = new THREE.Scene();
            space.background = panel(4, 256, (c, cw, ch) => { const gr = c.createLinearGradient(0, 0, 0, ch); gr.addColorStop(0, '#04081c'); gr.addColorStop(0.55, '#0b1a44'); gr.addColorStop(1, '#1a1040'); c.fillStyle = gr; c.fillRect(0, 0, cw, ch); });
            space.fog = new THREE.FogExp2(0x0a1430, 0.035);
            space.add(new THREE.HemisphereLight(0xbfd4ff, 0x1a1030, 1.1));
            const key = new THREE.DirectionalLight(0xfff0d8, 1.6); key.position.set(4, 6, 8); space.add(key);
            const starGeo = new THREE.BufferGeometry(), starPos = new Float32Array(1500 * 3);
            for (let i = 0; i < 1500; i++) starPos.set([(rnd() - 0.5) * 60, (rnd() - 0.5) * 60, -rnd() * 50 + 6], i * 3);
            starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
            const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xcfe0ff, size: 0.06, sizeAttenuation: true, fog: false }));
            space.add(stars);
            const planets = new THREE.Group(); space.add(planets);
            const eye = new THREE.PerspectiveCamera(42, w / H, 0.05, 200); eye.position.set(0, 0, 8);
            const target = new THREE.WebGLRenderTarget(1024, Math.round(1024 * H / w), { colorSpace: THREE.SRGBColorSpace });

            // the picture itself, glowing a little, just proud of the bezel
            const door = new THREE.Mesh(new THREE.PlaneGeometry(w, H), new THREE.MeshBasicMaterial({ map: target.texture, toneMapped: false }));
            door.position.set(0, y0 + H / 2, 0.085); g.add(door);
            // the screen's corners in the world (top left, top right, bottom left), for laying Plumbline over it
            const quad = () => corners.picture.map(([x, y]) => g.localToWorld(new THREE.Vector3(x, y, SCREEN_FACE)));
            // the whole television the same way, bezel and name plaque included, for framing it in the view (T-014)
            const whole = () => corners.whole.map(([x, y]) => g.localToWorld(new THREE.Vector3(x, y, SCREEN_FACE)));

            // the map: planets laid out on a golden-angle spiral (stable by file name), links between them
            const tones = { new: 0x5fbf7a, modified: 0xe2a24c, none: 0x7d8aa0 };
            const planetMats = Object.fromEntries(Object.entries(tones).map(([k, c]) => [k, new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, emissive: c, emissiveIntensity: k === 'none' ? 0.05 : 0.35 })]));
            const wireM = new THREE.MeshBasicMaterial({ color: 0xffc46a, wireframe: true, transparent: true, opacity: 0.6 });
            const haloM = new THREE.MeshBasicMaterial({ color: 0xff4a3a, transparent: true, opacity: 0.25, depthWrite: false });
            const sphere = new THREE.SphereGeometry(1, 20, 14);
            let pulsing = [], haloes = [], shown = '';
            function update(map) {
                const key = map ? `${map.subject}|${map.version}|${map.nodes.length}` : 'none';
                if (key === shown) return;
                shown = key;
                planets.clear(); pulsing = []; haloes = [];
                if (!map?.nodes?.length) return;
                const nodes = [...map.nodes].sort((a, b) => a.id.localeCompare(b.id)), at = new Map(), k = 2.6 / Math.sqrt(nodes.length + 1);
                nodes.forEach((n, i) => {
                    const r = k * Math.sqrt(i + 0.5) * 1.6, a = i * 2.39996;
                    const p = new THREE.Vector3(Math.cos(a) * r * 1.8, Math.sin(a) * r * 0.62, (((i * 7919) % 13) / 13 - 0.5) * 1.6);
                    const size = Math.min(0.55, 0.1 + 0.07 * Math.sqrt((n.lines ?? 0) / 40));
                    const m = new THREE.Mesh(sphere, planetMats[n.changed === 'new' ? 'new' : n.changed ? 'modified' : 'none']);
                    m.position.copy(p); m.scale.setScalar(size); planets.add(m); at.set(n.id, p);
                    if (n.live) { const wf = new THREE.Mesh(sphere, wireM); wf.position.copy(p); wf.scale.setScalar(size * 1.35); planets.add(wf); pulsing.push(wf); }
                    if (n.failing?.length) { const h = new THREE.Mesh(sphere, haloM); h.position.copy(p); h.scale.setScalar(size * 1.8); planets.add(h); haloes.push(h); }
                });
                const seg = [];
                for (const [s, d] of map.links ?? []) { const a = at.get(s), b = at.get(d); if (a && b) seg.push(a.x, a.y, a.z, b.x, b.y, b.z); }
                if (seg.length) {
                    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
                    planets.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x5a8ad8, transparent: true, opacity: 0.35 })));
                }
            }
            function setName(name) {
                if (name === plaqueName) return;
                plaqueName = name;
                const c = plaqueTex.userData.canvas; plaqueDraw(name)(c.getContext('2d'), c.width, c.height); plaqueTex.needsUpdate = true;
            }
            let surge = 0;
            // the space's own camera: a little parallax with the building's view, and flying in as surge rises to 1
            function render(renderer, outer, now) {
                planets.rotation.z = now / 1000 * 0.03;
                stars.rotation.z = now / 1000 * 0.006;
                for (const wf of pulsing) wf.material.opacity = 0.35 + 0.3 * Math.sin(now / 300);
                for (const h of haloes) h.material.opacity = 0.18 + 0.12 * Math.sin(now / 420);
                const look = new THREE.Vector3(); outer.getWorldDirection(look);
                const local = look.applyQuaternion(g.getWorldQuaternion(new THREE.Quaternion()).invert());
                eye.position.set(-local.x * 2.5 * (1 - surge), -local.y * 1.5 * (1 - surge), 8 - 6.5 * surge * surge);
                eye.lookAt(0, 0, -2);
                renderer.setRenderTarget(target); renderer.render(space, eye); renderer.setRenderTarget(null);
            }
            portals.push({ id: t.id, group: g, door, quad, whole, update, setName, render, set surge(v) { surge = Math.max(0, Math.min(1, v)); }, get surge() { return surge; } });
        },
        lavender(g, t) {
            // two rows of lavender either side of the path: grey-green mounds, purple spikes
            const L = t.w ?? 4, gap = t.gap ?? 0.85, n = Math.round(L * 2.6), dummy = new THREE.Object3D();
            const mounds = new THREE.InstancedMesh(new THREE.SphereGeometry(0.22, 8, 6), mat(0x7d8f6e, { roughness: 0.9 }), n * 2);
            const spikes = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.012, 0.018, 0.16, 5).translate(0, 0.08, 0), mat(0x7b5aa6, { roughness: 0.8, emissive: 0x1c1028, emissiveIntensity: 0.5 }), n * 2 * 22);
            let m = 0, s = 0;
            for (const side of [-1, 1]) for (let k = 0; k < n; k++) {
                const x = side * gap, z = -L / 2 + (k + 0.5) * L / n;
                dummy.position.set(x, 0.12, z); dummy.rotation.set(0, 0, 0); dummy.scale.set(1.1, 0.75, 1); dummy.updateMatrix(); mounds.setMatrixAt(m++, dummy.matrix);
                for (let p = 0; p < 22; p++) {
                    const a = rnd() * 6.3, r = Math.sqrt(rnd()) * 0.2;
                    dummy.position.set(x + Math.cos(a) * r, 0.22 + rnd() * 0.12, z + Math.sin(a) * r); dummy.rotation.set((rnd() - 0.5) * 0.5, 0, (rnd() - 0.5) * 0.5); dummy.scale.setScalar(0.8 + rnd() * 0.5); dummy.updateMatrix();
                    spikes.setMatrixAt(s++, dummy.matrix);
                }
            }
            mounds.castShadow = true; g.add(mounds, spikes);
        },
        rosearch(g) {
            // an iron arch over the path with a climbing rose: leaves all over it, pink flowers
            const w = 0.85, r = w, hUp = 1.85, dz = 0.3;
            for (const z of [-dz, dz]) {
                for (const s of [-1, 1]) cyl(g, 0.02, 0.02, hUp, iron, s * w, 0, z, 6);
                const a = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 5, 20, Math.PI), iron); a.position.set(0, hUp, z); g.add(a);
            }
            for (let k = 0; k <= 8; k++) { const a = k / 8 * Math.PI, bar = box(g, 0.02, 0.02, dz * 2, iron, Math.cos(a) * r, hUp + Math.sin(a) * r - 0.01, 0); bar.castShadow = false; }
            const dummy = new THREE.Object3D(), along = u => u < 0.3 ? [-w, u / 0.3 * hUp] : u > 0.7 ? [w, (1 - u) / 0.3 * hUp] : [-Math.cos((u - 0.3) / 0.4 * Math.PI) * r, hUp + Math.sin((u - 0.3) / 0.4 * Math.PI) * r];
            const leaves = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 6, 4), mat(0x335f2c, { roughness: 0.85 }), 260);
            const roses = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 7, 5), mat(0xe56a8e, { roughness: 0.6, emissive: 0x3a1020, emissiveIntensity: 0.4 }), 110);
            for (let i = 0; i < leaves.count; i++) { const [x, y] = along(rnd()); dummy.position.set(x + (rnd() - 0.5) * 0.18, y + (rnd() - 0.5) * 0.15, (rnd() - 0.5) * 0.75); dummy.scale.set(1, 0.7, 1); dummy.updateMatrix(); leaves.setMatrixAt(i, dummy.matrix); }
            for (let i = 0; i < roses.count; i++) { const [x, y] = along(0.15 + rnd() * 0.7); dummy.position.set(x + (rnd() - 0.5) * 0.22, y + (rnd() - 0.5) * 0.15, (rnd() - 0.5) * 0.8); dummy.scale.setScalar(0.8 + rnd() * 0.5); dummy.updateMatrix(); roses.setMatrixAt(i, dummy.matrix); }
            leaves.castShadow = true; g.add(leaves, roses);
        },
        glasshouse(g) {
            // a small Victorian glasshouse: a dwarf brick wall, a white-painted frame, a ridged glass roof, and tomatoes
            // growing on the staging inside
            const W = 2.1, D = 3.0, base = 0.5, eave = 1.95, ridge = 2.65, paint = mat(0xeeece4, { roughness: 0.5 });
            const glass = new THREE.MeshStandardMaterial({ color: 0xd9ecef, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide });
            for (const s of [-1, 1]) { box(g, 0.2, base, D, redBrick, s * (W / 2 - 0.1), 0, 0); }
            box(g, W, base, 0.2, redBrick, 0, 0, -D / 2 + 0.1); box(g, W, base, 0.2, redBrick, 0, 0, D / 2 - 0.1);
            for (const s of [-1, 1]) {
                for (let z = -D / 2; z <= D / 2 + 0.01; z += D / 4) box(g, 0.04, eave - base, 0.04, paint, s * (W / 2 - 0.1), base, z);
                box(g, 0.05, 0.05, D, paint, s * (W / 2 - 0.1), eave, 0);
                const side = new THREE.Mesh(new THREE.PlaneGeometry(D, eave - base), glass); side.rotation.y = Math.PI / 2; side.position.set(s * (W / 2 - 0.1), (base + eave) / 2, 0); g.add(side);
                const slope = Math.hypot(W / 2 - 0.1, ridge - eave), ang = Math.atan2(ridge - eave, W / 2 - 0.1);
                const roof = new THREE.Mesh(new THREE.PlaneGeometry(slope, D), glass);
                roof.rotateZ(-s * ang); roof.rotateX(-Math.PI / 2); roof.position.set(s * (W / 2 - 0.1) / 2, (eave + ridge) / 2, 0); g.add(roof);
                for (let z = -D / 2; z <= D / 2 + 0.01; z += D / 4) { const raf = box(g, slope, 0.04, 0.04, paint, s * (W / 2 - 0.1) / 2, (eave + ridge) / 2 - 0.02, z); raf.rotation.z = -s * ang; }
            }
            box(g, 0.06, 0.06, D + 0.1, paint, 0, ridge, 0);
            for (const z of [-D / 2 + 0.1, D / 2 - 0.1]) {
                const end = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.2, eave - base), glass); end.position.set(0, (base + eave) / 2, z); g.add(end);
                const gable = new THREE.Shape(); gable.moveTo(-(W / 2 - 0.1), 0); gable.lineTo(W / 2 - 0.1, 0); gable.lineTo(0, ridge - eave); gable.lineTo(-(W / 2 - 0.1), 0);
                const gm = new THREE.Mesh(new THREE.ShapeGeometry(gable), glass); gm.position.set(0, eave, z); g.add(gm);
            }
            // the staging and the tomatoes on it, grown up canes
            box(g, 0.5, 0.05, D - 0.5, timber, -(W / 2 - 0.45), 0.75, 0);
            const pot = mat(0xb5603a, { roughness: 0.9 }), leaf = mat(0x3f7030, { roughness: 0.8 }), fruit = mat(0xd23a22, { roughness: 0.4 });
            for (let k = 0; k < 4; k++) {
                const z = -D / 2 + 0.6 + k * 0.6, x = -(W / 2 - 0.45);
                cyl(g, 0.1, 0.08, 0.16, pot, x, 0.8, z, 10); cyl(g, 0.008, 0.008, 0.9, timber, x, 0.95, z, 4);
                for (let l = 0; l < 4; l++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), leaf); s.position.set(x + (rnd() - 0.5) * 0.12, 1.05 + l * 0.18, z + (rnd() - 0.5) * 0.12); s.scale.y = 0.8; g.add(s); }
                for (let l = 0; l < 5; l++) { const t = new THREE.Mesh(new THREE.SphereGeometry(0.035, 7, 5), fruit); t.position.set(x + (rnd() - 0.5) * 0.18, 1.0 + rnd() * 0.6, z + 0.08 + (rnd() - 0.5) * 0.12); g.add(t); }
            }
            box(g, 0.6, 0.05, 0.1, mat(0x8a8a82, { roughness: 0.6 }), 0.35, 0, 0);   // a stepping stone in at the door
        },
        appletree(g) {
            // an old apple tree: a short gnarled trunk, a round crown, apples on it and a few on the grass
            const bark = mat(0x5a4636, { roughness: 0.95 });
            const trunk = cyl(g, 0.11, 0.16, 1.5, bark, 0, 0, 0, 8); trunk.rotation.z = 0.06;
            for (let k = 0; k < 4; k++) { const a = k * 1.6, b = cyl(g, 0.05, 0.08, 0.9, bark, Math.cos(a) * 0.15, 1.3, Math.sin(a) * 0.15, 6); b.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); }
            const crown = [mat(0x3d6a2e, { roughness: 0.85 }), mat(0x4a7a35, { roughness: 0.85 }), mat(0x325a26, { roughness: 0.85 })], pts = [];
            for (let k = 0; k < 9; k++) {
                const a = rnd() * 6.3, r = 0.3 + rnd() * 0.55, p = new THREE.Vector3(Math.cos(a) * r, 2.1 + rnd() * 0.7, Math.sin(a) * r);
                const s = new THREE.Mesh(new THREE.SphereGeometry(0.45 + rnd() * 0.2, 9, 7), crown[k % 3]); s.position.copy(p); s.castShadow = true; g.add(s); pts.push(p);
            }
            const dummy = new THREE.Object3D();
            const apples = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 8, 6), mat(0xffffff, { roughness: 0.5 }), 70);
            const reds = [0xc8321e, 0xb52a1a, 0xd8572a, 0x9fb03a].map(c => new THREE.Color(c));
            for (let i = 0; i < apples.count; i++) {
                const fallen = i >= 62, p = pts[i % pts.length], d = new THREE.Vector3(rnd() - 0.5, rnd() - 0.6, rnd() - 0.5).normalize();
                if (fallen) { const a = rnd() * 6.3, r = 0.4 + rnd() * 0.8; dummy.position.set(Math.cos(a) * r, 0.045, Math.sin(a) * r); }
                else dummy.position.copy(p).addScaledVector(d, 0.5);
                dummy.updateMatrix(); apples.setMatrixAt(i, dummy.matrix); apples.setColorAt(i, reds[Math.floor(rnd() * reds.length)]);
            }
            g.add(apples);
        },
        sundial(g) {
            // a stone sundial on a baluster, its bronze gnomon pointing north
            cyl(g, 0.38, 0.42, 0.1, sandstone, 0, 0, 0, 8);
            cyl(g, 0.12, 0.17, 0.8, sandstone, 0, 0.1, 0, 8); cyl(g, 0.18, 0.12, 0.12, sandstone, 0, 0.9, 0, 8);
            cyl(g, 0.3, 0.3, 0.05, sandstone, 0, 1.02, 0, 16);
            const bronze = mat(0x8a6a32, { roughness: 0.4, metalness: 0.7 });
            cyl(g, 0.27, 0.27, 0.008, bronze, 0, 1.07, 0, 24);
            const gn = new THREE.Shape(); gn.moveTo(0, 0); gn.lineTo(0.24, 0); gn.lineTo(0, 0.17); gn.lineTo(0, 0);
            const gm = new THREE.Mesh(new THREE.ExtrudeGeometry(gn, { depth: 0.012, bevelEnabled: false }), bronze); gm.rotation.y = Math.PI / 2; gm.position.set(-0.006, 1.078, 0.12); gm.castShadow = true; g.add(gm);
            for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; box(g, 0.012, 0.004, 0.04, mat(0x3a2a14), Math.cos(a) * 0.22, 1.078, Math.sin(a) * 0.22).rotation.y = -a; }
        },
        meadow(g, t) {
            // a patch of long grass and wild flowers: poppies, cornflowers, ox-eye daisies
            const W = t.w ?? 1.6, D = t.d ?? 2, dummy = new THREE.Object3D();
            const ground = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat(0x5d7a3a, { roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.position.y = 0.006; g.add(ground);
            const blades = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.02, 0.4).translate(0, 0.2, 0), mat(0x7a9a45, { roughness: 0.9, side: THREE.DoubleSide }), 700);
            for (let i = 0; i < blades.count; i++) { dummy.position.set((rnd() - 0.5) * W, 0, (rnd() - 0.5) * D); dummy.rotation.set((rnd() - 0.5) * 0.5, rnd() * 6.3, (rnd() - 0.5) * 0.5); dummy.scale.set(1, 0.6 + rnd() * 0.8, 1); dummy.updateMatrix(); blades.setMatrixAt(i, dummy.matrix); }
            const kinds3 = [[0xd8261c, 0.05], [0x3a6ed8, 0.035], [0xf8f6ee, 0.04]];
            for (const [col, rad] of kinds3) {
                const heads = new THREE.InstancedMesh(new THREE.CylinderGeometry(rad, rad * 0.6, 0.02, 7), mat(col, { roughness: 0.7, emissive: col, emissiveIntensity: 0.12 }), 60);
                for (let i = 0; i < heads.count; i++) { dummy.position.set((rnd() - 0.5) * (W - 0.1), 0.35 + rnd() * 0.3, (rnd() - 0.5) * (D - 0.1)); dummy.rotation.set((rnd() - 0.5) * 0.4, 0, (rnd() - 0.5) * 0.4); dummy.scale.setScalar(1); dummy.updateMatrix(); heads.setMatrixAt(i, dummy.matrix); }
                g.add(heads);
            }
            g.add(blades);
        },
        beehive(g, t) {
            // a WBC beehive: white lifts tapering up to a pitched roof, on legs, and a few bees about it
            const white = mat(0xf2efe6, { roughness: 0.6 });
            for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.05, 0.3, 0.05, white, sx * 0.22, 0, sz * 0.22);
            box(g, 0.6, 0.05, 0.6, white, 0, 0.3, 0);
            box(g, 0.5, 0.05, 0.08, white, 0, 0.32, 0.33);   // the landing board
            for (let k = 0; k < 3; k++) box(g, 0.58 - k * 0.02, 0.2, 0.58 - k * 0.02, white, 0, 0.35 + k * 0.21, 0);
            const roof = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.22, 4), white); roof.rotation.y = Math.PI / 4; roof.position.y = 1.1; roof.castShadow = true; g.add(roof);
            box(g, 0.14, 0.015, 0.02, mat(0x222222), 0, 0.37, 0.3);   // the entrance
            // the bees: a few hover at the entrance; the rest fly out to the flowers (t.visits, in the garden's own
            // coordinates), forage there a while and come home. Moved in animate(), so never merged.
            const swarm = new THREE.Group(); swarm.userData.live = true; g.add(swarm);
            // drawn larger than life, as in a picture book, or they would be lost at this distance
            const bee = new THREE.SphereGeometry(0.045, 8, 6), beeM = mat(0xe8b020, { emissive: 0xffc020, emissiveIntensity: 0.8, roughness: 0.5 });
            const ry = t.ry ?? 0, home = new THREE.Vector3(0, 0.42, 0.42);
            const local = ([x, z]) => new THREE.Vector3(x - (t.x ?? 0), 0, z - (t.z ?? 0)).applyAxisAngle(new THREE.Vector3(0, 1, 0), -ry);
            const visits = (t.visits ?? []).map(local);
            for (let k = 0; k < 10; k++) {
                const b = new THREE.Mesh(bee, beeM); swarm.add(b);
                b.scale.set(1, 1, 1.7);   // long along z, the way lookAt points it
                const target = visits.length && k >= 3 ? visits[k % visits.length].clone().add(new THREE.Vector3(0, 0.45, 0)) : null;
                bees.push({ mesh: b, home, target, period: 16 + rnd() * 10, phase: rnd(), seed: rnd() * 100, last: new THREE.Vector3() });
            }
        },
        daisies(g, t) {
            // daisies in the lawn, scattered over the patches given as [x0, z0, x1, z1]
            const n = t.n ?? 160, dummy = new THREE.Object3D();
            const petalsM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.022, 0.022, 0.006, 8), mat(0xfbfaf4, { roughness: 0.8, emissive: 0x262626, emissiveIntensity: 0.4 }), n);
            const eyes = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.01, 6), mat(0xf0c030), n);
            const patches = t.patches ?? [[-1, -1, 1, 1]];
            for (let i = 0; i < n; i++) {
                const [x0, z0, x1, z1] = patches[i % patches.length];
                dummy.position.set(x0 + rnd() * (x1 - x0), 0.03, z0 + rnd() * (z1 - z0)); dummy.rotation.set(0, 0, 0); dummy.updateMatrix();
                petalsM.setMatrixAt(i, dummy.matrix); dummy.position.y += 0.005; dummy.updateMatrix(); eyes.setMatrixAt(i, dummy.matrix);
            }
            g.add(petalsM, eyes);
        }
    };
    const jerrys = [], bees = [], portals = [];
    // where a bee is at time s (seconds): out to its flowers and home again, weaving as it goes
    const smooth = u => u * u * (3 - 2 * u);
    function beeAt(b, s, out) {
        const w = s * 2.3 + b.seed;
        const wobble = (r, y) => out.add(new THREE.Vector3(Math.sin(w) * r + Math.sin(w * 2.7) * r * 0.4, Math.sin(w * 1.9) * y, Math.cos(w * 1.3) * r));
        if (!b.target) { out.copy(b.home); return wobble(0.25, 0.12); }   // a guard bee, hovering at the entrance
        const u = (s / b.period + b.phase) % 1;
        if (u < 0.15) out.lerpVectors(b.home, b.target, smooth(u / 0.15)).setY(out.y + Math.sin(u / 0.15 * Math.PI) * 0.6);
        else if (u < 0.6) out.copy(b.target);
        else if (u < 0.75) out.lerpVectors(b.target, b.home, smooth((u - 0.6) / 0.15)).setY(out.y + Math.sin((u - 0.6) / 0.15 * Math.PI) * 0.6);
        else out.copy(b.home);
        return u >= 0.15 && u < 0.6 ? wobble(0.35, 0.15) : wobble(0.1, 0.06);
    }

    // ---- the garden: a walled garden open to the sky, a wing of its own off the mill (rooms.json "outdoor"). A high
    // brick wall on the left with ivy over it, a low wall at the far end so it can be seen into, a box hedge along the
    // open side, a lawn, and York stone paths that cross at the pool. ----
    const grass = canvasTex(256, 256, (c, w, h) => {
        c.fillStyle = '#4c6a33'; c.fillRect(0, 0, w, h);
        for (let k = 0; k < 5000; k++) { c.fillStyle = `hsl(${82 + rnd() * 28}, ${32 + rnd() * 22}%, ${20 + rnd() * 20}%)`; c.fillRect(rnd() * w, rnd() * h, 1.5, 3 + rnd() * 5); }
    });
    const paving = canvasTex(256, 256, (c, w, h) => {
        c.fillStyle = '#8f8574'; c.fillRect(0, 0, w, h);
        for (let r = 0; r < 4; r++) for (let k = -1; k < 3; k++) { c.fillStyle = `hsl(38, ${10 + rnd() * 8}%, ${55 + rnd() * 12}%)`; c.fillRect(k * 96 + (r % 2) * 48 + 3, r * 64 + 3, 90, 58); }
    });
    function garden(g, def) {
        const bounds = roomBounds(def), { x1, z1 } = bounds, W = x1 - X0, D = z1 - Z0, px = def.path ?? X0 + W / 2, cz = def.cross ?? Z0 + D * 0.6;
        box(g, W + T + 0.27, 0.3, D + 0.5, 0x262320, (X0 + x1 - T) / 2, -0.55, (Z0 + z1) / 2);
        box(g, W + T + 0.27, 0.25, D + 0.02, 0x332d27, (X0 + x1 - T) / 2, -0.25, (Z0 + z1) / 2);
        const lawn = new THREE.Mesh(new THREE.PlaneGeometry(W, D), floorMat(grass, W, D, 2));
        lawn.rotation.x = -Math.PI / 2; lawn.position.set((X0 + x1) / 2, 0.001, (Z0 + z1) / 2); lawn.receiveShadow = true; g.add(lawn);
        const stone = floorMat(paving, 1.2, D, 1.5);
        box(g, 1.2, 0.03, D, stone, px, 0, (Z0 + z1) / 2);
        box(g, W, 0.03, 1.2, floorMat(paving, W, 1.2, 1.5), (X0 + x1) / 2, 0.002, cz);
        // the left wall, high enough for the potting bench, and the far wall, low
        const left = new THREE.Group(); left.rotation.y = Math.PI / 2; left.position.set(X0 - T, 0, z1); g.add(left);
        wall(left, D, 1.7, [], redBrick);
        box(g, T + 0.12, 0.1, D, sandstone, X0 - T / 2, 1.7, (Z0 + z1) / 2);
        const far = new THREE.Group(); far.rotation.y = Math.PI; far.position.set(x1, 0, z1 + T); g.add(far);
        wall(far, W + T, 0.9, [], redBrick);
        box(g, W + T, 0.1, T + 0.12, sandstone, (X0 + x1 - T) / 2, 0.9, z1 + T / 2);
        // ivy over the left wall, thickest towards the far end
        const ivy = [mat(0x2f5a2a, { roughness: 0.85 }), mat(0x3d6b30, { roughness: 0.85 }), mat(0x24481f, { roughness: 0.85 })];
        for (let k = 0; k < 70; k++) {
            const z = z1 - Math.pow(rnd(), 1.6) * D, y = 0.1 + rnd() * 1.75;
            const s = new THREE.Mesh(new THREE.SphereGeometry(0.12 + rnd() * 0.14, 7, 5), ivy[k % 3]);
            s.scale.set(0.35, 1, 1.2); s.position.set(X0 + 0.02, y, z); g.add(s);
        }
        // a clipped box hedge along the open side, with a gap where the cross path comes in from the mill's front door
        const hedge = mat(0x2e5228, { roughness: 0.9 });
        for (const [a, b] of [[Z0 + 0.1, cz - 0.8], [cz + 0.8, z1 - 0.1]]) {
            box(g, 0.45, 0.62, b - a, hedge, x1 - 0.25, 0, (a + b) / 2);
            for (let z = a + 0.15; z < b; z += 0.3) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.17, 7, 5), hedge); s.scale.set(1.3, 0.5, 1); s.position.set(x1 - 0.25 + (rnd() - 0.5) * 0.05, 0.62, z); g.add(s); }
        }
        // an iron lantern on the wall, lit at dusk
        box(g, 0.14, 0.26, 0.14, iron, X0 + 0.1, 1.95, Z0 + 1.2);
        const glow = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, 0.09), mat(0xfff0d0, { emissive: 0xffc98a, emissiveIntensity: 1.5 })); glow.position.set(X0 + 0.1, 2.08, Z0 + 1.2); g.add(glow);
        const L = new THREE.PointLight(0xffc98a, 4, 7, 1.5); L.position.set(X0 + 0.5, 2.1, Z0 + 1.4); g.add(L);
        return bounds;
    }

    // ---- the storeys and their rooms ----
    const storeyOf = Object.fromEntries(floors.map(f => [f.id, f.storey]));
    const top = Math.max(...floors.map(f => f.storey));
    const rooms = {};
    for (const def of list) {
        const storey = storeyOf[def.floor], wide = def.wide ?? 1, X1 = roomX1(wide), W = X1 - X0;
        const g = new THREE.Group();
        // a room stands in its bay; an outdoor one (the garden) may be placed anywhere on its storey with "at": [x, z]
        g.userData.home = new THREE.Vector3(...roomHome(def, storey));
        g.position.copy(g.userData.home);
        parent.add(g);
        let bounds, lamps = [];
        if (def.outdoor) bounds = garden(g, def);
        else {
            const vaulted = !!def.vaulted, wallMat = vaulted ? greyBrick : redBrick;
            const h = storey === top ? ROOM_H + 0.9 : ROOM_H;   // the top storey's walls rise into a parapet

            // the tray it stands on, stepped like a plinth, so a storey's trays read as one
            box(g, W + 0.25 + 0.02, 0.3, Z1 - Z0 + T + 0.5, 0x262320, (X0 + X1 - T) / 2, -0.55, (Z0 + Z1 - T) / 2);
            box(g, W + 0.25 + 0.02, 0.25, Z1 - Z0 + T, 0x332d27, (X0 + X1 - T) / 2, -0.25, (Z0 + Z1 - T) / 2);
            const f = new THREE.Mesh(new THREE.PlaneGeometry(W, Z1 - Z0), vaulted ? floorMat(flags, W, 6, 4) : floorMat(boards, W, 6, 2));
            f.rotation.x = -Math.PI / 2; f.position.set((X0 + X1) / 2, 0.001, 0); f.receiveShadow = true; g.add(f);

            // the back wall, and the left wall where the room is at the building's left end
            const back = new THREE.Group(); back.position.set(X0 - T, 0, Z0 - T); g.add(back);
            wall(back, W + T, h, (def.windows?.back ?? []).map(x => x + T), wallMat);
            if (def.bay === 0) {
                const left = new THREE.Group(); left.rotation.y = Math.PI / 2; left.position.set(X0 - T, 0, Z1); g.add(left);
                wall(left, Z1 - Z0, h, (def.windows?.left ?? []), wallMat, def.doors?.left ?? []);
            }
            if (storey === top) {   // the parapet's sandstone coping
                box(g, W + T + 0.1, 0.12, T + 0.14, sandstone, (X0 + X1 - T) / 2, h, Z0 - T / 2);
                if (def.bay === 0) box(g, T + 0.14, 0.12, Z1 - Z0 + T, sandstone, X0 - T / 2, h, (Z0 + Z1 - T) / 2);
            }
            // a sandstone string course along the walls at the top of each storey below the parapet
            else box(g, W + T, 0.14, 0.06, sandstone, (X0 + X1 - T) / 2, ROOM_H - 0.14, Z0 + 0.03);

            if (vaulted) {
                // the vaults, shown where they spring from the back wall: brick arches between piers
                const span = 2.7, n = Math.round(W / span), arch = mat(ARCH_BLUE, { roughness: 0.95 });
                const glow = mat(0x000000, { emissive: ARCH_GLOW, emissiveIntensity: 1 });   // glow alone, so the lamps do not wash it pale
                // a ring of the vault, with thin glowing tubes along its inner and outer edges
                const vaultRing = (r, place) => {
                    for (const [rad, tube, m] of [[r, 0.12, arch], [r + 0.12, 0.02, glow], [r - 0.12, 0.02, glow]]) {
                        const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, tube, 6, 20, Math.PI), m);
                        place(ring); g.add(ring);
                    }
                };
                for (let k = 0; k <= n; k++) {
                    const x = X0 + k * W / n;
                    box(g, 0.36, ROOM_H, 0.16, arch, x, 0, Z0 + 0.08);
                    for (const dx of [-0.18, 0.18]) box(g, 0.035, ROOM_H, 0.035, glow, x + dx, 0, Z0 + 0.16);
                }
                for (let k = 0; k < n; k++) {
                    const r = W / n / 2 - 0.18;
                    vaultRing(r, ring => ring.position.set(X0 + (k + 0.5) * W / n, ROOM_H - 0.15 - r, Z0 + 0.1));
                }
                if (def.bay === 0) for (let k = 0; k < 3; k++) {
                    // no vault rib where a door goes through the left wall (its own arch stands there instead)
                    if ((def.doors?.left ?? []).some(d => Math.abs((Z1 - d.at) - (Z0 + 1 + k * 2)) < 1.2)) continue;
                    const r = 0.9;
                    vaultRing(r, ring => { ring.rotation.y = Math.PI / 2; ring.position.set(X0 + 0.1, ROOM_H - 0.15 - r, Z0 + 1 + k * 2); });
                }
            }

            // the cast-iron columns and the timber beam they carry; the vaulted basement goes without, its vaults carrying
            // the floor above, so nothing stands across the view when walking about it (T-018)
            const cols = vaulted ? 0 : Math.max(2, Math.round(W / 4));
            for (let k = 1; k <= cols; k++) {
                const x = X0 + k * W / (cols + 1);
                box(g, 0.3, 0.1, 0.3, iron, x, 0, BEAM_Z);
                cyl(g, 0.08, 0.1, ROOM_H - 0.57, iron, x, 0.1, BEAM_Z, 12);
                box(g, 0.32, 0.15, 0.32, iron, x, ROOM_H - 0.47, BEAM_Z);
            }
            if (!vaulted) box(g, W, 0.32, 0.26, darkTimber, (X0 + X1) / 2, ROOM_H - 0.32, BEAM_Z);
            // enamel pendant lamps hanging from the beam (from the vault where there is none), and the room's warm light
            for (let k = 0; k < (wide > 1 ? 4 : 2); k++) {
                const x = X0 + (k + 0.5) * W / (wide > 1 ? 4 : 2) + 0.4;
                cyl(g, 0.006, 0.006, vaulted ? 1.02 : 0.7, iron, x, ROOM_H - 1.02, BEAM_Z, 6);
                const shade = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.22, 20, 1, true), mat(0x2f4a3a, { roughness: 0.4, metalness: 0.3, side: THREE.DoubleSide }));
                shade.position.set(x, ROOM_H - 1.1, BEAM_Z); g.add(shade);
                const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), mat(0xfff0d0, { emissive: 0xffc98a, emissiveIntensity: 1.6 }));
                bulb.position.set(x, ROOM_H - 1.22, BEAM_Z); g.add(bulb);
                const L = new THREE.PointLight(0xffc98a, vaulted ? 9 : 7, 9, 1.4); L.position.set(x, ROOM_H - 1.35, BEAM_Z + 0.4); g.add(L);
                lamps.push(L);
            }
            bounds = roomBounds(def);
        }

        // the things in the room
        const things = [];
        for (const t of def.things ?? []) {
            const tg = new THREE.Group();
            const at = thingPlace(t);
            tg.position.set(at.x, 0, at.z); tg.rotation.y = at.ry;
            g.add(tg);
            (kinds[t.kind] ?? kinds.cabinet)(tg, t);
            things.push({ def: t, group: tg });
        }
        rooms[def.id] = { id: def.id, def, group: g, storey, bay: def.bay, wide, X1, bounds, things, lamps };
    }

    // ---- the chimney stack: the mill's landmark, at the back on the right, standing through every storey ----
    const chimney = new THREE.Group(); parent.add(chimney);
    chimney.userData.home = new THREE.Vector3(BAY + 1.0, 0, -4.2);
    chimney.position.copy(chimney.userData.home);
    {
        const bottom = storeyY(Math.min(...floors.map(f => f.storey))) - 0.8, height = storeyY(top) + ROOM_H + 9 - bottom;
        const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.1, height, 4, 1), redBrick);
        stack.rotation.y = Math.PI / 4; stack.position.y = bottom + height / 2; stack.castShadow = true; chimney.add(stack);
        box(chimney, 1.75, 0.5, 1.75, sandstone, 0, bottom + height - 0.3, 0);
        box(chimney, 1.5, 0.35, 1.5, redBrick, 0, bottom + height + 0.2, 0);
    }

    // ---- making it cheap to draw: each room's still parts merged into one mesh per material, keeping its strongest
    // lights. A thing's box to point at is measured first, from the parts before they merge. ----
    for (const r of Object.values(rooms)) {
        r.group.updateMatrixWorld(true);
        const inv = r.group.matrixWorld.clone().invert();
        for (const th of r.things) th.box = new THREE.Box3().setFromObject(th.group.userData.hitFrom ?? th.group).applyMatrix4(inv);   // hitFrom: the part to point at (a doorway's frame, not the space beyond)
        mergeStill(r.group);
        keepLights(r.group, r.wide > 1 ? 3 : 2);
        // the boxes to point at, invisible, moving with the room
        for (const [i, th] of r.things.entries()) {
            if (th.def.decor) continue;
            const size = th.box.getSize(new THREE.Vector3()), c = th.box.getCenter(new THREE.Vector3());
            const hit = new THREE.Mesh(new THREE.BoxGeometry(size.x + 0.1, size.y + 0.1, size.z + 0.1), new THREE.MeshBasicMaterial({ visible: false }));
            hit.position.copy(c); hit.userData = { room: r.id, thing: i };
            r.group.add(hit); th.hit = hit;
        }
    }

    // ---- parting round one room: the storeys above lift away, the ones below sink, the bays either side slide off,
    // and the chimney rises out of the way, so the room is left standing alone ----
    function part(id, k) {
        const at = rooms[id];
        for (const r of Object.values(rooms)) {
            const [dx, dy, dz] = partOffset(r, at, k);
            r.group.position.copy(r.group.userData.home).add(new THREE.Vector3(dx, dy, dz));
        }
        chimney.position.copy(chimney.userData.home);
        chimney.position.y += chimneyLift(at, k);
    }
    // the middle of a room, in the building's own coordinates
    const centre = id => new THREE.Vector3(...roomCentre(rooms[id].group.userData.home, rooms[id].bounds));
    // draw the live screens again now (after live.top has changed)
    const redraw = () => { for (const s of liveScreens) { const c = s.tex.userData.canvas; s.draw(c.getContext('2d'), c.width, c.height); s.tex.needsUpdate = true; } };
    let lastMinute = -1;
    function animate(now) {
        const d = new Date(), m = d.getHours() * 60 + d.getMinutes();
        for (const c of clocks) {
            c.minute.rotation.z = -(d.getMinutes() + d.getSeconds() / 60) / 60 * Math.PI * 2;
            c.hour.rotation.z = -((d.getHours() % 12) + d.getMinutes() / 60) / 12 * Math.PI * 2;
        }
        if (m !== lastMinute) {   // the monitoring wall's clock and the date cards, once a minute
            lastMinute = m;
            redraw();
        }
        for (const o of jerrys) o.position.y = 0.95 + Math.sin(now / 900) * 0.04;
        for (const b of bees) {   // each bee faces the way it is flying
            b.last.copy(b.mesh.position);
            beeAt(b, now / 1000, b.mesh.position);
            if (b.mesh.position.distanceToSquared(b.last) > 1e-8) b.mesh.lookAt(b.mesh.parent.localToWorld(b.last.clone()).multiplyScalar(-1).add(b.mesh.parent.localToWorld(b.mesh.position.clone()).multiplyScalar(2)));
        }
    }
    // the bees at their picture-book size from afar, and nearer life size when you sit among them
    const beeScale = s => { for (const b of bees) b.mesh.scale.set(s, s, s * 1.7); };
    return { rooms, part, centre, animate, redraw, beeScale, portals, chimney };
}

// Copied from the House project's public/js/house-model.js on 28 October 2026.
// one mesh per material for every still mesh in a group (those marked userData.live, and anything beneath them, are
// left alone), their shapes baked into the group's own space so the group can still move as a whole
function mergeStill(group) {
    group.updateMatrixWorld(true);
    const toGroup = new THREE.Matrix4().copy(group.matrixWorld).invert();
    const buckets = new Map();
    const walk = (o, live) => {
        live = live || o.userData.live;
        if (!live && o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material) && o.geometry.attributes.position && o.visible) {
            const b = buckets.get(o.material) ?? []; b.push(o); buckets.set(o.material, b);
        }
        for (const c of o.children) walk(c, live);
    };
    walk(group, false);
    const m = new THREE.Matrix4(), nm = new THREE.Matrix3();
    for (const [material, meshes] of buckets) {
        if (meshes.length < 2) continue;
        let count = 0;
        const parts = meshes.map(o => { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry; count += g.attributes.position.count; return { o, g }; });
        const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), uv = new Float32Array(count * 2);
        let at = 0, shadow = false, receive = false;
        for (const { o, g } of parts) {
            m.multiplyMatrices(toGroup, o.matrixWorld); nm.getNormalMatrix(m);
            const p = g.attributes.position, n = g.attributes.normal, t = g.attributes.uv, v = new THREE.Vector3();
            for (let i = 0; i < p.count; i++, at++) {
                v.fromBufferAttribute(p, i).applyMatrix4(m); pos.set([v.x, v.y, v.z], at * 3);
                if (n) { v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); nor.set([v.x, v.y, v.z], at * 3); }
                if (t) uv.set([t.getX(i), t.getY(i)], at * 2);
            }
            shadow ||= o.castShadow; receive ||= o.receiveShadow;
            if (g !== o.geometry) g.dispose();
            o.parent.remove(o);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
        geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
        geo.computeBoundingSphere();
        const merged = new THREE.Mesh(geo, material);
        merged.castShadow = shadow; merged.receiveShadow = receive;
        group.add(merged);
    }
}
// Copied from the House project's public/js/house-model.js on 28 October 2026.
// a room's lights, strongest first; the rest are switched off (every light is worked out for every pixel)
function keepLights(group, keep) {
    const lights = [];
    group.traverse(o => { if (o.isPointLight || o.isSpotLight) lights.push(o); });
    lights.sort((a, b) => b.intensity * (b.distance || 10) - a.intensity * (a.distance || 10));
    lights.slice(keep).forEach(l => { l.visible = false; });
}
