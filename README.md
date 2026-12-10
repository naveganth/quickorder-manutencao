# QuickOrder - manutencao do modulo de pedidos

Atividade pratica avaliativa da disciplina de Engenharia de Software (prof. Jonathas Walbert).

O projeto simula o modulo de pedidos da empresa QuickOrder. Ele calcula o total de um pedido a
partir do cliente, dos itens, de um cupom opcional e da modalidade de entrega, e guarda os pedidos
criados em memoria.

## Requisitos

- Node.js 18 ou superior
- npm

## Instalacao

```bash
npm install
```

## Executar os testes

```bash
npm test
```

## Estrutura

```
src/
  pedido.js       # monta o pedido e devolve o resultado
  validacao.js    # valida cliente, tipo de cliente e itens
  desconto.js     # calcula a maior taxa de desconto aplicavel
  frete.js        # define o valor do frete
  repositorio.js  # guarda e lista os pedidos
tests/
  pedido.test.js  # testes das regras de negocio
docs/
  enunciado.pdf              # proposta da atividade
  RELATORIO.md               # relatorio da manutencao
  Relatorio_QuickOrder.pdf   # versao em PDF do relatorio
  evidencias/                # saidas dos testes antes e depois
```

## Regras de negocio

| Regra | Descricao |
| ----- | --------- |
| R1 | O pedido precisa ter pelo menos um item. |
| R2 | Preco e quantidade de cada item devem ser maiores que zero. |
| R3 | Cliente premium recebe 10% de desconto. |
| R4 | O cupom BLACK20 da 20% e os descontos nao acumulam (vale o maior). |
| R5 | Frete padrao custa R$ 10,00 e expresso custa R$ 25,00. |
| R6 | O total e arredondado para duas casas decimais. |
| R7 | Dados invalidos geram erro claro e nenhum pedido e registrado. |

## Uso

```js
import { criarPedido } from './src/pedido.js';

const resultado = criarPedido(
  'Ana',
  'comum',
  [{ preco: 50, quantidade: 1 }],
  'BLACK20',
  false
);

// { sucesso: true, subtotal: 50, desconto: 10, frete: 10, total: 50 }
```
