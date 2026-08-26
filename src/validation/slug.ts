import { GraphQLError } from "graphql";

export function validateSlug(slug: string): void {
  const regex = /^[a-z0-9-]+$/;

  if (!regex.test(slug)) {
    throw new GraphQLError("Invalid slug format");
  }
}