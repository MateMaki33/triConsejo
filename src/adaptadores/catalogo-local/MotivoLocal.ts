import type { Motivo } from '../../dominio/motivo';
import type { FuenteId } from './fuentes';

/** Motivo de este catálogo: solo puede citar claves que existan en fuentes.ts. */
export interface MotivoLocal extends Motivo {
  fuentes: FuenteId[];
}
