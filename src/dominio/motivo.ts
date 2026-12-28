export type SistemaId =
  | 'neuro' | 'cardio' | 'respiratorio' | 'digestivo' | 'urogenital'
  | 'musculo' | 'orl' | 'piel' | 'psiquiatrico' | 'pediatria' | 'toxicos' | 'agentes' | 'general';

/** Nombres de las mallas de public/cuerpo.glb */
export type Pieza =
  | 'piel'
  | 'neuro_cerebro' | 'neuro_cerebelo' | 'neuro_medula' | 'neuro_nervios'
  | 'cardio_corazon' | 'cardio_coronarias' | 'cardio_arterias' | 'cardio_venas'
  | 'resp_pulmones' | 'resp_via'
  | 'dig_higado' | 'dig_vesicula' | 'dig_estomago' | 'dig_pancreas' | 'dig_delgado' | 'dig_colon' | 'dig_bazo'
  | 'uro_rinones' | 'uro_via'
  | 'orl_garganta'
  | 'musc_huesos' | 'musc_columna';

/** Zona a encuadrar, en metros del modelo (y = altura). Giro en grados: 0 = de frente, 180 = espalda. */
export interface Camara {
  y: number;
  alto: number;
  giro?: number;
  x?: number;
}

export interface Sistema {
  id: SistemaId;
  label: string;
  corto: string;
  /** Qué incluye, si el nombre no basta. */
  detalle?: string;
  piezas: Pieza[];
  camara: Camara;
  /** Rótulo en el cuerpo entero: punto al que apunta [x, y, z] y lado en el que se coloca. Sin él, sale en «Según el caso». */
  etiqueta?: { ancla: [number, number, number]; lado: 'izq' | 'der' };
}

export interface Motivo {
  id: string;
  sistema: SistemaId;
  label: string;
  /** Sinónimos y palabras que usa quien llama. */
  buscar: string;
  /** La idea que no se puede escapar, en una frase. */
  clave: string;
  foco: Pieza[];
  camara?: Camara;
  /** Signos de alarma mayores. */
  rojo: string[];
  /** Signos de precaución. */
  amarillo: string[];
  /** Diagnósticos que hay que tener en la cabeza: [qué, pista]. */
  descartar: [string, string][];
  preguntas: string[];
  /** Perfiles con más riesgo de complicarse. */
  riesgo: string[];
  consejo: string[];
  evitar: string[];
  rellamar: string[];
  fuentes: string[];
}

export interface Fuente {
  /** Nombre corto, para la ficha. */
  titulo: string;
  url: string;
  /** Referencia en estilo Vancouver, sin la URL. */
  cita: string;
}
