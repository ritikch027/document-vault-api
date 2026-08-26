import { GraphQLError } from "graphql";

export function validateTitle(title: string): void {
  if (!title.trim()) {
    throw new GraphQLError("Title cannot be empty");
  }
}

export function validateContent(content: string): void {
  if (!content.trim()) {
    throw new GraphQLError("Content cannot be empty");
  }
}