<template>
  <article>
    <h2>Créditos y licencias</h2>

    <section>
      <h3>Quién lo ha hecho</h3>
      <p>
        José Luis Díaz García, enfermero de urgencias y emergencias y desarrollador web. Autor de NutruxIQ.
        <a href="https://www.nutruxiq.com/about" v-bind="fuera">Más sobre mí</a> o
        <a href="https://www.nutruxiq.com/contact/" v-bind="fuera">escríbeme</a>.
      </p>
    </section>

    <section>
      <h3>La aplicación</h3>
      <p>
        © 2026 José Luis Díaz García. Es software libre, con licencia <a :href="texto('gpl-3.0')">GNU GPL v3.0</a> y sin ninguna garantía.
        Puedes ver, copiar y modificar el <a href="https://github.com/MateMaki33/triConsejo" v-bind="fuera">código fuente</a>.
      </p>
    </section>

    <section>
      <h3>El modelo 3D</h3>
      <p>
        Órganos, vasos y nervios derivados de <a href="https://www.z-anatomy.com" v-bind="fuera">Z-Anatomy</a>, el atlas libre de anatomía en 3D,
        de Gauthier Kervyn y colaboradores. Licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" v-bind="fuera">CC BY-SA 4.0</a>,
        la vigente al obtenerlo, en diciembre de 2026.
      </p>
      <p>
        Cambios: piezas seleccionadas y agrupadas por órgano, colores nuevos y fichero comprimido.
        El <a :href="`${base}cuerpo.glb`" download>modelo modificado</a> se comparte con la misma licencia.
      </p>
      <p>Z-Anatomy se basa, a su vez, en:</p>
      <ul>
        <li>
          <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" v-bind="fuera">BodyParts3D</a>, © The Database Center for Life Science,
          <a href="https://creativecommons.org/licenses/by/4.0/deed.es" v-bind="fuera">CC BY 4.0</a>.
        </li>
        <li>«Brainder» y «White matter», University of Washington.</li>
        <li>«Cranial Nerves and Foramina», University of Dundee, CAHID, CC BY 4.0.</li>
        <li>«Anatomy of the Inner Ear», University of Dundee School of Medicine, <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es" v-bind="fuera">CC BY-NC-SA 4.0</a>.</li>
        <li>«Kidney», Lissie Cowley, <a href="https://creativecommons.org/licenses/by-nc/4.0/deed.es" v-bind="fuera">CC BY-NC 4.0</a>.</li>
      </ul>
      <p>
        Figura y esqueleto: Human Base Meshes, de <a href="https://studio.blender.org" v-bind="fuera">Blender Studio</a>,
        <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.es" v-bind="fuera">CC0</a>.
      </p>
    </section>

    <section>
      <h3>Los textos</h3>
      <p>
        Redactados a partir de las fuentes de la <a href="#bibliografia">bibliografía</a>. Incluyen información del sector público del Reino Unido
        (NHS y UKHSA) con licencia <a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" v-bind="fuera">Open Government Licence v3.0</a>.
        Ninguno de los organismos citados ha revisado ni avala esta aplicación.
      </p>
    </section>

    <section>
      <h3>Tipografía y software</h3>
      <ul>
        <li>Atkinson Hyperlegible Next, © 2020-2024 The Atkinson Hyperlegible Next Project Authors, <a :href="texto('ofl-atkinson')">SIL Open Font License 1.1</a>.</li>
        <li>Vue, © 2018-presente Yuxi (Evan) You, <a :href="texto('mit')">MIT</a>.</li>
        <li>Pinia, © 2019-presente Eduardo San Martin Morote, <a :href="texto('mit')">MIT</a>.</li>
        <li>three.js, © 2010-2026 three.js authors, <a :href="texto('mit')">MIT</a>.</li>
        <li>meshoptimizer, © 2016-2026 Arseny Kapoulkine, <a :href="texto('mit')">MIT</a>.</li>
      </ul>
    </section>
  </article>
</template>

<script setup lang="ts">
const fuera = { target: '_blank', rel: 'noopener noreferrer' };
const base = import.meta.env.BASE_URL;
const texto = (licencia: string) => `${base}licencias/${licencia}.txt`;
</script>

<style scoped>
article { max-width: 68ch; }
section { margin-top: 1.5rem; }
h3 { font-size: 1.25rem; }
p { margin: 0 0 0.6rem; }
ul { margin: 0 0 0.6rem; padding-left: 1.2rem; }
li { padding: 0.15rem 0; }
</style>
