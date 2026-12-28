/** Muelle con amortiguación crítica: cambia de meta a mitad de camino sin saltos. */
export class Muelle {
  private velocidad = 0;

  constructor(public valor: number, public meta = valor) {}

  avanza(dt: number, rigidez = 3.6) {
    const freno = Math.exp(-rigidez * dt);
    const distancia = this.valor - this.meta;
    const empuje = (this.velocidad + rigidez * distancia) * dt;
    this.velocidad = (this.velocidad - rigidez * empuje) * freno;
    this.valor = this.meta + (distancia + empuje) * freno;
  }

  salta() {
    this.valor = this.meta;
    this.velocidad = 0;
  }

  get quieto() {
    return Math.abs(this.valor - this.meta) < 1e-4 && Math.abs(this.velocidad) < 1e-3;
  }
}
