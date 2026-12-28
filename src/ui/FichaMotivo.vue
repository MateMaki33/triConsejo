<template>
  <article>
    <header>
      <h2 ref="titulo" tabindex="-1">{{ motivo.label }}</h2>
      <p>{{ motivo.clave }}</p>
    </header>

    <div class="alarmas">
      <BloqueLista class="rojo" titulo="Signos de alarma" :items="motivo.rojo" />
      <BloqueLista class="ambar" titulo="Precaución" :items="motivo.amarillo" />
    </div>

    <div>
      <details :open="consulta.abiertos.preguntar" @toggle="anotar('preguntar', $event)">
        <summary>Qué preguntar</summary>
        <div class="columnas">
          <BloqueLista titulo="Preguntas útiles" :items="motivo.preguntas" />
          <BloqueLista titulo="Más riesgo si" :items="motivo.riesgo" />
        </div>
      </details>
      <details :open="consulta.abiertos.aconsejar" @toggle="anotar('aconsejar', $event)">
        <summary>Qué aconsejar</summary>
        <div class="columnas">
          <BloqueLista titulo="Consejos" :items="motivo.consejo" />
          <BloqueLista titulo="Evitar" :items="motivo.evitar" />
          <BloqueLista titulo="Volver a llamar si" :items="motivo.rellamar" />
        </div>
      </details>
      <details :open="consulta.abiertos.descartar" @toggle="anotar('descartar', $event)">
        <summary>Qué descartar</summary>
        <dl class="columnas">
          <div v-for="[que, pista] in motivo.descartar" :key="que"><dt>{{ que }}</dt><dd>{{ pista }}</dd></div>
        </dl>
      </details>
      <details :open="consulta.abiertos.fuentes" @toggle="anotar('fuentes', $event)">
        <summary>Fuentes</summary>
        <ul>
          <li v-for="f in motivo.fuentes" :key="f">{{ consulta.numeroDe(f) }}. <a :href="fuentes[f].url" target="_blank" rel="noopener noreferrer">{{ fuentes[f].titulo }}</a></li>
          <li><a href="#bibliografia">Ver la bibliografía completa</a></li>
        </ul>
      </details>
    </div>

    <p class="nota">El reparto en rojo y ámbar es orientativo. La decisión es tuya, según tu criterio y el protocolo del servicio.</p>
  </article>
</template>

<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue';
import type { Fuente, Motivo } from '../dominio/motivo';
import BloqueLista from './BloqueLista.vue';
import { useConsulta } from './consulta.store';

defineProps<{ motivo: Motivo; fuentes: Record<string, Fuente> }>();

const consulta = useConsulta();
const titulo = useTemplateRef('titulo');
onMounted(() => titulo.value?.focus({ preventScroll: true }));

function anotar(apartado: keyof typeof consulta.abiertos, evento: Event) {
  consulta.abiertos[apartado] = (evento.target as HTMLDetailsElement).open;
}
</script>

<style scoped>
article { container-type: inline-size; }
h2 { outline: none; }
header p { max-width: 65ch; margin: 0.35rem 0 1.1rem; font-size: 1.15rem; }

/* Una sola pieza de dos bandas, como la tarjeta de triaje */
.alarmas { display: grid; margin-bottom: 0.75rem; border-radius: 8px; overflow: clip; }
.alarmas > section { padding: 1rem 1.25rem 1.1rem; }
.alarmas :deep(h3) { font-size: 1.25rem; }
.rojo { background: var(--rojo); color: #fff; }
.ambar { background: var(--ambar); color: #2e2200; }

details { border-bottom: 1px solid var(--linea); }
summary { display: flex; align-items: center; gap: 0.6rem; min-height: 50px; font-size: 1.15rem; font-weight: 700; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary::before {
  content: ''; width: 0.5rem; height: 0.5rem; margin: 0 0.15rem; border: solid var(--acento); border-width: 0 2.5px 2.5px 0;
  rotate: -45deg; transition: rotate 0.2s;
}
details[open] > summary::before { rotate: 45deg; }
summary:hover { color: var(--acento); }
details > :not(summary) { margin: 0; padding: 0.1rem 0 1.1rem 1.4rem; }
.columnas { display: grid; gap: 1rem 2rem; }
dt { font-weight: 700; }
dd { margin: 0; color: var(--suave); }
details > ul { list-style: none; }
details li { padding: 0.15rem 0; }
.nota { margin: 1rem 0 0; font-size: 0.9rem; color: var(--suave); }

@container (inline-size > 620px) {
  .alarmas { grid-template-columns: 1fr 1fr; }
  .columnas { grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); }
}
</style>
