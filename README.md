# Kriup

Plataforma de infoprodutos com criação guiada, venda única e assinatura mensal, área de membros, divisão de coprodução, reembolso com prazos, extrato auditável e operação de suporte (MVP acadêmico). Documentação completa em [`docs/`](docs/README.md) e estado atual em [`docs/status.md`](docs/status.md).

Repositório: <https://github.com/kitsuneislife/kriup>. Quadro do projeto no Trello: <https://trello.com/b/eCZtlNHZ/kriup>.

## Requisitos

Node 22 ou mais novo, pnpm 11 e Docker.

## Rodar rápido (só com Docker)

Em outro computador basta ter o [Docker](https://www.docker.com/products/docker-desktop/) instalado e aberto. Na pasta do projeto:

- macOS ou Linux: `./start-demo.sh`
- Windows: dois cliques em `start-demo.cmd`

Na primeira vez leva alguns minutos (baixa as imagens e compila). O script sobe o banco e o app, aplica as migrações, cria as contas de demonstração e abre <http://localhost:3000/login>. Para usar outra porta, defina `KRIUP_PORT` antes (por exemplo `KRIUP_PORT=3001 ./start-demo.sh`). Para desligar:

```bash
docker compose -f docker-compose.demo.yml down
```

Os dados ficam guardados para a próxima vez; `down -v` apaga tudo e recomeça do zero. Quer que o Claude faça isso por você? Use o prompt de [`PROMPT.md`](PROMPT.md).

## Primeiros passos (desenvolvimento)

```bash
pnpm install
cp .env.example .env
pnpm db:up
pnpm db:migrate
pnpm db:seed
pnpm dev
```

O Postgres local usa a porta **5433** (a 5432 costuma estar ocupada por uma instalação nativa). Se a 5433 também estiver ocupada, troque `DB_PORT` e a porta do `DATABASE_URL` no `.env`.

### Contas de demonstração

`pnpm db:seed` (e o `start-demo`) cria quatro contas com uma pequena história (curso publicado com duas vendas, pedido de reembolso, chamado aberto, convite de coprodução, mentoria em rascunho e saque em análise). Rodar de novo não duplica nada. Entre em <http://localhost:5173/login> (ou <http://localhost:3000/login> no `start-demo`) com a senha `kriup1234`:

| Perfil     | E-mail                  |
| ---------- | ----------------------- |
| Produtor   | `produtor@kriup.test`   |
| Aluno      | `aluno@kriup.test`      |
| Coprodutor | `coprodutor@kriup.test` |
| Suporte    | `suporte@kriup.test`    |

`pnpm test:int` esvazia o banco de desenvolvimento; depois dele, rode `pnpm db:seed` de novo.

Por padrão, o `.env` roda com o meio de pagamento simulado (`/dev/payments/...`) e registra os e-mails no console. Para usar provedores reais, preencha opcionalmente `ASAAS_API_KEY` (e `ASAAS_BASE_URL`) e `RESEND_API_KEY` + `EMAIL_FROM` (ver [`docs/tecnico/pagamentos.md`](docs/tecnico/pagamentos.md)).

## Comandos

| Comando            | O que faz                                                                   |
| ------------------ | --------------------------------------------------------------------------- |
| `pnpm dev`         | Servidor de desenvolvimento                                                 |
| `pnpm lint`        | Prettier e ESLint                                                           |
| `pnpm format`      | Formata o repositório com Prettier                                          |
| `pnpm check`       | Tipos (`svelte-kit sync` + `svelte-check`, TypeScript `strict`)             |
| `pnpm test`        | Testes unitários e de propriedade (sem banco)                               |
| `pnpm test:int`    | Testes de integração com Postgres (exigem `pnpm db:up` e `pnpm db:migrate`) |
| `pnpm test:e2e`    | Testes de ponta a ponta com Playwright em desktop e 375 px                  |
| `pnpm test:review` | Build de produção + revisão de LCP e capturas finais com Playwright         |
| `pnpm db:generate` | Gera migração a partir de `src/lib/server/db/schema.ts`                     |
| `pnpm db:migrate`  | Aplica migrações (`0000` a `0005`, incluindo os 4 modelos de produto)       |
| `pnpm build`       | Build de produção                                                           |
| `pnpm demo:zip`    | Gera `dist/kriup.zip` para rodar em outro computador (ver acima)            |

O CI (`.github/workflows/ci.yml`) roda lint, check, testes unitários, migração, testes de integração e build, e em paralelo os testes de ponta a ponta.

Os testes de ponta a ponta usam um banco próprio ao lado do de desenvolvimento (`app_e2e`), criado, migrado e esvaziado a cada execução, e sobem o servidor na porta `E2E_PORT` (padrão 4173). Na primeira vez, instale o navegador com `pnpm exec playwright install chromium`.

## Estrutura

```
src/lib/domain/   regras de negócio puras e testadas (centavos, basis points, prazos)
src/lib/server/   banco (Drizzle), autenticação/LGPD, serviços, Asaas e Resend
src/lib/ui/       kit próprio de componentes acessíveis (temas claro e escuro)
src/routes/       páginas públicas, áreas autenticadas por perfil e rotas de API
e2e/              jornadas Playwright, acessibilidade (axe) e varredura de acesso
drizzle/          migrações SQL versionadas e semeadura de modelos
docs/             documentação de produto, engenharia e design em português
```

Código em inglês, documentação e interface em português: ver [`docs/tecnico/convencoes.md`](docs/tecnico/convencoes.md).
