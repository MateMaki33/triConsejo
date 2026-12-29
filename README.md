# triConsejos

**[Abrir triConsejos](https://triconsejos.nutruxiq.com/)**

Consulta rápida para quien atiende llamadas sanitarias. Se busca lo que le pasa a la persona (o se toca la zona en un cuerpo 3D) y aparece una ficha con signos de alarma, precauciones, preguntas útiles y consejos.

**No decide, solo informa.** El reparto en rojo y ámbar es orientativo: la decisión es de quien atiende, según su criterio y el protocolo del servicio.

Es una web estática, sin servidor ni base de datos: todo el contenido está en ficheros TypeScript del repo. Hecha con Vue 3, Pinia, three.js, TypeScript y Vite.

- [Puesta en marcha](#puesta-en-marcha)
- [Cómo está organizado](#cómo-está-organizado)
- [Editar el contenido](#editar-el-contenido)
- [El modelo 3D](#el-modelo-3d)
- [Comprobar los cambios](#comprobar-los-cambios)
- [Desplegar](#desplegar)
- [Licencias](#licencias)

## Puesta en marcha

Necesitas Node `^20.19.0` o `>=22.12.0`.

```bash
git clone https://github.com/MateMaki33/triConsejo.git
cd triConsejo
npm install
npm run dev
```

Vite muestra la dirección local, normalmente `http://localhost:5173`. No hay variables de entorno que configurar.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Comprueba los tipos y deja la web en `dist/` |
| `npm run preview` | Sirve `dist/` en local para revisarla |

## Cómo está organizado

```text
public/
  cuerpo.glb              modelo 3D
  favicon.ico
  licencias/              textos completos de las licencias
src/
  dominio/                qué es un motivo y cómo se busca
  puertos/                interfaces de lo que la app necesita de fuera
  adaptadores/
    catalogo-local/       el contenido: motivos, sistemas y fuentes
    visor-three/          el cuerpo 3D
  ui/                     componentes Vue y store de Pinia
  App.vue                 disposición de la pantalla
  estilos.css             colores y estilos globales
  main.ts                 une cada puerto con su adaptador
```

- **La interfaz no conoce los adaptadores.** `ui/` solo importa de `dominio/` y `puertos/`. `main.ts` es el único sitio que elige las implementaciones.
- **La selección vive en la URL.** `#vomitos` abre un motivo, `#neuro` un sistema y `#bibliografia` y `#creditos` sus páginas, así que se puede enlazar a una ficha y volver atrás con el navegador.
- **El modo noche sigue al sistema.** El botón del pie lo cambia y se recuerda en el navegador. Los colores de ambos modos están en `estilos.css`, con `light-dark()`.
- **El visor 3D se carga aparte.** Si falla, el buscador y los botones siguen funcionando.

Tres palabras que se repiten en el código:

- **Motivo**: una ficha de consulta («Fiebre en adultos»).
- **Sistema**: el grupo al que pertenece («Neurológico»).
- **Pieza**: una malla del modelo 3D (`cardio_corazon`).

## Editar el contenido

Todo está en `src/adaptadores/catalogo-local/`:

| Quiero… | Fichero |
| --- | --- |
| Corregir o añadir un motivo | `motivos/<sistema>.ts` |
| Añadir o actualizar una fuente | `fuentes.ts` |
| Cambiar los destacados de «Lo que más entra» | `index.ts`, lista `frecuentes` |
| Cambiar nombre, rótulo o cámara de un sistema | `sistemas.ts` |

> No indica qué medicación tomar, ni nombres ni dosis: como mucho recuerda que lo que la persona usa habitualmente puede aliviar, que siga lo que ya tenga pautado para una urgencia, y qué debe evitar.
>
> Es contenido sanitario: contrasta cada cambio con una fuente, cítala en la ficha y pide que lo revise un profesional.

### Corregir un consejo

Abre el fichero del sistema, busca el motivo por su `id` (es lo que sale en la URL tras `#`) y edita el texto. Para añadir un consejo, agrega una línea a la lista `consejo`; las demás listas funcionan igual. Se muestran en el orden en que están escritas.

### Añadir un motivo

Agrega un objeto a la lista de `motivos/<sistema>.ts`. Aparecerá en su sistema y en el buscador. Plantilla:

```ts
{
  id: 'mi-motivo',
  sistema: 'digestivo',
  label: 'Nombre visible',
  buscar: 'sinonimos palabras de quien llama',
  clave: 'La idea que no se puede escapar, en una frase.',
  foco: ['dig_estomago'],
  camara: { y: 1.1, alto: 0.5, giro: 20 }, // opcional
  rojo: ['Signo de alarma'],
  amarillo: ['Signo de precaución'],
  descartar: [
    ['Diagnóstico', 'pista para reconocerlo'],
  ],
  preguntas: ['¿Desde cuándo?'],
  riesgo: ['Mayor de 65'],
  consejo: ['Qué hacer.'],
  evitar: ['Qué no hacer.'],
  rellamar: ['Cuándo volver a llamar'],
  fuentes: ['seupAbdomen'],
},
```

| Campo | Qué es | Dónde se ve |
| --- | --- | --- |
| `id` | Identificador único, en minúsculas, sin tildes y con guiones | URL |
| `sistema` | `id` del sistema al que pertenece | Agrupa los motivos |
| `label` | Nombre del motivo | Título, listas y buscador |
| `buscar` | Sinónimos separados por espacios | Solo buscador |
| `clave` | Idea principal | Bajo el título |
| `foco` | Piezas que se iluminan; con `[]`, las del sistema | Modelo 3D |
| `camara` | Encuadre propio; si falta, el del sistema | Modelo 3D |
| `rojo` | Signos de alarma mayores | «Signos de alarma» |
| `amarillo` | Signos de precaución | «Precaución» |
| `descartar` | Parejas `[diagnóstico, pista]` | «Qué descartar» |
| `preguntas` | Qué preguntar | «Qué preguntar» |
| `riesgo` | Perfiles con más riesgo de complicarse | «Qué preguntar» |
| `consejo` | Qué hacer | «Qué aconsejar» |
| `evitar` | Qué no hacer | «Qué aconsejar» |
| `rellamar` | Cuándo volver a llamar | «Qué aconsejar» |
| `fuentes` | Claves de `fuentes.ts` | «Fuentes» |

Ten en cuenta:

- **El `id` no puede repetirse**, ni entre motivos ni con el de un sistema o una página (`bibliografia`, `creditos`): comparten la URL. Si lo cambias, se rompen los enlaces que ya existan y tendrás que actualizarlo en `frecuentes`.
- **No repitas un texto** dentro de la misma lista: se usa como clave de Vue.
- El tipo completo está en `src/dominio/motivo.ts`.

### Eliminar un motivo

Borra su objeto de `motivos/<sistema>.ts` y, si estaba destacado, quita su `id` de `frecuentes`. Desaparece de su sistema y del buscador. Los enlaces antiguos a su `id` llevan a la pantalla inicial.

### Cómo busca

Ignora tildes y mayúsculas, y compara desde el principio de cada palabra: «vom» encuentra «vómitos», «mitos» no. Si se escriben varias palabras, tienen que aparecer todas.

Los resultados se ordenan según dónde coincida cada palabra: `label` (6 puntos), `buscar` (4) y nombre del diagnóstico en `descartar` (1). El resto de campos no se busca, así que pon en `buscar` las palabras coloquiales que use quien llama. Los pesos están en `src/dominio/buscar.ts`.

### Añadir una fuente

Agrega una entrada en `fuentes.ts` y usa su clave en el campo `fuentes` del motivo. Cada una lleva también los datos de su referencia Vancouver: el título original y la fecha de actualización que indica la propia página. Hay atajos para las hojas y los protocolos de la SEUP (`seup` y `seupProtocolo`). El orden de preferencia es: sociedades científicas españolas, ERC y AHA para emergencias, y sociedades internacionales cuando no haya una española:

```ts
seupFiebre: seup('Fiebre', '2025/05/15_Fiebre', '2025'),
seupSepsis: seupProtocolo('Sepsis', '2024/04/12_Sepsis_4ed', '2024', 'Autores'),
otra: { titulo: 'Organismo · Tema', url: 'https://…', cita: web('Autor', 'Título original', 'Ciudad: Editorial', '3 mar 2025') },
```

La página `#bibliografia` se genera sola: numera las fuentes por orden de aparición en los motivos y omite las que nadie cita.

Si un motivo cita una clave que no existe, el editor lo marca y `npm run build` falla.

Al revisar las fuentes, actualiza también la constante `CITADO` de ese fichero.

### Cambiar los destacados

La lista `frecuentes` de `index.ts` contiene los `id` de los motivos, en el orden en que se muestran. Un `id` que no exista se ignora sin avisar.

### Añadir un sistema

1. Añade su `id` a `SistemaId` en `src/dominio/motivo.ts`.
2. Añade el sistema a `sistemas.ts`:
   - `label` es el nombre completo y `corto` el de los rótulos.
   - `piezas` son las mallas que se iluminan.
   - `camara` es su encuadre.
   - `etiqueta` es su rótulo en el cuerpo: `ancla` es el punto `[x, y, z]` al que apunta y `lado` la columna (`izq` o `der`). Si no es una zona del cuerpo (Pediatría, Tóxicos…), no la pongas: saldrá en «Según el caso», con `detalle` como aclaración.
3. Crea `motivos/<sistema>.ts` exportando un `MotivoLocal[]`, como los demás.
4. Impórtalo y añádelo a la lista de `motivos/index.ts`.

El orden de `sistemas.ts` es el de «Según el caso»; los rótulos del cuerpo se ordenan por altura.

## El modelo 3D

### Piezas disponibles

| Prefijo | Piezas |
| --- | --- |
| — | `piel` |
| `neuro_` | `cerebro`, `cerebelo`, `medula`, `nervios` |
| `cardio_` | `corazon`, `coronarias`, `arterias`, `venas` |
| `resp_` | `pulmones`, `via` |
| `dig_` | `higado`, `vesicula`, `estomago`, `pancreas`, `delgado`, `colon`, `bazo` |
| `uro_` | `rinones`, `via` |
| `orl_` | `garganta` |
| `musc_` | `huesos`, `columna` |

Se escriben con el prefijo: `dig_higado`. TypeScript avisa si una no existe.

### Ajustar la cámara

`camara: { y, alto, giro, x }`

- `y`: altura del centro del encuadre, en metros. Los pies están cerca de 0 y la cabeza sobre 1,6.
- `alto`: metros de cuerpo que se ven. Cuanto menor, más cerca. El cuerpo entero es 1,86.
- `giro`: grados. 0 es de frente y 180 de espaldas. Opcional.
- `x`: desplazamiento lateral en metros. Opcional.

Lo más práctico es partir de la cámara de un motivo parecido, abrir la ficha con `npm run dev` e ir probando valores.

### Añadir o cambiar piezas

1. Exporta `public/cuerpo.glb` con cada malla nombrada `prefijo_nombre`. Tiene que incluir una llamada `piel`.
2. Añade el nombre a `Pieza` en `src/dominio/motivo.ts`.
3. Dale un color en `src/adaptadores/visor-three/materiales.ts`; si falta, sale gris.
4. Si el prefijo es nuevo, asígnale un sistema en `SISTEMA_POR_PREFIJO`, en `cuerpo.ts` de esa misma carpeta. Decide qué sistema se abre al tocar la pieza.

### Usar otro catálogo u otro visor

Implementa `CatalogoConsejos` o `CrearVisor` (en `src/puertos/`) y cambia el `provide` correspondiente en `src/main.ts`. El catálogo se lee de forma síncrona: si viniera de una API, habría que cargarlo antes de montar la app.

## Comprobar los cambios

No hay tests ni linter. Antes de subir un cambio:

1. Ejecuta `npm run build`: detecta campos que faltan y sistemas, piezas o fuentes que no existen.
2. Abre la ficha modificada (`#id-del-motivo`) y comprueba que carga y que los enlaces de las fuentes funcionan.
3. Búscala con las palabras que usaría quien llama.
4. Mírala también en ancho de móvil; la disposición cambia por debajo de 1000 px.

## Desplegar

`npm run build` y sube el contenido de `dist/` a cualquier alojamiento estático. Las rutas son relativas, así que funciona igual en la raíz de un dominio que en una subcarpeta, y no hace falta configurar redirecciones. Necesita un servidor web: abrir `dist/index.html` con doble clic no funciona.

`index.html` lleva `noindex, nofollow` para que los buscadores no la indexen. Quita esa etiqueta si quieres que aparezca en ellos.

Para cambiar el icono, sustituye `public/favicon.ico`.

## Licencias

La web las muestra en `#creditos` (`src/ui/PaginaCreditos.vue`). Si cambias una dependencia, el modelo o la tipografía, actualiza esa página y `public/licencias/`.

- **Código**: GPL-3.0, ver [LICENSE](LICENSE).
- **Tipografía**: Atkinson Hyperlegible Next, SIL Open Font License 1.1. Viaja con la web, no se pide a ningún servidor externo.
- **`public/cuerpo.glb`**: órganos, vasos y nervios derivados de [Z-Anatomy](https://www.z-anatomy.com), CC BY-SA 4.0; el fichero mantiene esa licencia. Figura y esqueleto de Human Base Meshes, Blender Studio (CC0). Conserva los créditos de la página `#creditos`. Desde 2027 Z-Anatomy publica con licencia no comercial (CC BY-NC-SA 4.0): si actualizas el modelo, revisa los términos.
