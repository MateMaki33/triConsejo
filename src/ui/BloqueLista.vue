<template>
  <section>
    <h3>{{ titulo }}</h3>
    <ul><li v-for="texto in items" :key="texto">{{ texto }}</li></ul>
  </section>
</template>

<script setup lang="ts">
defineProps<{ titulo: string; items: string[] }>();
</script>

<style scoped>
ul { margin: 0; padding: 0 0 0 1rem; }
li { padding: 0.14rem 0; line-height: 1.35; }
li::marker { color: var(--titulo); }
</style>
