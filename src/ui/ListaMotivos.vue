<template>
  <ul>
    <li v-for="m in motivos" :key="m.id">
      <button type="button" @click="consulta.abrir(m.id)">
        {{ m.label }}
        <span v-if="conSistema">{{ consulta.sistemaDe(m).corto }}</span>
      </button>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { Motivo } from '../dominio/motivo';
import { useConsulta } from './consulta.store';

defineProps<{ motivos: Motivo[]; conSistema?: boolean }>();
const consulta = useConsulta();
</script>

<style scoped>
ul { list-style: none; margin: 0; padding: 0; }
li + li { border-top: 1px solid var(--linea); }
button {
  display: flex; align-items: center; justify-content: space-between; gap: 1rem;
  width: 100%; min-height: 44px; padding: 0.3rem 0; border: 0; background: none; text-align: left;
}
button:hover { color: var(--acento); text-decoration: underline; text-underline-offset: 0.2em; }
span { flex-shrink: 0; font-size: 0.9rem; color: var(--suave); }
</style>
