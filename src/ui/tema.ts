import { ref } from 'vue';

const CLAVE = 'color-scheme';
const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')!;
const barra = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!;
const sistema = matchMedia('(prefers-color-scheme: dark)');

/** Si se ve en oscuro, por el sistema o porque se ha elegido. */
export const oscuro = ref(false);

function aplicar(elegido: string | null) {
  meta.content = elegido ?? 'light dark';
  oscuro.value = elegido ? elegido === 'dark' : sistema.matches;
  barra.content = oscuro.value ? '#0e2220' : '#dce8e5';
}

/** Pasa al contrario del que se ve. Si coincide con el sistema, deja de fijarlo y vuelve a seguirlo. */
export function cambiarTema() {
  const nuevo = oscuro.value ? 'light' : 'dark';
  const elegido = (nuevo === 'dark') === sistema.matches ? null : nuevo;
  aplicar(elegido);
  try {
    elegido ? localStorage.setItem(CLAVE, elegido) : localStorage.removeItem(CLAVE);
  } catch { /* Sin almacenamiento, dura lo que la visita */ }
}

const fijado = () => (meta.content === 'light dark' ? null : meta.content);
aplicar(fijado());
sistema.addEventListener('change', () => aplicar(fijado()));
addEventListener('storage', (e) => { if (e.key === CLAVE) aplicar(e.newValue); });
