import { prisma } from "../db/prisma";

export interface GraphQLContext {
  prisma: typeof prisma;
}

export function createContext(): GraphQLContext {
  return {
    prisma,
  };
}