import { describe, expect, it } from "vitest";
import { GraphQLError } from "graphql";
import { validateSlug } from "../../src/validation/slug";

describe("Slug Validation", () => {
  it("should reject invalid slug", () => {
    expect(() =>
      validateSlug("Backend Notes"),
    ).toThrow(GraphQLError);
  });

  it("should accept valid slug", () => {
    expect(() =>
      validateSlug("backend-notes"),
    ).not.toThrow();
  });
});