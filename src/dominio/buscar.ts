import type { Motivo } from './motivo';

const palabras = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);

/** Pesa más el nombre, luego los sinónimos y por último lo que hay que descartar. */
function puntos(motivo: Motivo, termino: string): number {
  const empieza = (texto: string) => palabras(texto).some((p) => p.startsWith(termino));
  if (empieza(motivo.label)) return 6;
  if (empieza(motivo.buscar)) return 4;
  return motivo.descartar.some(([que]) => empieza(que)) ? 1 : 0;
}

/** Motivos que contienen todas las palabras buscadas, del más al menos relevante. */
export function buscarMotivos(motivos: Motivo[], texto: string): Motivo[] {
  const terminos = palabras(texto);
  if (!terminos.length) return [];
  return motivos
    .map((motivo) => ({ motivo, notas: terminos.map((t) => puntos(motivo, t)) }))
    .filter(({ notas }) => !notas.includes(0))
    .map(({ motivo, notas }) => ({ motivo, total: notas.reduce((a, b) => a + b) }))
    .sort((a, b) => b.total - a.total)
    .map(({ motivo }) => motivo);
}
