<template>
  <ul>
    <li v-for="m in motivos" :key="m.id">
      <button type="button" :style="{ '--c': consulta.colorDe(m) }" @click="consulta.abrir(m.id)">
        <b>{{ m.label }}</b>
        <span>{{ m.clave }}</span>
      </button>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { Motivo } from '../dominio/motivo';
import { useConsulta } from './consulta.store';

defineProps<{ motivos: Motivo[] }>();
const consulta = useConsulta();
</script>

<style scoped>
ul { list-style: none; margin: 0; padding: 0; }
button {
  width: 100%; display: grid; grid-template-columns: 13.5rem 1fr; gap: 0.15rem 1rem; align-items: baseline;
  padding: 0.7rem 0.75rem; border: 0; border-bottom: 1px solid var(--linea); background: none; text-align: left;
}
button:hover { background: color-mix(in srgb, var(--c) 13%, transparent); }
b { font-size: 1.05rem; color: var(--c); }
span { font-size: 0.92rem; line-height: 1.4; color: var(--suave); }

@media (max-width: 999px) {
  button { grid-template-columns: 1fr; }
}
</style>
