<template>
  <main :class="{ 'con-ficha': consulta.motivo, 'con-sistema': consulta.sistema }">
    <h1>triConsejos</h1>
    <BarraBusqueda class="barra" />
    <CuerpoModelo class="modelo" />
    <div ref="panel" class="panel">
      <template v-if="consulta.busqueda.trim()">
        <ListaMotivos v-if="consulta.resultados.length" :motivos="consulta.resultados" />
        <p v-else>Nada con «{{ consulta.busqueda }}». Prueba con el síntoma en una palabra o elige un sistema.</p>
      </template>
      <FichaMotivo v-else-if="consulta.motivo" :key="consulta.motivo.id" :motivo="consulta.motivo" :fuentes="consulta.fuentes" />
      <section v-else-if="consulta.sistema">
        <h2>{{ consulta.sistema.label }}</h2>
        <ListaMotivos :motivos="consulta.motivosDe(consulta.sistema.id)" />
      </section>
      <IndiceMotivos v-else />
    </div>
  </main>
</template>

<script setup lang="ts">
import { useTemplateRef } from 'vue';
import BarraBusqueda from './ui/BarraBusqueda.vue';
import { useConsulta } from './ui/consulta.store';
import CuerpoModelo from './ui/CuerpoModelo.vue';
import FichaMotivo from './ui/FichaMotivo.vue';
import IndiceMotivos from './ui/IndiceMotivos.vue';
import ListaMotivos from './ui/ListaMotivos.vue';

const consulta = useConsulta();
const panel = useTemplateRef('panel');

consulta.leerUrl();
addEventListener('hashchange', () => {
  consulta.leerUrl();
  panel.value?.scrollTo(0, 0);
  scrollTo(0, 0);
});
</script>

<style scoped>
main {
  display: grid;
  grid-template: 'modelo barra' auto 'modelo panel' minmax(0, 1fr) / minmax(380px, 1fr) minmax(0, 1.25fr);
  gap: 0.75rem 1.25rem;
  max-width: 1720px;
  height: 100dvh;
  margin: 0 auto;
  padding: 0.75rem clamp(0.7rem, 2vw, 1.5rem);
  transition: grid-template-columns 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
main.con-ficha { grid-template-columns: minmax(230px, 0.26fr) minmax(0, 1fr); }
h1 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.barra { grid-area: barra; }
.modelo { grid-area: modelo; }
.panel { grid-area: panel; overflow-y: auto; scrollbar-gutter: stable; }

@media (max-width: 999px) {
  main, main.con-ficha { grid-template: 'barra' auto 'modelo' min(56dvh, 520px) 'panel' auto / minmax(0, 1fr); height: auto; }
  main.con-sistema { grid-template-rows: auto 36dvh auto; }
  main.con-ficha { grid-template-rows: auto 22dvh auto; }
  .panel { overflow: visible; }
}
</style>
