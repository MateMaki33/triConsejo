interface Gestos {
  arrastrar(pixeles: number): void;
  tocar(e: PointerEvent): void;
  pasar(e: PointerEvent): void;
  salir(): void;
}

/** Distingue arrastrar de tocar, con ratón y con el dedo. */
export function escucharGestos(canvas: HTMLCanvasElement, gestos: Gestos) {
  const UMBRAL = 6;
  let inicio: { x: number; y: number } | null = null;
  let previo = 0;
  let arrastrando = false;

  canvas.addEventListener('pointerdown', (e) => {
    inicio = { x: e.clientX, y: e.clientY };
    previo = e.clientX;
    arrastrando = false;
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!inicio) {
      if (e.pointerType === 'mouse') gestos.pasar(e);
      return;
    }
    if (!arrastrando && Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) > UMBRAL) {
      arrastrando = true;
      canvas.setPointerCapture(e.pointerId);
    }
    if (arrastrando) {
      gestos.arrastrar(e.clientX - previo);
      previo = e.clientX;
    }
  });
  canvas.addEventListener('pointerup', (e) => {
    if (inicio && !arrastrando) gestos.tocar(e);
    inicio = null;
  });
  canvas.addEventListener('pointercancel', () => { inicio = null; });
  canvas.addEventListener('pointerleave', () => {
    if (!arrastrando) inicio = null;
    gestos.salir();
  });
}
