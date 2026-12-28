import '@fontsource-variable/atkinson-hyperlegible-next/wght.css';
import { createPinia } from 'pinia';
import { createApp } from 'vue';
import { catalogoLocal } from './adaptadores/catalogo-local';
import App from './App.vue';
import './estilos.css';
import { CATALOGO } from './puertos/CatalogoConsejos';
import { VISOR } from './puertos/VisorCuerpo';

// Único sitio donde cada puerto se une a su adaptador
createApp(App)
  .use(createPinia())
  .provide(CATALOGO, catalogoLocal)
  .provide(VISOR, async (...args) => (await import('./adaptadores/visor-three')).crearVisorThree(...args))
  .mount('#app');
