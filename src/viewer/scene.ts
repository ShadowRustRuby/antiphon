// What the watcher sees: the Workplace's walled garden (copied scenery, src/scenery), the garden's things as small
// tokens on the lawn, and the two beings as glowing lights. A step of the beings' world is three eighths of a metre of
// the garden. Nothing drawn here is shown to the beings: they are given words (world.ts, sightOf).
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import plan from '../scenery/garden.json';
import { X0, Z0 } from '../scenery/workplace-logic.js';
import { buildMill } from '../scenery/workplace-model.js';
import { dominant } from '../nature';
import type { VoiceName } from '../voice';
import { bloatOf, GARDEN, GLOW, PLACES, placeOf, type BeingId, type Lamp, type Place, type Thing, type World } from '../world';
import { furniture, musicRoom } from './room';

/** the garden's size in metres (its entry in garden.json), and so a step's length */
const SIZE = { wide: 6, long: 18 } as const;
export const STEP = SIZE.wide / GARDEN.wide;
/** where a place in the beings' world is in the scene */
const inGarden = (x: number, z: number): THREE.Vector3 => new THREE.Vector3(X0 + SIZE.wide / 2 + x * STEP, 0, Z0 + SIZE.long / 2 + z * STEP);
/**
 * the music room's middle: east of the garden, clear of its wall, its door (the middle of its west wall) level with the
 * garden's door (world.ts, ROOM)
 */
const ROOM_AT = inGarden(GARDEN.wide / 2 + 3.2 + PLACES.music.wide / 2, -15.5);
export const toScene = (x: number, z: number, place: Place = 'garden'): THREE.Vector3 => (place === 'garden' ? inGarden(x, z) : new THREE.Vector3(ROOM_AT.x + x * STEP, 0.06, ROOM_AT.z + z * STEP));

const HUES: Readonly<Record<string, number>> = { amber: 0xf2a93b, rose: 0xe8718d, jade: 0x3fae7a, indigo: 0x4b5bd6, ivory: 0xf2ead8, copper: 0xc7743c, violet: 0x9a63d6, teal: 0x2aa7a7, white: 0xffffff, [GLOW.rest]: 0xf3eedc };
/** a colour from a being's word for it: the garden's own colours, any colour a browser knows, or else a pale grey */
export function hue(word: string): THREE.Color {
    const known = HUES[word];
    if (known !== undefined) return new THREE.Color(known);
    const plain = word.replace(/[^a-z]/g, '');
    return typeof CSS !== 'undefined' && plain && CSS.supports('color', plain) ? new THREE.Color().setStyle(plain) : new THREE.Color(0xcfcfcf);
}

//==== the stage

export interface Stage {
    readonly renderer: THREE.WebGLRenderer;
    readonly scene: THREE.Scene;
    readonly camera: THREE.PerspectiveCamera;
    readonly controls: OrbitControls;
    /** the garden's own moving things (its bees), moved on */
    tick(now: number): void;
    /** the shadows worked out once more (something that casts one has come or gone) */
    shadows(): void;
    /** the camera eased towards framing these places, keeping the way it is looking (called each time it is drawn) */
    frame(places: readonly THREE.Vector3[]): void;
}

export function stage(root: HTMLElement): Stage {
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    // drawn no finer than it need be: the first cut drew at twice the size, sixty times a second, with the shadows
    // worked out afresh each time, and Phil's machine struggled (6 December 2026)
    renderer.setPixelRatio(Math.min(1.25, window.devicePixelRatio));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    // the garden's shadows do not move: they are worked out once, and again only when asked (Stage.shadows)
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    root.append(renderer.domElement);
    const scene = new THREE.Scene();
    // early evening: the lights of the two beings should be seen
    scene.background = new THREE.Color(0x1d2733);
    scene.fog = new THREE.Fog(0x1d2733, 30, 70);
    scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x3a3326, 1.5));
    const sun = new THREE.DirectionalLight(0xffd9a8, 2.2);
    sun.position.set(-9, 9, 4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 40 });
    scene.add(sun);
    // only the garden is taken from the mill's model: the mill itself and its chimney are left in a holder, unshown
    const holder = new THREE.Group();
    const built = buildMill(holder, plan);
    const garden = built.rooms.garden?.group;
    if (garden) scene.add(garden);
    const room = musicRoom(STEP);
    room.position.copy(ROOM_AT);
    scene.add(room);
    const middle = toScene(0, 0);
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);
    camera.position.set(middle.x + 5, 8, middle.z + 2.5);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(middle.x, 0.6, middle.z);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 2;
    controls.maxDistance = 40;
    const fit = (): void => {
        camera.aspect = root.clientWidth / Math.max(1, root.clientHeight);
        camera.updateProjectionMatrix();
        renderer.setSize(root.clientWidth, root.clientHeight);
    };
    window.addEventListener('resize', fit);
    fit();
    const frame = (places: readonly THREE.Vector3[]): void => {
        if (places.length === 0) return;
        const middle = places.reduce((sum, p) => sum.add(p), new THREE.Vector3()).divideScalar(places.length).setY(0.5);
        const reach = Math.max(1.6, ...places.map((p) => p.distanceTo(middle)));
        // far enough back to hold them all, and no closer than a few steps
        const away = Math.min(18, Math.max(7.5, reach * 3.2));
        // looking down on them steeply enough to see over the hedges, the arch and the lavender
        const way = camera.position.clone().sub(controls.target).normalize();
        if (way.y < 0.72) way.setY(0.72).normalize();
        const from = way.multiplyScalar(away).add(middle);
        controls.target.lerp(middle, 0.08);
        camera.position.lerp(from, 0.08);
    };
    return { renderer, scene, camera, controls, tick: (now) => built.animate(now), shadows: () => { renderer.shadowMap.needsUpdate = true; }, frame };
}

