<template>
  <article>
    <header>
      <h2 ref="titulo" tabindex="-1">{{ motivo.label }}</h2>
      <p>{{ motivo.clave }}</p>
    </header>

    <div class="alarmas">
      <BloqueLista class="rojo" titulo="Signos de alarma" :items="motivo.rojo" />
      <BloqueLista class="amarillo" titulo="Precaución" :items="motivo.amarillo" />
    </div>

    <div class="resto">
      <BloqueLista class="consejo" titulo="Consejos" :items="motivo.consejo" />
      <div>
        <BloqueLista titulo="Evitar" :items="motivo.evitar" />
        <BloqueLista titulo="Volver a llamar si" :items="motivo.rellamar" />
      </div>
      <section>
        <h3>Qué descartar</h3>
        <dl>
          <div v-for="[que, pista] in motivo.descartar" :key="que"><dt>{{ que }}</dt><dd>{{ pista }}</dd></div>
        </dl>
      </section>
      <div>
        <BloqueLista titulo="Preguntas útiles" :items="motivo.preguntas" />
        <BloqueLista titulo="Más riesgo si" :items="motivo.riesgo" />
      </div>
    </div>

    <footer>
      <span>Fuentes:</span>
      <a v-for="f in motivo.fuentes" :key="f" :href="fuentes[f].url" target="_blank" rel="noopener noreferrer">{{ fuentes[f].titulo }}</a>
      <p>Material de consulta. El reparto en rojo y amarillo es orientativo; la decisión es tuya, según tu criterio y el protocolo del servicio.</p>
    </footer>
  </article>
</template>

<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue';
import type { Fuente, Motivo } from '../dominio/motivo';
import BloqueLista from './BloqueLista.vue';

defineProps<{ motivo: Motivo; fuentes: Record<string, Fuente> }>();

const titulo = useTemplateRef('titulo');
onMounted(() => titulo.value?.focus({ preventScroll: true }));
</script>

<style scoped>
article { container-type: inline-size; display: grid; gap: 0.9rem; }
h2 { margin: 0 0 0.3rem; font-size: 1.6rem; line-height: 1.1; outline: none; }
header p { margin: 0; font-size: 1.05rem; }

.alarmas { display: grid; gap: 0.75rem; }
.alarmas > section { padding: 0.75rem 1rem 0.85rem; border-radius: 12px; font-weight: 500; font-size: 1.02rem; }
.alarmas :deep(h3) { font-size: 1.2rem; }
.rojo { --titulo: #fecaca; background: #8f1d1d; color: #fff; }
.amarillo { --titulo: #422006; background: #facc15; color: #1c1303; }

.resto { display: grid; gap: 0.9rem 1.5rem; font-size: 0.93rem; }
.resto > div { display: flex; flex-direction: column; gap: 0.9rem; }
.consejo { --titulo: #6ee7b7; }
dl { margin: 0; }
dl div { padding: 0.18rem 0; line-height: 1.3; }
dt { font-weight: 600; }
dd { margin: 0; font-size: 0.86rem; color: var(--suave); }

footer { display: flex; flex-wrap: wrap; gap: 0.2rem 0.9rem; padding-top: 0.6rem; border-top: 1px solid var(--linea); font-size: 0.78rem; color: var(--suave); }
footer p { flex-basis: 100%; margin: 0; }

@container (inline-size > 620px) {
  .alarmas, .resto { grid-template-columns: 1fr 1fr; }
}
@container (inline-size > 1050px) {
  .resto { grid-template-columns: repeat(4, 1fr); }
}
</style>
