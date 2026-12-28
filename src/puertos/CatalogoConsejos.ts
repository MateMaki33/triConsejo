import type { InjectionKey } from 'vue';
import type { Fuente, Motivo, Sistema } from '../dominio/motivo';

/** Puerto: de dónde salen los motivos de consulta. */
export interface CatalogoConsejos {
  sistemas: Sistema[];
  motivos: Motivo[];
  fuentes: Record<string, Fuente>;
  /** Ids de los motivos que más entran por teléfono. */
  frecuentes: string[];
}

export const CATALOGO: InjectionKey<CatalogoConsejos> = Symbol('catalogo');
