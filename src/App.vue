<template>
  <main :class="{ 'con-ficha': consulta.motivo && !buscando, 'con-sistema': consulta.sistema, 'con-pagina': consulta.pagina && !buscando }">
    <h1><a href="#" @click="consulta.busqueda = ''">triConsejos</a></h1>
    <CuerpoModelo class="modelo" />
    <div class="hoja">
      <BarraBusqueda class="barra" />
      <div ref="panel" class="panel">
        <template v-if="buscando">
          <ListaMotivos v-if="consulta.resultados.length" :motivos="consulta.resultados" con-sistema />
          <p v-else>Nada con «{{ consulta.busqueda }}». Prueba con el síntoma en una palabra o borra la búsqueda y elige una zona.</p>
        </template>
        <template v-else-if="consulta.sistema">
          <nav aria-label="Volver">
            <a href="#">Inicio</a>
            <a v-if="consulta.motivo" :href="`#${consulta.sistema.id}`">{{ consulta.sistema.label }}</a>
          </nav>
          <FichaMotivo v-if="consulta.motivo" :key="consulta.motivo.id" :motivo="consulta.motivo" :fuentes="consulta.fuentes" />
          <section v-else>
            <h2>{{ consulta.sistema.label }}</h2>
            <ListaMotivos class="lista" :motivos="consulta.motivosDe(consulta.sistema.id)" />
          </section>
        </template>
        <template v-else-if="consulta.pagina">
          <nav aria-label="Volver"><a href="#">Inicio</a></nav>
          <PaginaBibliografia v-if="consulta.pagina === 'bibliografia'" />
          <PaginaCreditos v-else />
        </template>
        <PantallaInicio v-else />
      </div>
    </div>
    <footer>
      <a href="#bibliografia">Bibliografía</a>
      <a href="#creditos">Créditos y licencias</a>
      <button type="button" @click="cambiarTema">{{ oscuro ? 'Modo día' : 'Modo noche' }}</button>
    </footer>
  </main>
</template>

<script setup lang="ts">
import { computed, useTemplateRef } from 'vue';
import BarraBusqueda from './ui/BarraBusqueda.vue';
import { useConsulta } from './ui/consulta.store';
import CuerpoModelo from './ui/CuerpoModelo.vue';
import FichaMotivo from './ui/FichaMotivo.vue';
import ListaMotivos from './ui/ListaMotivos.vue';
import PaginaBibliografia from './ui/PaginaBibliografia.vue';
import PaginaCreditos from './ui/PaginaCreditos.vue';
import PantallaInicio from './ui/PantallaInicio.vue';
import { cambiarTema, oscuro } from './ui/tema';

const consulta = useConsulta();
const panel = useTemplateRef('panel');
const buscando = computed(() => consulta.busqueda.trim() !== '');

consulta.leerUrl();
addEventListener('hashchange', () => {
  consulta.leerUrl();
  panel.value?.scrollTo(0, 0);
  scrollTo(0, 0);
});
</script>

<style scoped>
main {
  position: relative;
  display: grid;
  grid-template: 'modelo hoja' minmax(0, 1fr) 'pie hoja' auto / minmax(0, 1fr) 30rem;
  height: 100dvh;
  transition: grid-template-columns 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
main.con-ficha { grid-template-columns: minmax(0, 1fr) min(74vw, 66rem); }
main.con-pagina { grid-template-columns: minmax(0, 1fr) min(60vw, 52rem); }
h1 { position: absolute; z-index: 1; top: 1.25rem; left: 1.75rem; margin: 0; font-size: 1.25rem; font-weight: 700; line-height: 1; }
h1 a { color: inherit; text-decoration: none; }
.modelo { grid-area: modelo; }
.hoja { grid-area: hoja; display: flex; flex-direction: column; min-height: 0; background: var(--hoja); }
.barra { flex-shrink: 0; margin: 1.25rem 2rem 0.75rem; }
.panel { flex: 1; min-height: 0; padding: 0.35rem 2rem 1rem; overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--linea) transparent; }
.lista { margin-top: 0.75rem; }

nav { display: flex; flex-wrap: wrap; margin-bottom: 0.35rem; font-size: 0.95rem; }
nav a { padding: 0.35rem 0; }
nav a + a::before { content: '/'; display: inline-block; margin: 0 0.6rem; color: var(--suave); }

footer { grid-area: pie; display: flex; flex-wrap: wrap; gap: 0 1.5rem; padding: 0.4rem 1.75rem 0.6rem; font-size: 0.95rem; }
footer > * { display: flex; align-items: center; min-height: 44px; padding: 0; border: 0; background: none; color: var(--texto); text-decoration: underline; text-decoration-color: var(--suave); text-underline-offset: 0.2em; }
footer > :hover { color: var(--acento); }

@media (max-width: 999px) {
  main, main.con-ficha, main.con-pagina { grid-template: 'titulo' auto 'barra' auto 'modelo' min(52dvh, 460px) 'panel' auto 'pie' auto / minmax(0, 1fr); height: auto; }
  main.con-sistema { grid-template-rows: auto auto 26dvh auto auto; }
  main.con-ficha, main.con-pagina { grid-template-rows: auto auto 0 auto auto; }
  h1 { grid-area: titulo; position: static; padding: 1rem 1.1rem 0.75rem; }
  .hoja { display: contents; }
  footer { padding-inline: 1.1rem; }
  .barra { grid-area: barra; margin: 0 1.1rem 0.75rem; }
  .panel { grid-area: panel; padding: 1rem 1.1rem 2rem; overflow: visible; background: var(--hoja); }
}
</style>
