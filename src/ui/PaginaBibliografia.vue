<template>
  <article>
    <h2>Bibliografía</h2>
    <p>Referencias en estilo Vancouver, numeradas por orden de aparición. El número es el mismo que verás en las fuentes de cada ficha.</p>
    <ol>
      <li v-for="clave in consulta.bibliografia" :key="clave">
        {{ consulta.fuentes[clave].cita }} Disponible en:
        <a :href="consulta.fuentes[clave].url" target="_blank" rel="noopener noreferrer">{{ consulta.fuentes[clave].url }}</a>
      </li>
    </ol>
  </article>
</template>

<script setup lang="ts">
import { useConsulta } from './consulta.store';

const consulta = useConsulta();
</script>

<style scoped>
p { max-width: 65ch; margin: 0.35rem 0 1.25rem; color: var(--suave); }
ol { max-width: 75ch; margin: 0; padding-left: 2.4rem; }
li { padding: 0 0 0.85rem 0.3rem; }
li::marker { font-weight: 700; }
a { overflow-wrap: anywhere; }
</style>
