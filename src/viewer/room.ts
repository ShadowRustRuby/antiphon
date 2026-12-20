// The music room, as the watcher sees it: a room of the house standing open-topped beside the garden, so that the
// two beings can be watched inside it, and its things drawn as what they are (a door, a hearth, a lamp, a turntable,
// a piano), each changing when a word wakes or stills it. Drawn here from nothing: the House's own model is not
// copied yet (src/scenery/NOTE.md).

import * as THREE from 'three';
import { PLACES, type Thing } from '../world';

const wood = (colour: number, rough = 0.6): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ color: colour, roughness: rough, metalness: 0.05 });
const box = (w: number, h: number, d: number, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    return m;
};

//==== the room itself

/** the room's shell, its middle at the group's origin: a boarded floor, a rug, and low walls with a gap where the door is (west) */
export function musicRoom(step: number): THREE.Group {
    const g = new THREE.Group();
    const [w, d, h, t] = [PLACES.music.wide * step, PLACES.music.long * step, 0.8, 0.12];
    const wall = new THREE.MeshStandardMaterial({ color: 0x8a3b34, roughness: 0.85 });
    const floor = box(w, 0.06, d, wood(0x6b4a2c, 0.5), 0, 0.03, 0);
    floor.receiveShadow = true;
    const rug = box(w * 0.5, 0.012, d * 0.5, new THREE.MeshStandardMaterial({ color: 0x1f4d4a, roughness: 0.95 }), 0, 0.066, 0);
    const border = box(w * 0.5 + 0.16, 0.008, d * 0.5 + 0.16, new THREE.MeshStandardMaterial({ color: 0xc9a25a, roughness: 0.9 }), 0, 0.064, 0);
    const gap = 1.1;
    g.add(floor, border, rug,
        box(w + t * 2, h, t, wall, 0, h / 2, -d / 2 - t / 2), box(w + t * 2, h, t, wall, 0, h / 2, d / 2 + t / 2), box(t, h, d, wall, w / 2 + t / 2, h / 2, 0),
        box(t, h, (d - gap) / 2, wall, -w / 2 - t / 2, h / 2, -(d + gap) / 4), box(t, h, (d - gap) / 2, wall, -w / 2 - t / 2, h / 2, (d + gap) / 4));
    return g;
}

//==== its things

function door(): THREE.Group {
    const g = new THREE.Group();
    const frame = new THREE.MeshStandardMaterial({ color: 0xc7743c, metalness: 0.7, roughness: 0.35, emissive: 0xc7743c, emissiveIntensity: 0.25 });
    g.add(box(0.08, 1.5, 0.08, frame, 0, 0.75, -0.45), box(0.08, 1.5, 0.08, frame, 0, 0.75, 0.45), box(0.08, 0.08, 0.98, frame, 0, 1.5, 0));
    const veil = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 1.42), new THREE.MeshBasicMaterial({ color: 0xffe2b0, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
    veil.rotation.y = Math.PI / 2;
    veil.position.y = 0.75;
    g.add(veil);
    return g;
}

function hearth(burning: boolean): THREE.Group {
    const g = new THREE.Group();
    const stone = new THREE.MeshStandardMaterial({ color: 0x8d8a82, roughness: 0.9 });
    g.add(box(0.4, 1.0, 0.3, stone, 0.1, 0.5, -0.65), box(0.4, 1.0, 0.3, stone, 0.1, 0.5, 0.65), box(0.46, 0.3, 1.6, stone, 0.1, 1.15, 0), box(0.5, 0.06, 1.3, stone, -0.05, 0.09, 0));
    g.add(box(0.1, 0.9, 1.0, new THREE.MeshStandardMaterial({ color: 0x14110f, roughness: 1 }), 0.25, 0.55, 0));
    const log = new THREE.MeshStandardMaterial({ color: 0x3a2414, roughness: 0.8, emissive: 0xff5a1a, emissiveIntensity: burning ? 1.2 : 0 });
    for (const dz of [-0.14, 0.14]) {
        const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 10), log);
        l.rotation.x = Math.PI / 2;
        l.position.set(0, 0.2, dz * 0.4);
        l.rotation.y = dz * 3;
        g.add(l);
    }
    if (burning) {
        const flame = new THREE.MeshBasicMaterial({ color: 0xffa23a, transparent: true, opacity: 0.9 });
        for (const [dz, tall] of [[-0.18, 0.4], [0, 0.6], [0.17, 0.45]] as const) {
            const f = new THREE.Mesh(new THREE.ConeGeometry(0.11, tall, 8), flame);
            f.position.set(0, 0.26 + tall / 2, dz);
            g.add(f);
        }
        const light = new THREE.PointLight(0xff7a2a, 9, 7, 1.4);
        light.position.set(-0.4, 0.6, 0);
        g.add(light);
    }
    return g;
}

