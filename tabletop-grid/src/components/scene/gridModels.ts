/// <reference types="vite/client" />

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { getTerrainHeight } from '@/components/scene/terrainAndTextures';

const MODEL_NAMES = ['transmission-tower', 'rural-pole', 'station-cabinet'] as const;
type ModelName = (typeof MODEL_NAMES)[number];
export type GridModels = Partial<Record<ModelName, THREE.Group>>;

// The prepared derivatives are local. Vite embeds them in the running application.
// A checkout without the optional library still renders the procedural equipment.
const sources = import.meta.glob<string>('./local-models/*.glb', {
  query: '?url&inline',
  import: 'default',
});

export const PHASE_ANCHORS = ['phase-a', 'phase-b', 'phase-c'] as const;

let pendingModels: Promise<GridModels> | undefined;

export function loadGridModels(): Promise<GridModels> {
  if (pendingModels) return pendingModels;

  const loader = new GLTFLoader();
  const models: GridModels = {};
  const tasks = MODEL_NAMES.map(async (name) => {
    const source = sources[`./local-models/${name}.glb`];
    if (!source) return;

    try {
      const { scene } = await loader.loadAsync(await source());
      if (name !== 'station-cabinet' && PHASE_ANCHORS.some((phase) => !scene.getObjectByName(phase))) {
        throw new Error('Missing conductor anchors');
      }
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.castShadow = true;
          object.receiveShadow = true;
        }
      });
      models[name] = scene;
    } catch (error) {
      console.warn(`Could not load tabletop model ${name}`, error);
    }
  });
  pendingModels = Promise.all(tasks).then(() => models);
  return pendingModels;
}

export function addRuralFeeder(board: THREE.Group, model: THREE.Group, road: THREE.CatmullRomCurve3): void {
  const poles = [0.72, 0.78, 0.84, 0.90].map((t) => {
    const point = road.getPointAt(t);
    const heading = road.getTangentAt(t);
    const pole = model.clone();
    const x = point.x - heading.z * 0.32;
    const z = point.z + heading.x * 0.32;
    pole.position.set(x, getTerrainHeight(x, z) - 0.005, z);
    pole.rotation.y = Math.atan2(heading.x, heading.z);
    board.add(pole);
    return pole;
  });

  const wire = new THREE.MeshStandardMaterial({ color: 0x4e4c42, roughness: 0.84 });
  for (const phase of PHASE_ANCHORS) {
    const path = new THREE.CurvePath<THREE.Vector3>();
    const points = poles.map((pole) => pole.getObjectByName(phase)!.getWorldPosition(new THREE.Vector3()));
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1];
      const b = points[i];
      const mid = a.clone().lerp(b, 0.5);
      mid.y -= 0.13;
      path.add(new THREE.QuadraticBezierCurve3(a, mid, b));
    }
    board.add(new THREE.Mesh(new THREE.TubeGeometry(path, 48, 0.007, 4, false), wire));
  }
}
