import { describe, expect, it } from "vitest";
import { parseAuthRedirect, validateAuthFields } from "@/lib/auth";

describe("authentication rules", () => {
  it("allows only known internal post-sign-in routes", () => {
    expect(parseAuthRedirect("/games")).toBe("/games");
    expect(parseAuthRedirect("https://example.com")).toBeUndefined();
    expect(parseAuthRedirect("//example.com")).toBeUndefined();
    expect(parseAuthRedirect("/unknown")).toBeUndefined();
  });

  it("requires a name, valid email, and eight-character password at sign up", () => {
    const valid = { mode: "signup" as const, name: "Aida", email: "aida@example.com", password: "eightchars" };
    expect(validateAuthFields(valid)).toBeNull();
    expect(validateAuthFields({ ...valid, name: " " })).toBe("nameRequired");
    expect(validateAuthFields({ ...valid, email: "not-an-email" })).toBe("emailInvalid");
    expect(validateAuthFields({ ...valid, password: "short" })).toBe("passwordMin");
  });
});
