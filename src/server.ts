import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { createSchema } from "graphql-yoga";
import { createYoga } from "graphql-yoga";

import { collectionResolvers } from "./graphql/resolvers/collection";
import { documentResolvers } from "./graphql/resolvers/document";

const typeDefs = readFileSync(
  "./src/graphql/schema.graphql",
  "utf8"
);

const yoga = createYoga({
  schema: createSchema({
    typeDefs,
    resolvers: [
      collectionResolvers,
      documentResolvers,
    ],
  }),
});

const server = createServer(yoga);

server.listen(4000, () => {
  console.log(
    "GraphQL running at http://localhost:4000/graphql"
  );
});