import { validarPedido } from './validacao.js';
import { calcularDesconto } from './desconto.js';
import { calcularFrete } from './frete.js';
import { salvarPedido, listarPedidos, limparPedidos } from './repositorio.js';

export { listarPedidos, limparPedidos };

export function criarPedido(cliente, tipoCliente, itens, cupom, expresso) {
  validarPedido(cliente, tipoCliente, itens);

  let subtotal = 0;
  for (const item of itens) {
    subtotal = subtotal + item.preco * item.quantidade;
  }

  const desconto = subtotal * calcularDesconto(tipoCliente, cupom);
  const frete = calcularFrete(expresso);
  const total = subtotal - desconto + frete;

  const pedido = {
    cliente,
    tipoCliente,
    itens,
    cupom,
    expresso,
    subtotal: Number(subtotal.toFixed(2)),
    desconto: Number(desconto.toFixed(2)),
    frete,
    total: Number(total.toFixed(2))
  };

  salvarPedido(pedido);

  return {
    sucesso: true,
    subtotal: pedido.subtotal,
    desconto: pedido.desconto,
    frete: pedido.frete,
    total: pedido.total
  };
}
