import { GraphQLError } from "graphql";
import { prisma } from "../../db/prisma";

export const documentResolvers = {
  Query: {
    documents: async (
      _: unknown,
      args: {
        collectionId?: string;
        search?: string;
        isArchived?: boolean;
        take?: number;
        cursor?: string;
      },
    ) => {
      const take = args.take ?? 10;

      const docs = await prisma.document.findMany({
        where: {
          ...(args.collectionId && {
            collectionId: args.collectionId,
          }),

          ...(typeof args.isArchived === "boolean" && {
            isArchived: args.isArchived,
          }),

          ...(args.search && {
            OR: [
              {
                title: {
                  contains: args.search,
                  mode: "insensitive",
                },
              },
              {
                content: {
                  contains: args.search,
                  mode: "insensitive",
                },
              },
            ],
          }),
        },

        orderBy: {
          createdAt: "desc",
        },

        take: take + 1,

        cursor: args.cursor
          ? {
              id: args.cursor,
            }
          : undefined,

        skip: args.cursor ? 1 : 0,
      });

      const hasMore = docs.length > take;

      const items = hasMore ? docs.slice(0, take) : docs;

      return {
        items,
        nextCursor: hasMore ? items[items.length - 1]?.id : null,
      };
    },
  },

  Mutation: {
    createDocument: async (
      _: unknown,
      args: {
        title: string;
        content: string;
        tags: string[];
        collectionId: string;
      },
    ) => {
      try {
        if (!args.title.trim()) {
          throw new GraphQLError("Title cannot be empty");
        }

        if (!args.content.trim()) {
          throw new GraphQLError("Content cannot be empty");
        }

        const result = await prisma.document.create({
          data: {
            title: args.title,
            content: args.content,
            tags: args.tags,
            collectionId: args.collectionId,
          },
        });

        return result;
      } catch (error) {
        console.error("CREATE DOCUMENT ERROR:");
        console.error(error);
        throw error;
      }
    },
    updateDocument: async (
      _: unknown,
      args: {
        id: string;
        title?: string;
        content?: string;
        tags?: string[];
        isArchived?: boolean;
      },
    ) => {
      if (args.title !== undefined && !args.title.trim()) {
        throw new GraphQLError("Title cannot be empty");
      }

      if (args.content !== undefined && !args.content.trim()) {
        throw new GraphQLError("Content cannot be empty");
      }

      return prisma.document.update({
        where: {
          id: args.id,
        },
        data: {
          ...(args.title !== undefined && {
            title: args.title,
          }),
          ...(args.content !== undefined && {
            content: args.content,
          }),
          ...(args.tags !== undefined && {
            tags: args.tags,
          }),
          ...(args.isArchived !== undefined && {
            isArchived: args.isArchived,
          }),
        },
      });
    },
    moveDocument: async (
  _: unknown,
  args: {
    id: string;
    collectionId: string;
  }
) => {
  return prisma.document.update({
    where: {
      id: args.id,
    },
    data: {
      collectionId: args.collectionId,
    },
  });
},
deleteDocument: async (
  _: unknown,
  args: {
    id: string;
  }
) => {
  await prisma.document.delete({
    where: {
      id: args.id,
    },
  });

  return true;
},
  },
};
