import { defineStore } from 'pinia';
import { computed, inject, ref } from 'vue';
import { buscarMotivos } from '../dominio/buscar';
import type { Motivo, SistemaId } from '../dominio/motivo';
import { CATALOGO } from '../puertos/CatalogoConsejos';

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
  const colorDe = (m: Motivo) => sistemas.find((s) => s.id === m.sistema)!.color;

  function leerUrl() {
    seleccion.value = location.hash.slice(1);
  }
  function abrir(id: string) {
    busqueda.value = '';
    location.hash = id;
  }

  return { sistemas, fuentes, masFrecuentes, busqueda, motivo, sistema, resultados, motivosDe, colorDe, leerUrl, abrir };
});