//==== the things

const SHAPES: Readonly<Record<string, () => THREE.BufferGeometry>> = {
    lantern: () => new THREE.CylinderGeometry(0.07, 0.09, 0.2, 6),
    shell: () => new THREE.SphereGeometry(0.11, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    bell: () => new THREE.ConeGeometry(0.1, 0.18, 16, 1, true),
    fern: () => new THREE.ConeGeometry(0.11, 0.26, 5),
    stone: () => new THREE.DodecahedronGeometry(0.1),
    feather: () => new THREE.CapsuleGeometry(0.025, 0.24, 3, 8),
    pear: () => new THREE.SphereGeometry(0.09, 14, 10).scale(1, 1.3, 1),
    ribbon: () => new THREE.TorusKnotGeometry(0.07, 0.016, 48, 6),
    key: () => new THREE.TorusGeometry(0.06, 0.018, 8, 18),
    cup: () => new THREE.CylinderGeometry(0.09, 0.055, 0.14, 16, 1, true),
    moth: () => new THREE.OctahedronGeometry(0.1).scale(1.5, 0.25, 0.9),
    rose: () => new THREE.IcosahedronGeometry(0.1, 1),
};

/** a thing as a small token on a short stem, with a ring on the grass that shows when it is in play, and gold when true */
function token(thing: Thing): THREE.Group {
    const g = new THREE.Group();
    const colour = hue(thing.colour);
    const body = new THREE.Mesh((SHAPES[thing.kind] ?? (() => new THREE.BoxGeometry(0.14, 0.14, 0.14)))(), new THREE.MeshStandardMaterial({ color: colour, emissive: colour, emissiveIntensity: 0.25, roughness: 0.45, metalness: 0.2, side: THREE.DoubleSide, transparent: true }));
    body.position.y = 0.34;
    body.castShadow = true;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.26, 6), new THREE.MeshStandardMaterial({ color: 0x6a5a3a }));
    stem.position.y = 0.13;
    stem.name = 'stem';
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.012;
    ring.name = 'ring';
    g.add(body, stem, ring);
    g.position.copy(toScene(thing.x, thing.z));
    // larger than life: at their true size nothing done to them could be seen (Phil, 6 December 2026: "I am not
    // seeing the interaction of the runs in the environment")
    g.scale.setScalar(1.7);
    g.userData.body = body;
    return g;
}

/** each voice's colour, wherever a voice is shown: in its notes in flight, on the score, and in the lamps that answer to it */
export const VOICE_HUE: Readonly<Record<VoiceName, number>> = { dove: 0xc9b6ff, first: 0xffe08a, second: 0x9ff0d0 };

/** a sounding lamp: a slim post with a glass that is dark until its part of a voice is sung, then glows that voice's colour */
function lampPost(lamp: Lamp): THREE.Group {
    const g = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.5, 8), new THREE.MeshStandardMaterial({ color: 0x3b3a36, metalness: 0.6, roughness: 0.5 }));
    post.position.y = 0.25;
    // taller glass for the higher parts of a voice's reach, so the watcher can read the row
    const tall = 0.07 + 0.05 * lamp.low * 4;
    const glass = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, tall, 4, 10), new THREE.MeshStandardMaterial({ color: 0x20242a, emissive: VOICE_HUE[lamp.voice], emissiveIntensity: 0, roughness: 0.25, transparent: true, opacity: 0.9 }));
    glass.position.y = 0.56 + tall / 2;
    glass.name = 'glass';
    g.add(post, glass);
    g.position.copy(toScene(lamp.x, lamp.z));
    return g;
}

