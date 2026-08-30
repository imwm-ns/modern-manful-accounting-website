import { describe, expect, it } from "bun:test";
import th from "../messages/th.json";
import en from "../messages/en.json";

/** Recursively collect every leaf key path + whether the value is an array. */
function shape(obj: unknown, prefix = ""): Map<string, "string" | "array" | "number"> {
  const out = new Map<string, "string" | "array" | "number">();
  if (Array.isArray(obj)) {
    out.set(prefix, "array");
    obj.forEach((v, i) => {
      for (const [k, t] of shape(v, `${prefix}[${i}]`)) out.set(k, t);
    });
  } else if (obj && typeof obj === "object") {
    for (const [key, value] of Object.entries(obj)) {
      const p = prefix ? `${prefix}.${key}` : key;
      if (value && typeof value === "object") {
        for (const [k, t] of shape(value, p)) out.set(k, t);
      } else {
        out.set(p, typeof value === "number" ? "number" : "string");
      }
    }
  }
  return out;
}

describe("message catalog parity (th ↔ en)", () => {
  const thShape = shape(th);
  const enShape = shape(en);

  it("has the same set of key paths in both locales", () => {
    const missingInEn = [...thShape.keys()].filter((k) => !enShape.has(k));
    const missingInTh = [...enShape.keys()].filter((k) => !thShape.has(k));
    expect({ missingInEn, missingInTh }).toEqual({
      missingInEn: [],
      missingInTh: [],
    });
  });

  it("has matching array lengths for every array key", () => {
    const mismatches: string[] = [];
    for (const [k, t] of thShape) {
      if (t === "array" && enShape.get(k) !== "array") mismatches.push(k);
    }
    expect(mismatches).toEqual([]);
  });
});
