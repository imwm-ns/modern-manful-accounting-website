import { describe, expect, it } from "bun:test";
import { getAllPosts, getPost, getAllSlugs } from "./blog";

describe("blog loader", () => {
  it("returns th posts newest-first", async () => {
    const posts = await getAllPosts("th");
    expect(posts.length).toBeGreaterThanOrEqual(3);
    const dates = posts.map((p) => p.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("parses frontmatter for a known post", async () => {
    const post = await getPost("th", "corporate-income-tax-pnd50");
    expect(post).not.toBeNull();
    expect(post?.meta.title).toContain("ภ.ง.ด.50");
    expect(Array.isArray(post?.meta.tags)).toBe(true);
    expect(post?.content).toContain("##");
  });

  it("returns null for an unknown slug", async () => {
    expect(await getPost("th", "does-not-exist")).toBeNull();
  });

  it("lists every (locale, slug) pair", async () => {
    const slugs = await getAllSlugs();
    expect(slugs.some((s) => s.locale === "th")).toBe(true);
    expect(slugs.some((s) => s.locale === "en")).toBe(true);
  });

  it("keeps th and en post slugs in sync", async () => {
    const th = (await getAllPosts("th")).map((p) => p.slug).sort();
    const en = (await getAllPosts("en")).map((p) => p.slug).sort();
    expect(th).toEqual(en);
  });
});
