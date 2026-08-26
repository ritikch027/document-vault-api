# Document Vault API

GraphQL API built with Bun, TypeScript, GraphQL Yoga, Prisma, and PostgreSQL.

## Setup

```bash
docker compose up -d && bun install && bun run gendb && bun run dev
```

GraphQL endpoint:

```text
http://localhost:4000/graphql
```

## Features

- Create and manage collections and documents
- Move documents between collections
- Search documents by title or content
- Filter documents by collection and archived state
- Cursor-based pagination (`take` / `cursor`)
- GraphQL validation errors for invalid slugs, empty titles, and empty contents
- Unit and integration tests

## Running Tests

```bash
bun test
```

## Future Improvements

- Authentication and authorization
- PostgreSQL full-text search
- Soft deletes
- Audit history and versioning

Submission branch for BurdenOff take-home assignment.