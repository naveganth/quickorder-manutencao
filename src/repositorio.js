const pedidos = [];

export function salvarPedido(pedido) {
  pedidos.push(pedido);
}

export function listarPedidos() {
  return [...pedidos];
}

export function limparPedidos() {
  pedidos.length = 0;
}
