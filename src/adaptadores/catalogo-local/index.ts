import type { CatalogoConsejos } from '../../puertos/CatalogoConsejos';
import { FUENTES } from './fuentes';
import { MOTIVOS } from './motivos';
import { SISTEMAS } from './sistemas';

/** Adaptador: el catálogo viaja dentro de la propia aplicación. */
export const catalogoLocal: CatalogoConsejos = {
  sistemas: SISTEMAS,
  motivos: MOTIVOS,
  fuentes: FUENTES,
  frecuentes: [
    'vomitos', 'sincope', 'dolor-abdominal', 'dolor-toracico', 'disnea', 'mareo',
    'fiebre-adulto', 'fiebre-nino', 'cefalea', 'diarrea', 'caida-anciano', 'ansiedad',
  ],
};
