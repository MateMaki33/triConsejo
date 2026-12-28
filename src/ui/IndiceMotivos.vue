<template>
  <div>
    <h2>Lo que más entra</h2>
    <div class="frecuentes">
      <button v-for="m in consulta.masFrecuentes" :key="m.id" type="button" :style="{ '--c': consulta.colorDe(m) }" @click="consulta.abrir(m.id)">
        {{ m.label }}
      </button>
    </div>
    <h2>Todos los motivos</h2>
    <div class="indice">
      <section v-for="s in consulta.sistemas" :key="s.id" :style="{ '--c': s.color }">
        <h3>{{ s.label }}</h3>
        <button v-for="m in consulta.motivosDe(s.id)" :key="m.id" type="button" @click="consulta.abrir(m.id)">{{ m.label }}</button>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useConsulta } from './consulta.store';

const consulta = useConsulta();
</script>

<style scoped>
.frecuentes { display: grid; grid-template-columns: repeat(auto-fill, minmax(165px, 1fr)); gap: 0.45rem; margin-bottom: 1.4rem; }
.frecuentes button {
  min-height: 52px; padding: 0.3rem 0.85rem; text-align: left; font-weight: 600;
  border: 1px solid color-mix(in srgb, var(--c) 40%, transparent); border-radius: 10px;
  background: color-mix(in srgb, var(--c) 9%, var(--superficie));
}
.frecuentes button:hover { background: color-mix(in srgb, var(--c) 24%, var(--superficie)); }

.indice { columns: 3 13rem; column-gap: 1.5rem; }
.indice section { break-inside: avoid; margin-bottom: 1rem; }
.indice h3 { margin: 0 0 0.15rem; font-size: 0.95rem; color: var(--c); }
.indice button { display: block; width: 100%; min-height: 32px; padding: 0.15rem 0; border: 0; background: none; text-align: left; }
.indice button:hover { color: var(--c); }

@media (max-width: 999px) {
  .indice button { min-height: 42px; }
}
</style>
