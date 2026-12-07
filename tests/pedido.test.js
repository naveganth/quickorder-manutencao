import { describe, it, expect, beforeEach } from 'vitest';
import { criarPedido, listarPedidos, limparPedidos } from '../src/pedido.js';

describe('criarPedido', () => {
  beforeEach(() => {
    limparPedidos();
  });

  it('calcula um pedido comum com frete padrao', () => {
    const resultado = criarPedido('Ana', 'comum', [
      { preco: 10, quantidade: 2 },
      { preco: 5, quantidade: 3 }
    ], null, false);

    expect(resultado.sucesso).toBe(true);
    expect(resultado.total).toBe(45);
  });

  it('aplica 10% de desconto para cliente premium', () => {
    const resultado = criarPedido('Beto', 'premium', [
      { preco: 100, quantidade: 1 }
    ], null, false);

    expect(resultado.total).toBe(100);
  });

  it('registra o pedido na lista', () => {
    criarPedido('Ana', 'comum', [{ preco: 10, quantidade: 1 }], null, false);

    expect(listarPedidos()).toHaveLength(1);
  });
});