//==== the beings

export interface Light {
    readonly group: THREE.Group;
    glow(colour: THREE.Color, bright: number): void;
}

/** a few words that always face the watcher */
function tag(words: string, tint: number): THREE.Sprite {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const g = canvas.getContext('2d');
    if (g) {
        g.font = '34px Georgia, serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = `#${tint.toString(16).padStart(6, '0')}`;
        g.fillText(words, 128, 32);
    }
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false }));
    sprite.scale.set(1.1, 0.275, 1);
    return sprite;
}

function being(tint: number, name: string): Light {
    const group = new THREE.Group();
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.46, 24, 16), new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.22, depthWrite: false }));
    const lamp = new THREE.PointLight(tint, 2.5, 6, 1.6);
    // a band of its own, so the two can be told apart when both are pale; a faint shaft of light over it, so it can be
    // found from across the garden; and its name
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.012, 6, 40), new THREE.MeshBasicMaterial({ color: tint }));
    band.rotation.x = Math.PI / 2;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.05, 2.6, 10, 1, true), new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide }));
    shaft.position.y = 1.5;
    const named = tag(name, tint);
    named.position.y = 0.75;
    // a being is never hidden by the garden: it is drawn over whatever stands in front of it (the two begin under the
    // rose arch, where at first they could not be seen at all)
    for (const part of [core, halo, band, shaft, named]) {
        part.material.depthTest = false;
        part.renderOrder = 10;
    }
    group.add(core, halo, lamp, band, shaft, named);
    return {
        group,
        glow(colour, bright) {
            core.material.color.copy(colour).lerp(new THREE.Color(0xffffff), 0.35);
            halo.material.color.copy(colour);
            halo.material.opacity = 0.2 + 0.25 * bright;
            lamp.color.copy(colour);
            lamp.intensity = 2 + 5 * bright;
        },
    };
}

//==== the garden's people and things together

export class Garden {
    readonly lights: Readonly<Record<BeingId, Light>> = { a: being(0xffd9a0, 'the first'), b: being(0xa8d4ff, 'the second') };
    /** things that last a moment: a ring spreading on the grass, a line from a being to a thing, a lamp's flash */
    private readonly moments: { thing: THREE.Object3D; begins: number; lasts: number; move(share: number): void }[] = [];
    private readonly tokens = new Map<string, THREE.Group>();
    private readonly lamps = new Map<string, THREE.Group>();
    private readonly motes: { mesh: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3; begins: number; lasts: number; lost: boolean }[] = [];

    constructor(private readonly scene: THREE.Scene) {
        for (const light of Object.values(this.lights)) scene.add(light.group);
    }

    /** where a being's light hangs over a place */
    static over(x: number, z: number, place: Place = 'garden'): THREE.Vector3 {
        return toScene(x, z, place).setY(0.62);
    }

