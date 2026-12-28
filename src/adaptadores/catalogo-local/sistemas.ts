import type { Sistema } from '../../dominio/motivo';

export const SISTEMAS: Sistema[] = [
  { id: 'neuro', label: 'Neurológico', corto: 'Neuro', piezas: ['neuro_cerebro', 'neuro_cerebelo', 'neuro_medula', 'neuro_nervios'], camara: { y: 1.5, alto: 0.62, giro: -38 }, etiqueta: { ancla: [0.02, 1.62, 0.04], lado: 'izq' } },
  { id: 'cardio', label: 'Cardiovascular', corto: 'Cardio', piezas: ['cardio_corazon', 'cardio_coronarias', 'cardio_arterias', 'cardio_venas'], camara: { y: 1.26, alto: 0.78, giro: 20 }, etiqueta: { ancla: [0.03, 1.29, 0.04], lado: 'der' } },
  { id: 'respiratorio', label: 'Respiratorio', corto: 'Respiratorio', piezas: ['resp_pulmones', 'resp_via'], camara: { y: 1.32, alto: 0.6, giro: -28 }, etiqueta: { ancla: [-0.09, 1.32, 0.03], lado: 'izq' } },
  { id: 'digestivo', label: 'Digestivo', corto: 'Digestivo', piezas: ['dig_higado', 'dig_vesicula', 'dig_estomago', 'dig_pancreas', 'dig_delgado', 'dig_colon', 'dig_bazo'], camara: { y: 1.08, alto: 0.66, giro: 24 }, etiqueta: { ancla: [0.06, 1.04, 0.03], lado: 'der' } },
  { id: 'urogenital', label: 'Urinario y ginecológico', corto: 'Urinario y gine', piezas: ['uro_rinones', 'uro_via'], camara: { y: 1.0, alto: 0.58, giro: 152 }, etiqueta: { ancla: [-0.01, 0.9, 0.0], lado: 'izq' } },
  { id: 'musculo', label: 'Musculoesquelético', corto: 'Huesos y músculo', piezas: ['musc_huesos', 'musc_columna'], camara: { y: 0.85, alto: 1.85, giro: -32 }, etiqueta: { ancla: [-0.13, 0.5, 0.0], lado: 'izq' } },
  { id: 'orl', label: 'Ojos, oído, nariz y boca', corto: 'ORL y ojos', piezas: ['orl_garganta', 'resp_via'], camara: { y: 1.55, alto: 0.44, giro: 52 }, etiqueta: { ancla: [0.01, 1.54, 0.08], lado: 'der' } },
  { id: 'piel', label: 'Piel, alergia y heridas', corto: 'Piel', piezas: ['piel'], camara: { y: 0.95, alto: 1.7, giro: 34 }, etiqueta: { ancla: [0.2, 1.36, 0.0], lado: 'der' } },
  { id: 'psiquiatrico', label: 'Salud mental', corto: 'Salud mental', piezas: ['neuro_cerebro'], camara: { y: 1.55, alto: 0.5, giro: 30 }, etiqueta: { ancla: [0.04, 1.66, 0.02], lado: 'der' } },
  // Sin etiqueta en el cuerpo: no son una zona, salen en «Según el caso»
  { id: 'pediatria', label: 'Pediatría', corto: 'Pediatría', detalle: 'Bebés y niños', piezas: ['neuro_cerebro', 'cardio_corazon', 'resp_pulmones', 'resp_via', 'dig_estomago', 'dig_delgado', 'dig_colon'], camara: { y: 0.87, alto: 1.95, giro: -14 } },
  { id: 'toxicos', label: 'Tóxicos: alcohol, fármacos y drogas', corto: 'Tóxicos', detalle: 'Alcohol, fármacos, drogas', piezas: ['dig_estomago', 'dig_higado', 'uro_rinones', 'neuro_cerebro'], camara: { y: 1.24, alto: 0.95, giro: 20 } },
  { id: 'agentes', label: 'Agentes físicos y químicos', corto: 'Físicos y químicos', detalle: 'Humo, quemaduras, descargas', piezas: ['piel', 'resp_via', 'resp_pulmones', 'cardio_corazon'], camara: { y: 1.1, alto: 1.3, giro: 20 } },
  { id: 'general', label: 'Malestar general, fiebre y azúcar', corto: 'General', piezas: ['neuro_cerebro', 'cardio_corazon', 'dig_pancreas', 'dig_higado', 'uro_rinones', 'cardio_arterias'], camara: { y: 0.87, alto: 1.95, giro: 14 }, detalle: 'Fiebre, azúcar' },
];
