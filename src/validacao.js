export function validarPedido(cliente, tipoCliente, itens) {
  if (typeof cliente !== 'string' || cliente.trim() === '') {
    throw new Error('Cliente invalido: informe o nome do cliente.');
  }

  if (tipoCliente !== 'comum' && tipoCliente !== 'premium') {
    throw new Error('Tipo de cliente invalido: use "comum" ou "premium".');
  }

  if (!Array.isArray(itens) || itens.length === 0) {
    throw new Error('Pedido invalido: informe pelo menos um item.');
  }

  for (const item of itens) {
    const precoValido = Number.isFinite(item?.preco);
    const quantidadeValida = Number.isFinite(item?.quantidade);

    if (!precoValido || !quantidadeValida) {
      throw new Error('Item invalido: preco e quantidade devem ser numeros.');
    }

    if (item.preco <= 0) {
      throw new Error('Item invalido: o preco deve ser maior que zero.');
    }

    if (item.quantidade <= 0) {
      throw new Error('Item invalido: a quantidade deve ser maior que zero.');
    }
  }
}
