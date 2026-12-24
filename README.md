# node-typescript-standard

Projeto base de API em Node.js com Express e TypeScript, já configurado com ESLint, Prettier e EditorConfig. É um exercício de curso feito em 2020, atualizado em dezembro de 2026 para as versões estáveis mais recentes das ferramentas.

Tem uma única rota de exemplo: `POST /users`, que devolve o `name` e o `email` recebidos no corpo da requisição.

## Stack

- Node.js 24
- Express 5
- TypeScript 7 (`tsc`)
- ESLint 10 (flat config, em `eslint.config.mjs`) com typescript-eslint e Prettier 3
- tsx para rodar em desenvolvimento com recarga automática (no lugar do ts-node-dev)
- Yarn 1 (classic)

O typescript-eslint ainda depende da API do TypeScript 6, então o `package.json` instala as duas versões lado a lado, como a própria equipe do TypeScript recomenda: o pacote `typescript` aponta para o TypeScript 6 (usado só pelo ESLint) e o `@typescript/native` é o TypeScript 7, dono do comando `tsc`.

A configuração `airbnb-base` do ESLint, usada em 2020, não tem versão para o ESLint 10. No lugar dela entraram as regras recomendadas do ESLint e do typescript-eslint.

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
yarn build                       # compila para a pasta dist
node dist/server.js              # roda a versão compilada
PORT=4000 node dist/server.js    # usa outra porta
```
