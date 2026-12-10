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
    expect(resultado.subtotal).toBe(35);
    expect(resultado.desconto).toBe(0);
    expect(resultado.frete).toBe(10);
    expect(resultado.total).toBe(45);
  });

  it('aplica 10% de desconto para cliente premium', () => {
    const resultado = criarPedido('Beto', 'premium', [
      { preco: 100, quantidade: 1 }
    ], null, false);

    expect(resultado.desconto).toBe(10);
    expect(resultado.total).toBe(100);
  });

  it('cobra 25 de frete no pedido expresso', () => {
    const resultado = criarPedido('Ana', 'comum', [
      { preco: 100, quantidade: 1 }
    ], null, true);

    expect(resultado.frete).toBe(25);
    expect(resultado.total).toBe(125);
  });

  it('aplica 20% de desconto com o cupom BLACK20', () => {
    const resultado = criarPedido('Ana', 'comum', [
      { preco: 100, quantidade: 1 }
    ], 'BLACK20', false);

    expect(resultado.desconto).toBe(20);
    expect(resultado.total).toBe(90);
  });

  it('aplica somente o maior desconto no premium com BLACK20', () => {
    const resultado = criarPedido('Beto', 'premium', [
      { preco: 100, quantidade: 1 }
    ], 'BLACK20', false);

    expect(resultado.desconto).toBe(20);
    expect(resultado.total).toBe(90);
  });

  it('arredonda o total para duas casas decimais', () => {
    const resultado = criarPedido('Beto', 'premium', [
      { preco: 19.99, quantidade: 3 }
    ], null, false);

    expect(resultado.total).toBe(63.97);
  });

  it('rejeita pedido sem itens', () => {
    expect(() => criarPedido('Ana', 'comum', [], null, false))
      .toThrow('pelo menos um item');
  });

  it('rejeita item com preco menor ou igual a zero', () => {
    expect(() => criarPedido('Ana', 'comum', [
      { preco: 0, quantidade: 1 }
    ], null, false)).toThrow('preco deve ser maior que zero');

    expect(() => criarPedido('Ana', 'comum', [
      { preco: -10, quantidade: 1 }
    ], null, false)).toThrow('preco deve ser maior que zero');
  });

  it('rejeita item com quantidade menor ou igual a zero', () => {
    expect(() => criarPedido('Ana', 'comum', [
      { preco: 10, quantidade: 0 }
    ], null, false)).toThrow('quantidade deve ser maior que zero');

    expect(() => criarPedido('Ana', 'comum', [
      { preco: 10, quantidade: -2 }
    ], null, false)).toThrow('quantidade deve ser maior que zero');
  });

  it('rejeita item com preco ou quantidade que nao seja numero', () => {
    expect(() => criarPedido('Ana', 'comum', [
      { preco: '10', quantidade: 1 }
    ], null, false)).toThrow('devem ser numeros');
  });

  it('nao registra o pedido quando os dados sao invalidos', () => {
    expect(() => criarPedido('Ana', 'comum', [], null, false)).toThrow();
    expect(listarPedidos()).toHaveLength(0);
  });

  it('registra o pedido na lista', () => {
    criarPedido('Ana', 'comum', [{ preco: 10, quantidade: 1 }], null, false);

    expect(listarPedidos()).toHaveLength(1);
  });

  it('limpa os pedidos antes de cada teste', () => {
    criarPedido('Ana', 'comum', [{ preco: 10, quantidade: 1 }], null, false);
    limparPedidos();

    expect(listarPedidos()).toHaveLength(0);
  });

  it('nao deixa a lista de pedidos ser alterada por fora', () => {
    criarPedido('Ana', 'comum', [{ preco: 10, quantidade: 1 }], null, false);

    listarPedidos().push({ cliente: 'Fake' });

    expect(listarPedidos()).toHaveLength(1);
  });
});
