import { Color, DoubleSide, MeshStandardMaterial, ShaderMaterial } from 'three';

const COLOR: Record<string, string> = {
  neuro_cerebro: '#b9a3f5', neuro_cerebelo: '#8f78e0', neuro_medula: '#d6c8ff', neuro_nervios: '#c4b5fd',
  cardio_corazon: '#d9463f', cardio_coronarias: '#ffb199', cardio_arterias: '#ef4b45', cardio_venas: '#4f7be0',
  resp_pulmones: '#6fc3e6', resp_via: '#bfeaf7',
  dig_higado: '#a8432f', dig_vesicula: '#5fae57', dig_estomago: '#ef9a6a', dig_pancreas: '#f2c462',
  dig_delgado: '#f0a58c', dig_colon: '#d97d55', dig_bazo: '#8d3b58',
  uro_rinones: '#c2562f', uro_via: '#f3dc6b', orl_garganta: '#f07fae', musc_huesos: '#e9dfca', musc_columna: '#f3ead7',
};

export function materialOrgano(nombre: string) {
  const color = COLOR[nombre] ?? '#cccccc';
  return new MeshStandardMaterial({
    color, emissive: color, emissiveIntensity: 0, roughness: 0.52, metalness: 0.04, side: DoubleSide, transparent: true, opacity: 0,
  });
}

/** Piel de lámina anatómica: solo se tiñe el contorno, con una banda que recorre el cuerpo. */
export const materialPiel = () => new ShaderMaterial({
  transparent: true,
  premultipliedAlpha: true,
  depthWrite: false,
  uniforms: {
    color: { value: new Color('#3d6f78') },
    contorno: { value: 0.9 },
    base: { value: 0.035 },
    barrido: { value: -1 },
  },
  vertexShader: `
    varying vec3 vNormal; varying vec3 vVista; varying float vAltura;
    void main() {
      vec4 p = modelViewMatrix * vec4(position, 1.);
      vVista = -normalize(p.xyz);
      vNormal = normalize(normalMatrix * normal);
      vAltura = (modelMatrix * vec4(position, 1.)).y;
      gl_Position = projectionMatrix * p;
    }`,
  fragmentShader: `
    uniform vec3 color; uniform float contorno; uniform float base; uniform float barrido;
    varying vec3 vNormal; varying vec3 vVista; varying float vAltura;
    void main() {
      float borde = pow(1. - abs(dot(normalize(vNormal), normalize(vVista))), 2.4);
      float banda = exp(-pow((vAltura - barrido) / .035, 2.));
      float tinta = clamp(borde * contorno + base + banda * .12, 0., 1.);
      gl_FragColor = linearToOutputTexel(vec4(color, 1.)) * tinta;
    }`,
});
