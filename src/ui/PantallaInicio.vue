<template>
  <section>
    <h2>Lo que más entra</h2>
    <ListaMotivos :motivos="consulta.masFrecuentes" />
  </section>
  <section>
    <h2>Según el caso</h2>
    <div class="casos">
      <button v-for="s in casos" :key="s.id" type="button" @click="consulta.abrir(s.id)">
        <b>{{ s.corto }}</b>
        <span>{{ s.detalle }}</span>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useConsulta } from './consulta.store';
import ListaMotivos from './ListaMotivos.vue';

const consulta = useConsulta();
// Los que no son una zona del cuerpo; los demás se eligen en el modelo
const casos = consulta.sistemas.filter((s) => !s.etiqueta);
</script>

<style scoped>
section + section { margin-top: 1rem; }
h2 { font-size: 1.25rem; }
.casos { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem; }
button {
  display: flex; flex-direction: column; justify-content: center; min-height: 3.8rem; padding: 0.5rem 0.9rem;
  border: 0; border-radius: 8px; background: var(--toque); text-align: left; line-height: 1.25;
}
button:hover { background: var(--fondo); }
span { font-size: 0.9rem; color: var(--suave); }
</style>