    /**
     * everything set as the world has it: things added and ringed, the beings in their places and colours. The gold
     * ring on the true thing is drawn for the watcher, and for a being's own eyes only if it is the seer (`truth`)
     */
    show(world: World, truth = true): void {
        for (const thing of world.things) {
            let t = this.tokens.get(thing.id);
            // (a thing of the house is drawn afresh when a word has made it another kind of thing)
            if (t && t.userData.kind !== thing.kind) {
                this.scene.remove(t);
                t = undefined;
            }
            if (!t) {
                const made = furniture(thing);
                if (made) {
                    made.position.copy(toScene(thing.x, thing.z, placeOf(thing)));
                    // each stands with its back to the nearest wall; the garden's door stands in the hedge
                    if (placeOf(thing) === 'music' && thing.kind !== 'door') made.rotation.y = Math.abs(thing.x) / PLACES.music.wide > Math.abs(thing.z) / PLACES.music.long ? (thing.x > 0 ? 0 : Math.PI) : thing.z > 0 ? 0 : Math.PI;
                    if (thing.kind === 'hearth' || thing.kind === 'fire') made.rotation.y = 0;
                    if (placeOf(thing) === 'garden') made.position.x += 0.25;
                }
                t = made ?? token(thing);
                t.userData.kind = thing.kind;
                this.tokens.set(thing.id, t);
                this.scene.add(t);
            }
            // a thing is a ghost of itself until it is named: half there with one of its two words, solid with both;
            // and it shines while it answers to a word just sung
            const body = t.userData.body;
            if (body instanceof THREE.Mesh && body.material instanceof THREE.MeshStandardMaterial) {
                const named = dominant(thing).filter((pole) => world.words[`is:${pole}`]?.agreed).length;
                // (a run from before there were words has none: its things are shown whole)
                body.material.opacity = world.lamps.length === 0 ? 1 : [0.38, 0.68, 1][named] ?? 1;
                // the garden's own great things are in the garden already: their tokens are not drawn
                body.visible = !thing.fixed;
                const stem = t.getObjectByName('stem');
                if (stem) stem.visible = !thing.fixed;
                body.material.emissiveIntensity = (world.answering[thing.id] ?? -1) > world.turn ? 1.6 : named === 2 ? 0.45 : 0.2;
            }
            const ring = t.getObjectByName('ring');
            if (ring instanceof THREE.Mesh && ring.material instanceof THREE.MeshBasicMaterial) {
                const inPlay = world.round.candidates.includes(thing.id);
                ring.material.opacity = inPlay ? 0.85 : 0;
                ring.material.color.set(truth && thing.id === world.round.truth ? 0xffc93c : 0xffffff);
            }
        }
        for (const lamp of world.lamps) {
            let post = this.lamps.get(lamp.id);
            if (!post) {
                post = lampPost(lamp);
                this.lamps.set(lamp.id, post);
                this.scene.add(post);
            }
            const glass = post.getObjectByName('glass');
            if (glass instanceof THREE.Mesh && glass.material instanceof THREE.MeshStandardMaterial) glass.material.emissiveIntensity = lamp.litUntil > world.turn ? 3.2 : lamp.litBy.length > 0 ? 0.3 : 0;
            post.scale.setScalar(lamp.litUntil > world.turn ? 2.2 : 1.6);
        }
        for (const [id, t] of this.tokens) {
            if (world.things.some((thing) => thing.id === id)) continue;
            this.scene.remove(t);
            this.tokens.delete(id);
        }
        for (const who of ['a', 'b'] as const) {
            const b = world.beings[who];
            this.lights[who].group.position.copy(Garden.over(b.x, b.z, placeOf(b)));
            // a being that has held all it can for too long, unspent, looks it: its light swollen
            this.lights[who].group.scale.setScalar(1 + 0.45 * bloatOf(b));
            this.lights[who].glow(hue(b.colour), b.colour === GLOW.rest ? 0 : 1);
        }
    }

    private moment(thing: THREE.Object3D, begins: number, lasts: number, move: (share: number) => void): void {
        thing.visible = false;
        this.scene.add(thing);
        this.moments.push({ thing, begins, lasts, move });
    }

