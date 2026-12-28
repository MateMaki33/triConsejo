import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

// Rutas relativas: sirve igual en la raíz de un dominio que en una subcarpeta
export default defineConfig({ base: './', plugins: [vue()] });
