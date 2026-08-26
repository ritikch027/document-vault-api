import { GraphQLError } from "graphql";
import { prisma } from "../../db/prisma";

export const collectionResolvers = {
  Query: {
    collections: async () => {
      return prisma.collection.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });
    },

    collection: async (
      _: unknown,
      args: { id: string }
    ) => {
      return prisma.collection.findUnique({
        where: {
          id: args.id,
        },
        include: {
          documents: true,
        },
      });
    },
  },

  Mutation: {
    createCollection: async (
      _: unknown,
      args: {
        name: string;
        slug: string;
      }
    ) => {
      const slugRegex = /^[a-z0-9-]+$/;

      if (!slugRegex.test(args.slug)) {
        throw new GraphQLError("Invalid slug format");
      }

      return prisma.collection.create({
        data: {
          name: args.name,
          slug: args.slug,
        },
      });
    },
  },
};