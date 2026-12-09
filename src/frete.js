const FRETE_PADRAO = 10;
const FRETE_EXPRESSO = 25;

export function calcularFrete(expresso) {
  if (expresso) {
    return FRETE_EXPRESSO;
  }

  return FRETE_PADRAO;
}
