import { Box3, Group, type Mesh, type MeshStandardMaterial, type ShaderMaterial, Vector3 } from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { Pieza, SistemaId } from '../../dominio/motivo';
import { materialOrgano, materialPiel } from './materiales';

const SISTEMA_POR_PREFIJO: Record<string, SistemaId> = {
  neuro: 'neuro', cardio: 'cardio', resp: 'respiratorio', dig: 'digestivo', uro: 'urogenital', orl: 'orl', musc: 'musculo',
};

export interface Organo {
  nombre: Pieza;
  sistema: SistemaId;
  malla: Mesh;
  material: MeshStandardMaterial;
  /** Grupo centrado en el órgano: permite escalarlo sobre sí mismo. */
  eje: Group;
  opacidad: number;
  opacidadMeta: number;
  luz: number;
  luzMeta: number;
}

export interface Cuerpo {
  grupo: Group;
  organos: Organo[];
  piel: Mesh;
  pielMaterial: ShaderMaterial;
}

function centrar(malla: Mesh, grupo: Group): Group {
  const eje = new Group();
  new Box3().setFromObject(malla).getCenter(eje.position as Vector3);
  grupo.add(eje);
  eje.updateMatrixWorld(true);
  eje.attach(malla);
  return eje;
}

export async function cargarCuerpo(url: string, progreso: (parte: number) => void): Promise<Cuerpo> {
  const { scene } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
    .loadAsync(url, (e) => { if (e.total) progreso(Math.min(1, e.loaded / e.total)); });
  scene.updateMatrixWorld(true);
  const mallas: Mesh[] = [];
  scene.traverse((o) => { if ((o as Mesh).isMesh) mallas.push(o as Mesh); });

  const grupo = new Group();
  const pielMaterial = materialPiel();
  const organos: Organo[] = [];
  let piel: Mesh | undefined;

  for (const malla of mallas) {
    const nombre = (malla.name || malla.parent?.name || '') as Pieza;
    const eje = centrar(malla, grupo);
    if (nombre === 'piel') {
      malla.material = pielMaterial;
      malla.renderOrder = 10;
      piel = malla;
      continue;
    }
    const material = materialOrgano(nombre);
    malla.material = material;
    organos.push({
      nombre, malla, material, eje, sistema: SISTEMA_POR_PREFIJO[nombre.split('_')[0]],
      opacidad: 0, opacidadMeta: 0, luz: 0, luzMeta: 0,
    });
  }
  if (!piel) throw new Error('El modelo no tiene piel');
  return { grupo, organos, piel, pielMaterial };
}
