import { describe, expect, it } from "vitest";
import { prisma } from "../../src/db/prisma";

describe("Document Vault Integration", () => {
  it("should create collection and document", async () => {
    const collection =
      await prisma.collection.create({
        data: {
          name: "Test Collection",
          slug: `test-${Date.now()}`,
        },
      });

    const document =
      await prisma.document.create({
        data: {
          title: "Test Document",
          content: "Integration Test",
          tags: ["test"],
          collectionId: collection.id,
        },
      });

    const fetched =
      await prisma.collection.findUnique({
        where: {
          id: collection.id,
        },
        include: {
          documents: true,
        },
      });

    expect(fetched).not.toBeNull();
    expect(
      fetched?.documents.length,
    ).toBeGreaterThan(0);

    expect(
      fetched?.documents[0]?.id,
    ).toBe(document.id);
  });
});