const DESCONTO_PREMIUM = 0.10;
const DESCONTO_BLACK20 = 0.20;

// Os descontos nao acumulam: retorna sempre a maior taxa aplicavel.
export function calcularDesconto(tipoCliente, cupom) {
  let desconto = 0;

  if (tipoCliente === 'premium') {
    desconto = DESCONTO_PREMIUM;
  }

  if (cupom === 'BLACK20' && DESCONTO_BLACK20 > desconto) {
    desconto = DESCONTO_BLACK20;
  }

  return desconto;
}
