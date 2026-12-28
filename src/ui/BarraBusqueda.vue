<template>
  <div class="barra">
    <input
      v-model="consulta.busqueda"
      type="search"
      placeholder="Qué le pasa: vómitos, desmayo, pecho…"
      aria-label="Buscar motivo de consulta"
      autocomplete="off"
      spellcheck="false"
      @keydown.enter="abrirPrimero"
      @keydown.esc="consulta.busqueda = ''"
    />
    <nav aria-label="Sistemas">
      <button
        v-for="s in consulta.sistemas"
        :key="s.id"
        type="button"
        :style="{ '--c': s.color }"
        :aria-pressed="consulta.sistema?.id === s.id"
        @click="consulta.abrir(s.id)"
      >{{ s.corto }}</button>
    </nav>
  </div>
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
.barra { display: grid; gap: 0.5rem; }
input {
  width: 100%; min-height: 48px; padding: 0 1rem; font-size: 1.05rem;
  border: 1px solid var(--borde); border-radius: 10px; background: var(--superficie); color: inherit;
}
nav { display: flex; flex-wrap: wrap; gap: 0.3rem; }
button {
  flex: 1 0 auto; min-height: 38px; padding: 0 0.7rem;
  border: 1px solid transparent; border-radius: 8px; background: var(--superficie); font-weight: 600; font-size: 0.88rem;
}
button:hover { border-color: var(--c); }
button[aria-pressed='true'] { background: var(--c); color: var(--fondo); }

@media (max-width: 999px) {
  nav { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
  button { min-height: 42px; }
}
</style>
