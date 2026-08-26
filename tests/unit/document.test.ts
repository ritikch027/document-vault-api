import { describe, expect, it } from "vitest";
import { GraphQLError } from "graphql";
import {
  validateTitle,
  validateContent,
} from "../../src/validation/document";

describe("Document Validation", () => {
  it("should reject empty title", () => {
    expect(() => validateTitle("")).toThrow(
      GraphQLError,
    );
  });

  it("should reject empty content", () => {
    expect(() => validateContent("")).toThrow(
      GraphQLError,
    );
  });

  it("should accept valid values", () => {
    expect(() => validateTitle("Hello")).not.toThrow();
    expect(() => validateContent("World")).not.toThrow();
  });
});