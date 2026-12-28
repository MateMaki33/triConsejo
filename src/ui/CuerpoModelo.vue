<template>
  <div class="cuerpo">
    <canvas ref="canvas" aria-hidden="true"></canvas>

    <div v-if="!consulta.sistema && estado !== 'cargando'" class="etiquetas">
      <svg v-if="estado === 'listo'" aria-hidden="true">
        <g v-for="l in lineas" :key="l.id" :style="{ color: l.color, opacity: sobre && sobre !== l.id ? 0.2 : 1 }">
          <polyline :points="l.puntos" fill="none" stroke="currentColor" opacity="0.6" />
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
          :style="{ '--c': s.color }"
          @click="consulta.abrir(s.id)"
          @pointerenter="resaltar(s.id)"
          @pointerleave="resaltar(null)"
          @focus="resaltar(s.id)"
          @blur="resaltar(null)"
        >{{ s.corto }}</button>
      </div>
    </div>

    <p v-if="estado === 'cargando'" class="aviso" role="status">Cargando modelo… {{ Math.round(progreso * 100) }} %</p>
    <p v-if="estado === 'fallo'" class="aviso">No se puede mostrar el modelo 3D. Usa los botones o el buscador.</p>

    <button v-if="consulta.sistema" type="button" class="volver" @click="consulta.abrir('')">Ver todo el cuerpo</button>
    <p v-else class="credito">
      Modelo: <a href="https://www.z-anatomy.com" target="_blank" rel="noopener noreferrer">Z-Anatomy</a> (CC BY-SA 4.0) y Blender Studio
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue';
import type { Sistema, SistemaId } from '../dominio/motivo';
import { VISOR, type Anclas, type VisorCuerpo } from '../puertos/VisorCuerpo';
import { useConsulta } from './consulta.store';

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
const columna = (lado: Sistema['lado']) =>
  consulta.sistemas.filter((s) => s.lado === lado).sort((a, b) => b.ancla[1] - a.ancla[1]);
const columnas = { izq: columna('izq'), der: columna('der') };

const lineas = computed(() => consulta.sistemas.flatMap(({ id, color, lado }) => {
  const boton = botones[id];
  const ancla = anclas.value[id];
  if (!boton || !ancla) return [];
  const caja = boton.offsetParent as HTMLElement;
  const y = caja.offsetTop + boton.offsetTop + boton.offsetHeight / 2;
  const borde = caja.offsetLeft + boton.offsetLeft + (lado === 'izq' ? boton.offsetWidth : 0);
  const codo = borde + (lado === 'izq' ? 14 : -14);
  return [{ id, color, x: ancla.x, y: ancla.y, puntos: `${borde},${y} ${codo},${y} ${ancla.x},${ancla.y}` }];
}));

function resaltar(id: SistemaId | null) {
  sobre.value = id;
  visor.value?.resaltar(id);
}

watch([visor, () => consulta.sistema, () => consulta.motivo], ([v, sistema, motivo]) => {
  sobre.value = null;
  v?.mostrar({ sistema: sistema ?? null, foco: motivo?.foco ?? [], camara: motivo?.camara });
});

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

.etiquetas, svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.izq, .der { position: absolute; top: 6%; bottom: 8%; display: flex; flex-direction: column; justify-content: space-between; }
.izq { left: 0; align-items: flex-start; }
.der { right: 0; align-items: flex-end; }
.etiquetas button {
  pointer-events: auto; min-height: 42px; padding: 0 0.8rem; font-weight: 600; font-size: 0.92rem;
  border: 1px solid color-mix(in srgb, var(--c) 45%, transparent); border-radius: 9px; background: var(--fondo);
}
.etiquetas button:hover, .etiquetas button.sobre { background: color-mix(in srgb, var(--c) 24%, var(--fondo)); border-color: var(--c); }

.aviso { position: absolute; inset: auto 0 12%; margin: 0; text-align: center; font-size: 0.85rem; color: var(--suave); }
.volver { position: absolute; left: 0; top: 0; min-height: 40px; padding: 0 0.85rem; border: 1px solid var(--borde); border-radius: 9px; background: var(--fondo); font-weight: 600; }
.volver:hover { border-color: var(--acento); }
.credito { position: absolute; left: 0; bottom: 0; margin: 0; font-size: 0.7rem; color: var(--suave); }
.credito a { color: inherit; }

@media (max-width: 560px) {
  .etiquetas button { padding: 0 0.6rem; font-size: 0.84rem; min-height: 40px; }
}
</style>