function lamp(lit: boolean): THREE.Group {
    const g = new THREE.Group();
    g.add(box(0.5, 0.05, 0.5, wood(0x4a2f1b), 0, 0.6, 0));
    for (const [x, z] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]] as const) g.add(box(0.04, 0.6, 0.04, wood(0x4a2f1b), x, 0.3, z));
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.1, 16), new THREE.MeshStandardMaterial({ color: 0xb08a4a, metalness: 0.8, roughness: 0.3 }));
    base.position.y = 0.68;
    const glass = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.22, 6, 16), new THREE.MeshStandardMaterial({ color: lit ? 0xd9b6ff : 0x2a2433, emissive: 0xb98cff, emissiveIntensity: lit ? 2.6 : 0, roughness: 0.2, transparent: true, opacity: lit ? 0.95 : 0.7 }));
    glass.position.y = 0.92;
    g.add(base, glass);
    if (lit) {
        const light = new THREE.PointLight(0xc9a6ff, 7, 6, 1.4);
        light.position.y = 1.0;
        g.add(light);
    }
    return g;
}

function turntable(playing: boolean): THREE.Group {
    const g = new THREE.Group();
    g.add(box(0.7, 0.62, 0.5, wood(0x5a3a22), 0, 0.31, 0), box(0.6, 0.06, 0.44, wood(0xe9e2d0, 0.4), 0, 0.65, 0));
    const record = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.012, 32), new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.3, emissive: 0xffd27a, emissiveIntensity: playing ? 0.5 : 0 }));
    record.position.set(-0.06, 0.69, 0);
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.014, 20), new THREE.MeshStandardMaterial({ color: 0xc94a3a }));
    label.position.copy(record.position);
    g.add(record, label);
    if (playing) {
        // the tune in the air: a rising curl of small gold notes
        const note = new THREE.MeshBasicMaterial({ color: 0xffe08a });
        for (let k = 0; k < 7; k++) {
            const n = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), note);
            n.position.set(-0.06 + 0.22 * Math.cos(k * 1.1), 0.85 + k * 0.13, 0.22 * Math.sin(k * 1.1));
            g.add(n);
        }
    }
    return g;
}

function piano(): THREE.Group {
    const g = new THREE.Group();
    const black = new THREE.MeshStandardMaterial({ color: 0x18140f, roughness: 0.25, metalness: 0.1 });
    g.add(box(1.5, 1.15, 0.35, black, 0, 0.58, 0.2), box(1.5, 0.08, 0.3, black, 0, 0.72, -0.1), box(1.4, 0.03, 0.2, new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.4 }), 0, 0.775, -0.12));
    for (let k = 0; k < 12; k++) g.add(box(0.045, 0.02, 0.12, black, -0.62 + k * 0.113, 0.795, -0.08));
    g.add(box(0.5, 0.06, 0.3, wood(0x4a2f1b), 0, 0.42, -0.55), box(0.06, 0.4, 0.06, black, -0.68, 0.36, -0.2), box(0.06, 0.4, 0.06, black, 0.68, 0.36, -0.2));
    return g;
}

