import {
  ACESFilmicToneMapping, AmbientLight, Color, DirectionalLight, Group, HemisphereLight, PerspectiveCamera, Raycaster, Scene,
  Vector2, Vector3, WebGLRenderer,
} from 'three';
import type { Camara, SistemaId } from '../../dominio/motivo';
import type { Anclas, CrearVisor, Vista } from '../../puertos/VisorCuerpo';
import { cargarCuerpo, type Organo } from './cuerpo';
import { escucharGestos } from './gestos';
import { Muelle } from './Muelle';

const CUERPO_ENTERO: Camara = { y: 0.85, alto: 1.86 };
const SEGUNDOS_ACTIVO = 25;
const rad = (grados: number) => (grados * Math.PI) / 180;

function crearLuces() {
  const principal = new DirectionalLight('#fff3e6', 2.5);
  principal.position.set(-1.4, 1.6, 2);
  const contraluz = new DirectionalLight('#e6f4ff', 1.6);
  contraluz.position.set(1.8, 0.8, -2.2);
  return new Group().add(principal, contraluz, principal.target, contraluz.target);
}

/** Adaptador: dibuja el cuerpo con three.js. */
export const crearVisorThree: CrearVisor = async (canvas, sistemas, eventos) => {
  const marco = canvas.parentElement!;
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const { grupo, organos, piel, pielMaterial } = await cargarCuerpo(`${import.meta.env.BASE_URL}cuerpo.glb`, eventos.progreso);
  const luces = crearLuces();
  const escena = new Scene();
  escena.add(grupo, luces, new AmbientLight('#ffffff', 0.7), new HemisphereLight('#ffffff', '#9fb8b4', 1.2));

  // ── Estado ──
  const camara = new PerspectiveCamera(24, 1, 0.05, 30);
  const centroX = new Muelle(0);
  const centroY = new Muelle(CUERPO_ENTERO.y);
  const distancia = new Muelle(9);
  const giro = new Muelle(rad(-70), 0);
  const elevacion = new Muelle(0.05);
  const muelles = [centroX, centroY, distancia, giro, elevacion];
  const pielMeta = { color: new Color(), contorno: 0, base: 0 };
  let vista: Vista = { sistema: null, foco: [] };
  let encuadre = CUERPO_ENTERO;
  let resaltado: SistemaId | null = null;
  let deNoche = false;

  // ── Qué se ve ──
  function distanciaPara({ alto }: Camara) {
    const tangente = Math.tan(rad(camara.fov / 2));
    const ancho = alto > 1.5 ? 0.98 : alto * 0.55;
    return Math.max((alto * 1.08) / 2 / tangente, ancho / 2 / (tangente * camara.aspect));
  }

  function encuadrar() {
    encuadre = vista.camara ?? vista.sistema?.camara ?? CUERPO_ENTERO;
    centroX.meta = encuadre.x ?? 0;
    centroY.meta = encuadre.y;
    distancia.meta = distanciaPara(encuadre);
    elevacion.meta = encuadre.alto > 1.5 ? 0.03 : 0.1;
    // Por el camino más corto
    const destino = rad(encuadre.giro ?? 0);
    const vuelta = 2 * Math.PI;
    giro.meta = destino + Math.round((giro.valor - destino) / vuelta) * vuelta;
  }

  function iluminarEnGeneral(o: Organo, piezas?: string[]) {
    const elegido = piezas?.includes(o.nombre);
    if (o.sistema === 'musculo') o.opacidadMeta = elegido ? 0.95 : 0.16;
    else o.opacidadMeta = piezas && !elegido ? 0.28 : 1;
    o.luzMeta = elegido ? 0.32 : 0.04;
  }

  function iluminarEnSistema(o: Organo, piezas: string[]) {
    const enFoco = vista.foco.includes(o.nombre);
    const dentro = enFoco || piezas.includes(o.nombre);
    if (!dentro) o.opacidadMeta = 0.05;
    else o.opacidadMeta = vista.foco.length && !enFoco ? 0.2 : 1;
    o.luzMeta = enFoco ? 0.34 : dentro ? 0.08 : 0;
  }

  function iluminar() {
    const { sistema } = vista;
    const piezas = sistemas.find((s) => s.id === resaltado)?.piezas;
    for (const o of organos) sistema ? iluminarEnSistema(o, sistema.piezas) : iluminarEnGeneral(o, piezas);

    const esPiel = sistema?.id === 'piel' || vista.foco.includes('piel');
    if (deNoche) pielMeta.color.set(esPiel ? '#5fd0be' : '#7fb9c4');
    else pielMeta.color.set(esPiel ? '#0b6b62' : '#3d6f78');
    pielMeta.contorno = esPiel ? 1 : sistema ? 0.5 : 0.75;
    pielMeta.base = esPiel ? 0.2 : sistema ? 0.03 : 0.06;
  }

  // ── Fotograma ──
  function moverCamara(t: number) {
    const vaiven = sinMovimiento ? 0 : Math.sin(t * 0.45) * (vista.sistema ? 0.1 : 0.16);
    const angulo = giro.valor + vaiven;
    const radio = Math.cos(elevacion.valor) * distancia.valor;
    camara.position.set(
      centroX.valor + Math.sin(angulo) * radio,
      centroY.valor + Math.sin(elevacion.valor) * distancia.valor,
      Math.cos(angulo) * radio,
    );
    camara.lookAt(centroX.valor, centroY.valor, 0);
    // Las luces giran con la cámara: el órgano enfocado siempre queda bien iluminado
    luces.position.set(centroX.valor, centroY.valor, 0);
    luces.rotation.y = angulo;
  }

  function pintarOrganos(t: number, mezcla: number) {
    const pulso = sinMovimiento ? 1 : 0.55 + 0.75 * (0.5 + 0.5 * Math.sin(t * 2.6));
    for (const o of organos) {
      o.opacidad += (o.opacidadMeta - o.opacidad) * mezcla;
      o.luz += (o.luzMeta - o.luz) * mezcla;
      const opaco = o.opacidad > 0.985;
      if (o.material.transparent === opaco) {
        o.material.transparent = !opaco;
        o.material.needsUpdate = true;
      }
      o.material.opacity = opaco ? 1 : o.opacidad;
      o.material.depthWrite = o.opacidad > 0.55;
      o.material.emissiveIntensity = o.luz * (o.luzMeta > 0.2 ? pulso : 1);
      o.malla.renderOrder = opaco ? 0 : 5;
    }
  }

  function pintarPiel(t: number, mezcla: number) {
    const { color, contorno, base, barrido } = pielMaterial.uniforms;
    color.value.lerp(pielMeta.color, mezcla);
    contorno.value += (pielMeta.contorno - contorno.value) * mezcla;
    base.value += (pielMeta.base - base.value) * mezcla;
    barrido.value = sinMovimiento || vista.sistema ? -1 : ((t * 0.32) % 2.6) - 0.3;
  }

  function latirYRespirar(t: number) {
    const fase = (t * 1.15) % 1;
    const golpe = (centro: number, ancho: number) => Math.exp(-(((fase - centro) / ancho) ** 2));
    const latido = 1 + 0.045 * golpe(0.1, 0.07) + 0.025 * golpe(0.32, 0.08);
    const aire = 0.018 * Math.sin(t * 1.5);
    for (const o of organos) {
      if (o.nombre === 'cardio_corazon' || o.nombre === 'cardio_coronarias') o.eje.scale.setScalar(latido);
      if (o.nombre === 'resp_pulmones') o.eje.scale.set(1 + aire, 1 + aire * 0.6, 1 + aire);
    }
  }

  const punto = new Vector3();
  function avisarAnclas() {
    const posiciones: Anclas = {};
    for (const s of sistemas) {
      if (!s.etiqueta) continue;
      punto.set(...s.etiqueta.ancla).project(camara);
      posiciones[s.id] = { x: ((punto.x + 1) / 2) * marco.clientWidth, y: ((1 - punto.y) / 2) * marco.clientHeight };
    }
    eventos.anclas(posiciones);
  }

  // ── Bucle: se duerme cuando no queda nada que mover ──
  let peticion = 0;
  let previo = 0;
  let tiempo = 0;
  let activoHasta = 0;

  function despertar() {
    activoHasta = performance.now() + SEGUNDOS_ACTIVO * 1000;
    if (peticion) return;
    previo = performance.now();
    peticion = requestAnimationFrame(fotograma);
  }

  function fotograma(ahora: number) {
    const dt = Math.min(0.05, Math.max(0.001, (ahora - previo) / 1000));
    previo = ahora;
    tiempo += dt;
    const mezcla = sinMovimiento ? 1 : 1 - Math.exp(-dt * 6);

    for (const m of muelles) sinMovimiento ? m.salta() : m.avanza(dt);
    moverCamara(tiempo);
    pintarOrganos(tiempo, mezcla);
    pintarPiel(tiempo, mezcla);
    if (!sinMovimiento) latirYRespirar(tiempo);
    renderer.render(escena, camara);
    if (!vista.sistema) avisarAnclas();

    const sigue = muelles.some((m) => !m.quieto) || (!sinMovimiento && ahora < activoHasta);
    peticion = sigue ? requestAnimationFrame(fotograma) : 0;
  }

  // ── Interacción ──
  const rayo = new Raycaster();
  function sistemaEn({ clientX, clientY }: PointerEvent): SistemaId | null {
    const r = canvas.getBoundingClientRect();
    rayo.setFromCamera(new Vector2(((clientX - r.left) / r.width) * 2 - 1, 1 - ((clientY - r.top) / r.height) * 2), camara);
    const visceras = organos.filter((o) => o.sistema !== 'musculo');
    const [viscera] = rayo.intersectObjects(visceras.map((o) => o.malla), false);
    if (viscera) return visceras.find((o) => o.malla === viscera.object)!.sistema;
    // Fuera de las vísceras: cabeza, neuro; el resto, músculo y hueso
    const [superficie] = rayo.intersectObject(piel, false);
    if (!superficie) return null;
    return superficie.point.y > 1.5 ? 'neuro' : 'musculo';
  }

  function resaltar(id: SistemaId | null) {
    if (vista.sistema || id === resaltado) return;
    resaltado = id;
    iluminar();
    despertar();
  }

  function pasar(id: SistemaId | null) {
    if (vista.sistema || id === resaltado) return;
    resaltar(id);
    eventos.sobre(id);
    canvas.style.cursor = id ? 'pointer' : '';
  }

  escucharGestos(canvas, {
    arrastrar(pixeles) {
      giro.meta -= pixeles * 0.009;
      giro.salta();
      despertar();
    },
    tocar(e) {
      const id = sistemaEn(e);
      if (id) eventos.elegir(id);
    },
    pasar: (e) => { if (!vista.sistema) pasar(sistemaEn(e)); },
    salir: () => pasar(null),
  });

  new ResizeObserver(() => {
    const { clientWidth: ancho, clientHeight: alto } = marco;
    if (!ancho || !alto) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(ancho, alto, false);
    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();
    distancia.meta = distanciaPara(encuadre);
    despertar();
  }).observe(marco);

  return {
    mostrar(nueva) {
      vista = nueva;
      resaltado = null;
      canvas.style.cursor = '';
      encuadrar();
      iluminar();
      despertar();
    },
    resaltar,
    iluminar(noche) {
      deNoche = noche;
      iluminar();
      despertar();
    },
  };
};
