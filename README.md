# node-typescript-standard

Projeto base de API em Node.js com Express e TypeScript, já configurado com ESLint, Prettier e EditorConfig. É um exercício de curso feito em 2020, atualizado em dezembro de 2026 para as versões estáveis mais recentes das ferramentas.

Tem uma única rota de exemplo: `POST /users`, que devolve o `name` e o `email` recebidos no corpo da requisição.

## Stack

- Node.js 24
- Express 5
- TypeScript 7 (`tsc`)
- ESLint 10 (flat config, em `eslint.config.mjs`) com typescript-eslint e Prettier 3
- tsx para rodar em desenvolvimento com recarga automática (no lugar do ts-node-dev)
- Vitest 5 e supertest para os testes
- Yarn 1 (classic)

O typescript-eslint ainda depende da API do TypeScript 6, então o `package.json` instala as duas versões lado a lado, como a própria equipe do TypeScript recomenda: o pacote `typescript` aponta para o TypeScript 6 (usado só pelo ESLint) e o `@typescript/native` é o TypeScript 7, dono do comando `tsc`.

A configuração `airbnb-base` do ESLint, usada em 2020, não tem versão para o ESLint 10. No lugar dela entraram as regras recomendadas do ESLint e do typescript-eslint.

## Regras de negócio

| Regra | Onde está no código |
| --- | --- |
| `POST /users` responde 200 com um JSON que tem só o `name` e o `email` recebidos no corpo. | `src/routes/index.ts` |
| Qualquer outro campo enviado é ignorado. | `src/routes/index.ts` |
| Não há validação: nenhum campo é obrigatório e os valores voltam do jeito que chegaram. Campo que não foi enviado não aparece na resposta. | `src/routes/index.ts` |
| Nada é guardado: a rota não grava em banco nem em memória. | `src/routes/index.ts` |
| O corpo só é lido quando vem como JSON (`Content-Type: application/json`). Sem corpo, ou com corpo em outro formato, a resposta é `{}`. | `express.json()` em `src/app.ts` e `request.body ?? {}` em `src/routes/index.ts` |
| JSON inválido recebe 400. | `express.json()` em `src/app.ts` |
| Só existe essa rota. Qualquer outro caminho ou método recebe 404. | `src/app.ts` |
| O servidor sobe na porta da variável `PORT` ou, se ela não existir, na 3333, e escreve `Server started !` no console. | `src/server.ts` |

## Como rodar

```bash
yarn              # instala as dependências
yarn dev:server   # sobe o servidor em http://localhost:3333 e recarrega a cada alteração
```

Para testar a rota:

```bash
curl -X POST http://localhost:3333/users \
  -H 'Content-Type: application/json' \
  -d '{"name": "Paulo", "email": "paulo@exemplo.com"}'
```

Outros comandos:

```bash
yarn lint                        # ESLint + Prettier
yarn test                        # testes com relatório de cobertura
yarn build                       # compila para a pasta dist
node dist/server.js              # roda a versão compilada
PORT=4000 node dist/server.js    # usa outra porta
```

## Testes

```bash
yarn test
```

Os testes ficam na pasta `tests` e usam Vitest com supertest: chamam a aplicação de verdade (`src/app.ts`) e conferem as respostas descritas na tabela acima. O comando também mede a cobertura de todos os arquivos de `src`, sem exceções, e falha se instruções, desvios, funções ou linhas ficarem abaixo de 99% (limites em `vitest.config.mts`).

Para os testes poderem usar a aplicação sem abrir uma porta, `src/app.ts` monta o Express e `src/server.ts` só chama o `listen`.