    /** a ring spreading on the grass from under a singer as a note sounds */
    pulse(who: BeingId, colour: THREE.Color, begins: number): void {
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 48), new THREE.MeshBasicMaterial({ color: colour, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
        ring.rotation.x = -Math.PI / 2;
        ring.position.copy(this.lights[who].group.position).setY(0.03);
        this.moment(ring, begins, 1.1, (share) => {
            ring.scale.setScalar(0.3 + share * 2.2);
            ring.material.opacity = 0.8 * (1 - share);
        });
    }

    /** a line of light from a being to the thing it touches: green if it was the true one, red if not */
    reach(who: BeingId, id: string, right: boolean, begins: number): void {
        const to = this.tokens.get(id);
        if (!to) return;
        const [from, end] = [this.lights[who].group.position.clone(), to.position.clone().setY(0.5)];
        const line = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, from.distanceTo(end), 8), new THREE.MeshBasicMaterial({ color: right ? 0x7dff8a : 0xff6a5a, transparent: true, depthWrite: false }));
        line.position.copy(from).add(end).multiplyScalar(0.5);
        line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.clone().sub(from).normalize());
        const burst = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), line.material);
        burst.position.copy(end).sub(line.position);
        line.add(burst);
        this.moment(line, begins, 1.4, (share) => {
            line.material.opacity = 1 - share;
            burst.scale.setScalar(0.4 + share * (right ? 3 : 1));
        });
    }

    /** a thing, or a being, answering to its word: a bright ring rising from it */
    answer(id: string, begins: number): void {
        const at = id === 'being:a' ? this.lights.a.group.position : id === 'being:b' ? this.lights.b.group.position : this.tokens.get(id)?.position;
        if (!at) return;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.03, 8, 40), new THREE.MeshBasicMaterial({ color: 0xfff2c4, transparent: true, depthWrite: false, depthTest: false }));
        ring.rotation.x = Math.PI / 2;
        ring.renderOrder = 9;
        this.moment(ring, begins, 1.5, (share) => {
            ring.position.copy(at).setY(0.15 + share * 1.1);
            ring.scale.setScalar(1 + share * 0.6);
            ring.material.opacity = 1 - share;
        });
    }

    /**
     * a thing picked out for the watcher: a shaft of light standing on it for a few seconds, drawn over whatever is in
     * front, so that a small thing under a tree is not taken for the tree (Phil, of a key lying under the magnolia: "why
     * is the first being sensing the tree as cold?")
     */
    beacon(id: string, begins: number): void {
        const at = this.tokens.get(id)?.position;
        if (!at) return;
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.09, 3.2, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe9b0, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
        shaft.renderOrder = 12;
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), shaft.material);
        dot.position.y = -1.25;
        shaft.add(dot);
        this.moment(shaft, begins, 5, (share) => {
            shaft.position.copy(at).setY(1.6);
            shaft.material.opacity = 0.75 * (1 - share * share);
        });
    }

    /** a lamp flaring as its part of a voice is sung */
    flare(id: string, begins: number): void {
        const post = this.lamps.get(id);
        const glass = post?.getObjectByName('glass');
        if (!post || !(glass instanceof THREE.Mesh) || !(glass.material instanceof THREE.MeshStandardMaterial)) return;
        const glow = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), new THREE.MeshBasicMaterial({ color: glass.material.emissive, transparent: true, depthWrite: false }));
        glow.position.copy(post.position).setY(0.65);
        this.moment(glow, begins, 1.6, (share) => {
            glow.scale.setScalar(0.5 + share * 2);
            glow.material.opacity = 0.9 * (1 - share);
        });
    }

    /** a thing lifted for a moment (touched, or newly grown) */
    lift(id: string, how: number): void {
        const body = this.tokens.get(id)?.userData.body;
        if (body instanceof THREE.Mesh) {
            body.position.y = 0.34 + 0.3 * how;
            body.scale.setScalar(1 + 0.8 * how);
        }
    }

    /** a note set flying from the singer to the listener; a lost one fades half-way */
    mote(from: BeingId, colour: THREE.Color, begins: number, lasts: number, lost: boolean): void {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), new THREE.MeshBasicMaterial({ color: colour, transparent: true, depthTest: false }));
        mesh.renderOrder = 11;
        mesh.visible = false;
        this.scene.add(mesh);
        const to = from === 'a' ? 'b' : 'a';
        this.motes.push({ mesh, from: this.lights[from].group.position.clone(), to: this.lights[to].group.position.clone(), begins, lasts, lost });
    }

    /** where a thing stands in the scene, if it is there */
    where(id: string): THREE.Vector3 | null {
        return this.tokens.get(id)?.position.clone() ?? null;
    }

    /** where the watcher should be looking: the two beings */
    places(world: World): THREE.Vector3[] {
        // (the things in play were framed too at first; spread down the whole garden, they pushed the camera so far back
        // that nothing could be seen)
        void world;
        return [this.lights.a.group.position, this.lights.b.group.position];
    }

    /** whether anything that lasts a moment is still showing */
    get busy(): boolean {
        return this.moments.length > 0 || this.motes.length > 0;
    }

    /** the notes in flight moved on to `now` (seconds on the viewer's clock); the beings bob */
    tick(now: number): void {
        for (const [k, light] of Object.values(this.lights).entries()) light.group.position.y = 0.62 + 0.04 * Math.sin(now * 1.3 + k * 2);
        for (let i = this.moments.length - 1; i >= 0; i--) {
            const m = this.moments[i];
            if (!m) continue;
            const share = (now - m.begins) / m.lasts;
            if (share < 0) continue;
            if (share > 1) {
                this.scene.remove(m.thing);
                this.moments.splice(i, 1);
                continue;
            }
            m.thing.visible = true;
            m.move(share);
        }
        for (let i = this.motes.length - 1; i >= 0; i--) {
            const m = this.motes[i];
            if (!m) continue;
            const t = (now - m.begins) / m.lasts;
            if (t < 0) continue;
            if (t > 1 || (m.lost && t > 0.5)) {
                this.scene.remove(m.mesh);
                this.motes.splice(i, 1);
                continue;
            }
            m.mesh.visible = true;
            m.mesh.position.lerpVectors(m.from, m.to, t).setY(0.62 + 0.9 * Math.sin(Math.PI * t));
            if (m.mesh.material instanceof THREE.MeshBasicMaterial) m.mesh.material.opacity = m.lost ? 1 - t * 2 : 1;
        }
    }
}
