<template>
  <input
    v-model="consulta.busqueda"
    type="search"
    placeholder="Vómitos, desmayo, pecho…"
    aria-label="Buscar motivo de consulta"
    autocomplete="off"
    spellcheck="false"
    @keydown.enter="abrirPrimero"
    @keydown.esc="consulta.busqueda = ''"
  />
</template>

<script setup lang="ts">
import { useConsulta } from './consulta.store';

const consulta = useConsulta();

function abrirPrimero() {
  const [primero] = consulta.resultados;
  if (primero) consulta.abrir(primero.id);
}
</script>

<style scoped>
input {
  justify-self: stretch; min-width: 0; min-height: 52px; padding: 0 1.1rem;
  border: 2px solid var(--texto); border-radius: 26px; background: var(--hoja);
}
input::placeholder { color: var(--suave); opacity: 1; }
</style>