/** a picture's own painting, made here from nothing: the two beings, the garden from above, or a bee */
function painted(shows: string): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [320, 230];
    const g = canvas.getContext('2d');
    if (!g) return new THREE.CanvasTexture(canvas);
    const glow = (x: number, y: number, r: number, colour: string): void => {
        const fill = g.createRadialGradient(x, y, 0, x, y, r);
        fill.addColorStop(0, '#ffffff');
        fill.addColorStop(0.25, colour);
        fill.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = fill;
        g.fillRect(x - r, y - r, r * 2, r * 2);
    };
    if (shows === 'beings') {
        g.fillStyle = '#2a1d1a'; g.fillRect(0, 0, 320, 230);
        g.fillStyle = '#18140f'; g.fillRect(70, 60, 180, 80);
        g.fillStyle = '#f4efe2'; g.fillRect(80, 128, 160, 10);
        g.fillStyle = '#5a3a22'; g.fillRect(0, 170, 320, 60);
        glow(115, 150, 62, '#ffc861');
        glow(205, 150, 62, '#7db8ff');
    } else if (shows === 'garden') {
        g.fillStyle = '#2d5a2a'; g.fillRect(0, 0, 320, 230);
        g.fillStyle = '#6ea35a'; g.fillRect(14, 14, 292, 202);
        g.fillStyle = '#3f8f96'; g.beginPath(); g.ellipse(110, 150, 34, 22, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#2f6b33'; for (const [x, y, r] of [[80, 70, 24], [200, 95, 28]] as const) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = '#e6dcc0'; g.fillRect(238, 40, 44, 30);
        g.fillStyle = '#d9b25a'; g.beginPath(); g.arc(250, 150, 12, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ffe9a8'; for (let k = 0; k < 6; k++) { g.fillRect(18, 28 + k * 34, 5, 5); g.fillRect(297, 28 + k * 34, 5, 5); }
        g.fillStyle = '#b5652f'; g.fillRect(300, 180, 8, 26);
    } else {
        g.fillStyle = '#efe6d2'; g.fillRect(0, 0, 320, 230);
        g.fillStyle = 'rgba(190, 215, 235, 0.75)';
        for (const [x, turn] of [[128, -0.5], [192, 0.5]] as const) { g.beginPath(); g.ellipse(x, 78, 26, 52, turn, 0, Math.PI * 2); g.fill(); }
        g.save();
        g.beginPath(); g.ellipse(160, 132, 48, 62, 0, 0, Math.PI * 2); g.clip();
        for (let k = 0; k < 7; k++) { g.fillStyle = k % 2 ? '#1c1712' : '#e2a82c'; g.fillRect(100, 70 + k * 18, 120, 18); }
        g.restore();
        g.fillStyle = '#1c1712'; g.beginPath(); g.arc(160, 62, 20, 0, Math.PI * 2); g.fill();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

/** a framed picture, hung against the wall it stands by and facing into the room */
function picture(shows: string): THREE.Group {
    const g = new THREE.Group();
    const frame = box(0.78, 0.58, 0.05, wood(0x7a5a2a, 0.45), 0, 0.5, 0.05);
    const canvas = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.46), new THREE.MeshBasicMaterial({ map: painted(shows) }));
    canvas.position.set(0, 0.5, 0.02);
    canvas.rotation.y = Math.PI;
    g.add(frame, canvas);
    return g;
}

/** a thing of the house drawn as what it is now, or nothing if it is not a thing of the house */
export function furniture(thing: Thing): THREE.Group | undefined {
    switch (thing.kind) {
        case 'door': return door();
        case 'hearth': return hearth(false);
        case 'fire': return hearth(true);
        case 'glass': return lamp(false);
        case 'lamp': return lamp(true);
        case 'turntable': return turntable(false);
        case 'music': return turntable(true);
        case 'piano': return piano();
        case 'picture': return picture(thing.shows ?? 'bee');
        default: return undefined;
    }
}
