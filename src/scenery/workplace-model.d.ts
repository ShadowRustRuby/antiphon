// What the viewer uses of the copied Workplace model (workplace-model.js): the garden built into a group.
import type * as THREE from 'three';

export interface BuiltRoom {
    readonly group: THREE.Group;
}
export function buildMill(
    parent: THREE.Object3D,
    plan: { readonly floors: readonly { readonly id: string; readonly storey: number }[]; readonly rooms: readonly unknown[] },
    live?: { top: unknown[] },
): { readonly rooms: Readonly<Record<string, BuiltRoom>>; animate(now: number): void; readonly chimney: THREE.Group };
