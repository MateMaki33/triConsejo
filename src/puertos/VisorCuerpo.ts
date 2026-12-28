import type { InjectionKey } from 'vue';
import type { Camara, Pieza, Sistema, SistemaId } from '../dominio/motivo';

export interface Vista {
  /** Sin sistema se muestra el cuerpo entero. */
  sistema: Sistema | null;
  foco: Pieza[];
  camara?: Camara;
}

export type Anclas = Record<string, { x: number; y: number }>;

export interface EventosVisor {
  progreso(parte: number): void;
  sobre(id: SistemaId | null): void;
  elegir(id: SistemaId): void;
  /** Posición en píxeles del ancla de cada sistema. */
  anclas(posiciones: Anclas): void;
}

/** Puerto: quien dibuja el cuerpo. */
export interface VisorCuerpo {
  mostrar(vista: Vista): void;
  resaltar(id: SistemaId | null): void;
  /** Adapta los colores al fondo claro u oscuro. */
  iluminar(noche: boolean): void;
}

export type CrearVisor = (canvas: HTMLCanvasElement, sistemas: Sistema[], eventos: EventosVisor) => Promise<VisorCuerpo>;

export const VISOR: InjectionKey<CrearVisor> = Symbol('visor');
