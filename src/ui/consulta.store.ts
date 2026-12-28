import { defineStore } from 'pinia';
import { computed, inject, reactive, ref } from 'vue';
import { buscarMotivos } from '../dominio/buscar';
import type { Motivo, SistemaId } from '../dominio/motivo';
import { CATALOGO } from '../puertos/CatalogoConsejos';

/** Páginas que no son de consulta. Comparten la URL con motivos y sistemas. */
const PAGINAS = ['bibliografia', 'creditos'] as const;

/** Qué se está consultando. La selección vive en la URL (#vomitos, #neuro): se puede enlazar y volver atrás. */
export const useConsulta = defineStore('consulta', () => {
  const { sistemas, motivos, fuentes, frecuentes } = inject(CATALOGO)!;

  const seleccion = ref('');
  const busqueda = ref('');

  const motivo = computed(() => motivos.find((m) => m.id === seleccion.value));
  const sistema = computed(() => sistemas.find((s) => s.id === (motivo.value?.sistema ?? seleccion.value)));
  const resultados = computed(() => buscarMotivos(motivos, busqueda.value));
  const masFrecuentes = motivos
    .filter((m) => frecuentes.includes(m.id))
    .sort((a, b) => frecuentes.indexOf(a.id) - frecuentes.indexOf(b.id));

  const motivosDe = (id: SistemaId) => motivos.filter((m) => m.sistema === id);
  const sistemaDe = (m: Motivo) => sistemas.find((s) => s.id === m.sistema)!;
  /** Apartados desplegados de la ficha: se mantienen al pasar de un motivo a otro. */
  const abiertos = reactive({ preguntar: false, aconsejar: true, descartar: false, fuentes: false });

  const pagina = computed(() => PAGINAS.find((p) => p === seleccion.value));
  /** Claves de las fuentes en orden de aparición, como pide Vancouver. */
  const bibliografia = [...new Set(motivos.flatMap((m) => m.fuentes))];
  const numeroDe = (fuente: string) => bibliografia.indexOf(fuente) + 1;

  function leerUrl() {
    busqueda.value = '';
    seleccion.value = location.hash.slice(1);
  }
  function abrir(id: string) {
    busqueda.value = '';
    location.hash = id;
  }

  return { sistemas, fuentes, masFrecuentes, busqueda, motivo, sistema, resultados, motivosDe, sistemaDe, abiertos, pagina, bibliografia, numeroDe, leerUrl, abrir };
});
