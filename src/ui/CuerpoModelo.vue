<template>
  <div class="cuerpo">
    <canvas ref="canvas" aria-hidden="true"></canvas>

    <div v-if="!consulta.sistema && estado !== 'cargando'" class="etiquetas">
      <svg v-if="estado === 'listo'" aria-hidden="true">
        <g v-for="l in lineas" :key="l.id" :class="{ apagada: sobre && sobre !== l.id }">
          <polyline :points="l.puntos" fill="none" stroke="currentColor" />
          <circle :cx="l.x" :cy="l.y" r="3" fill="currentColor" />
        </g>
      </svg>
      <div v-for="lado in LADOS" :key="lado" :class="lado">
        <button
          v-for="s in columnas[lado]"
          :key="s.id"
          :ref="(el) => { botones[s.id] = el as HTMLElement }"
          type="button"
          :class="{ sobre: sobre === s.id }"
          @click="consulta.abrir(s.id)"
          @pointerenter="resaltar(s.id)"
          @pointerleave="resaltar(null)"
          @focus="resaltar(s.id)"
          @blur="resaltar(null)"
        >{{ s.corto }}</button>
      </div>
    </div>

    <p v-if="estado === 'cargando'" class="aviso" role="status">Cargando modelo… {{ Math.round(progreso * 100) }} %</p>
    <p v-if="estado === 'fallo'" class="aviso">No se puede mostrar el modelo 3D. Usa los nombres o el buscador.</p>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue';
import type { SistemaId } from '../dominio/motivo';
import { VISOR, type Anclas, type VisorCuerpo } from '../puertos/VisorCuerpo';
import { useConsulta } from './consulta.store';
import { oscuro } from './tema';

const LADOS = ['izq', 'der'] as const;

const consulta = useConsulta();
const crearVisor = inject(VISOR)!;
const canvas = useTemplateRef('canvas');
const visor = shallowRef<VisorCuerpo>();
const estado = ref<'cargando' | 'listo' | 'fallo'>('cargando');
const progreso = ref(0);
const sobre = ref<SistemaId | null>(null);

// ── Etiquetas unidas a su órgano ──
const botones: Record<string, HTMLElement | null> = {};
const anclas = shallowRef<Anclas>({});
// Ordenadas por altura del órgano, para que las líneas no se crucen
const columna = (lado: (typeof LADOS)[number]) =>
  consulta.sistemas.filter((s) => s.etiqueta?.lado === lado).sort((a, b) => b.etiqueta!.ancla[1] - a.etiqueta!.ancla[1]);
const columnas = { izq: columna('izq'), der: columna('der') };

const lineas = computed(() => LADOS.flatMap((lado) => columnas[lado].flatMap(({ id }) => {
  const boton = botones[id];
  const ancla = anclas.value[id];
  if (!boton || !ancla) return [];
  const caja = boton.offsetParent as HTMLElement;
  const y = caja.offsetTop + boton.offsetTop + boton.offsetHeight / 2;
  const borde = caja.offsetLeft + boton.offsetLeft + (lado === 'izq' ? boton.offsetWidth : 0);
  const codo = borde + (lado === 'izq' ? 14 : -14);
  return [{ id, x: ancla.x, y: ancla.y, puntos: `${borde},${y} ${codo},${y} ${ancla.x},${ancla.y}` }];
})));

function resaltar(id: SistemaId | null) {
  sobre.value = id;
  visor.value?.resaltar(id);
}

watch([visor, () => consulta.sistema, () => consulta.motivo], ([v, sistema, motivo]) => {
  sobre.value = null;
  v?.mostrar({ sistema: sistema ?? null, foco: motivo?.foco ?? [], camara: motivo?.camara });
});

watch([visor, oscuro], ([v, noche]) => v?.iluminar(noche));

onMounted(async () => {
  try {
    visor.value = await crearVisor(canvas.value!, consulta.sistemas, {
      progreso: (parte) => { progreso.value = parte; },
      sobre: (id) => { sobre.value = id; },
      elegir: (id) => consulta.abrir(id),
      anclas: (posiciones) => { anclas.value = posiciones; },
    });
    estado.value = 'listo';
  } catch (error) {
    console.warn('Modelo 3D no disponible', error);
    estado.value = 'fallo';
  }
});
</script>

<style scoped>
.cuerpo { position: relative; min-width: 0; min-height: 0; overflow: clip; }
canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; touch-action: pan-y; cursor: grab; }

/* Rótulos de lámina anatómica: nombre y línea fina hasta el órgano */
.etiquetas, svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
svg { color: var(--suave); }
g { transition: opacity 0.2s; }
.apagada { opacity: 0.15; }
.izq, .der { position: absolute; top: 14%; bottom: 12%; display: flex; flex-direction: column; justify-content: space-between; }
.izq { left: max(1rem, 50% - 24rem); align-items: flex-start; }
.der { right: max(1rem, 50% - 24rem); align-items: flex-end; }
.etiquetas button { pointer-events: auto; min-height: 44px; padding: 0 0.5rem; border: 0; background: none; font-size: 1.2rem; font-weight: 600; }
.etiquetas button:hover, .etiquetas button.sobre { color: var(--acento); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.25em; }

.aviso { position: absolute; inset: auto 0 12%; margin: 0; text-align: center; font-size: 0.95rem; color: var(--suave); }

@media (max-width: 999px) {
  .izq, .der { top: 2%; bottom: 10%; }
}
@media (max-width: 560px) {
  .izq { left: 0.6rem; }
  .der { right: 0.6rem; }
  .etiquetas button { font-size: 1rem; }
}
</style>
