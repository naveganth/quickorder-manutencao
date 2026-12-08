import { validarPedido } from './validacao.js';

const pedidos = [];

export function criarPedido(cliente, tipoCliente, itens, cupom, expresso) {
  validarPedido(cliente, tipoCliente, itens);

  let total = 0;
  for (let i = 0; i < itens.length; i++) {
    total = total + itens[i].preco * itens[i].quantidade;
  }
  // Os descontos nao acumulam: vale sempre o maior.
  let desconto = 0;
  if (tipoCliente === 'premium') desconto = 0.10;
  if (cupom === 'BLACK20' && 0.20 > desconto) desconto = 0.20;
  total = total - total * desconto;
  if (expresso) total = total + 25;
  else total = total + 10;

  const pedido = { cliente, tipoCliente, itens, cupom,
    expresso, total: Number(total.toFixed(2)) };
  pedidos.push(pedido);
  return { sucesso: true, total: pedido.total };
}

export function listarPedidos() { return pedidos; }
export function limparPedidos() { pedidos.length = 0; }
