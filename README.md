# Crawler

Solução em Node.js + TypeScript que extrai arquivos de uma página alvo, faz o download de todos eles e os empacota em um único arquivo `.zip` disponibilizado via endpoint HTTP.

## Instalação

```bash
npm install
```

## Rodando o projeto

```bash
# desenvolvimento
npm run dev

# produção
npm run build && npm start
```

O servidor sobe em `http://localhost:3000`.

## Uso

```
GET /api/download
```

Ao bater nesse endpoint, o pipeline é executado:

1. A página alvo é lida e os arquivos são identificados.
2. Cada arquivo é baixado para a pasta `downloads/`.
3. Todos os arquivos são compactados em `output/unified.zip`.
4. O `.zip` é retornado como download.

Se algum arquivo individual falhar no download, o processo continua com os demais. Falhas no pipeline geral retornam `500` com mensagem de erro.

## Testes

```bash
npm test
```

## Arquitetura

O projeto segue Clean Architecture com separação em camadas:

- **`domain/`** — entidades e interfaces de repositório. Sem dependências externas.
- **`application/`** — casos de uso que orquestram a lógica de negócio, dependendo apenas das abstrações do domínio.
- **`infrastructure/`** — implementações concretas dos repositórios (`ScraperRepository`, `FileDownloadRepository`, `FileUnifierRepository`), o `HttpClient` singleton e o `CrawlingManager` que conecta os casos de uso.
- **`presentation/`** — controller e rotas Express.
- **`shared/`** — utilitários transversais como o `Logger` singleton.

Essa separação garante que os casos de uso e entidades sejam testáveis de forma isolada, sem dependência de HTTP, disco ou qualquer framework.
