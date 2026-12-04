import { describe, expect, it } from "vitest";
import { clean, contactSchema, guestbookSchema } from "../src/lib/validate";
import { hashIp } from "../src/lib/ip";
import { safeGithubUser } from "../src/lib/github";
import { isRateLimited, readSafeJson, verifySameOrigin } from "../src/lib/request-guard";
import { COPY, t } from "../src/lib/copy";
import { WORKS } from "../src/data/works";

describe("clean()", () => {
  it("strips control characters but keeps newlines", () => {
    expect(clean("hi\u0000 there\u0007\nline2")).toBe("hi there\nline2");
  });
  it("collapses runs of blank lines", () => {
    expect(clean("a\n\n\n\n\n\nb")).toBe("a\n\n\nb");
  });
});

describe("contactSchema", () => {
  const ok = { name: "Sara", email: "SARA@Example.com", topic: "Other", message: "Hello Mahmoud, let us talk." };
  it("accepts a valid message and normalizes the email", () => {
    const r = contactSchema.parse(ok);
    expect(r.email).toBe("sara@example.com");
  });
  it("rejects too-short messages", () => {
    expect(contactSchema.safeParse({ ...ok, message: "short" }).success).toBe(false);
  });
  it("rejects bad emails", () => {
    expect(contactSchema.safeParse({ ...ok, email: "nope" }).success).toBe(false);
  });
  it("rejects unknown topics", () => {
    expect(contactSchema.safeParse({ ...ok, topic: "Free crypto" }).success).toBe(false);
  });
  it("keeps the honeypot value so the route can silently drop bots", () => {
    const r = contactSchema.parse({ ...ok, website: "http://spam" });
    expect(r.website).toBe("http://spam");
  });
  it("caps the message length", () => {
    expect(contactSchema.safeParse({ ...ok, message: "x".repeat(2001) }).success).toBe(false);
  });
});

describe("guestbookSchema", () => {
  it("accepts a normal entry", () => {
    expect(guestbookSchema.safeParse({ display_name: "Omar", message: "Great portfolio" }).success).toBe(true);
  });
  it("rejects over-long entries", () => {
    expect(guestbookSchema.safeParse({ display_name: "Omar", message: "x".repeat(281) }).success).toBe(false);
  });
});

describe("hashIp()", () => {
  it("is 64 hex chars (matches the DB CHECK constraint)", () => {
    expect(hashIp("1.2.3.4", "salt")).toMatch(/^[a-f0-9]{64}$/);
  });
  it("is deterministic and salt-dependent", () => {
    expect(hashIp("1.2.3.4", "a")).toBe(hashIp("1.2.3.4", "a"));
    expect(hashIp("1.2.3.4", "a")).not.toBe(hashIp("1.2.3.4", "b"));
  });
  it("never contains the raw ip", () => {
    expect(hashIp("1.2.3.4", "a")).not.toContain("1.2.3.4");
  });
});

describe("copy", () => {
  it("has both voices for every key", () => {
    for (const key of Object.keys(COPY) as (keyof typeof COPY)[]) {
      expect(t(key, "formal").length).toBeGreaterThan(0);
      expect(t(key, "masry").length).toBeGreaterThan(0);
    }
  });
  it("keeps jokes out of the confidential notice formal text", () => {
    expect(t("work.conf.body", "formal")).toContain("not authorized");
  });
  it("excludes public video filenames for every NDA confidential work", () => {
    const confidentialWorks = WORKS.filter((w) => w.confidential);
    expect(confidentialWorks.length).toBeGreaterThan(0);
    for (const w of confidentialWorks) {
      expect(w.file).toBeUndefined();
    }
  });
});

describe("security guards", () => {
  it("rejects unexpected extra fields via .strict()", () => {
    const res = contactSchema.safeParse({
      name: "Sara",
      email: "sara@example.com",
      topic: "Other",
      message: "Hello Mahmoud, let us talk.",
      isAdmin: true
    });
    expect(res.success).toBe(false);
  });

  it("blocks cross-origin POST requests", () => {
    const req = new Request("https://mahmoud.vercel.app/api/contact", {
      method: "POST",
      headers: { host: "mahmoud.vercel.app", origin: "https://evil.example", "sec-fetch-site": "cross-site" }
    });
    const blocked = verifySameOrigin(req);
    expect(blocked?.status).toBe(403);
  });

  it("allows same-origin POST requests", () => {
    const req = new Request("https://mahmoud.vercel.app/api/contact", {
      method: "POST",
      headers: { host: "mahmoud.vercel.app", origin: "https://mahmoud.vercel.app", "sec-fetch-site": "same-origin" }
    });
    expect(verifySameOrigin(req)).toBeNull();
  });

  it("rejects non-JSON content-type and oversized payloads", async () => {
    const formReq = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: "name=x"
    });
    const r1 = await readSafeJson(formReq, 1024);
    expect(r1.ok).toBe(false);
    if (!r1.ok) expect(r1.response.status).toBe(415);

    const bigReq = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ pad: "x".repeat(2048) })
    });
    const r2 = await readSafeJson(bigReq, 512);
    expect(r2.ok).toBe(false);
    if (!r2.ok) expect(r2.response.status).toBe(413);
  });

  it("validates GitHub usernames strictly against SSRF/path injection", () => {
    expect(safeGithubUser("mahmoudakhalaf")).toBe("mahmoudakhalaf");
    expect(safeGithubUser("evil.com/../../etc")).toBeNull();
    expect(safeGithubUser("-badstart")).toBeNull();
  });

  it("enforces sliding-window rate limits", () => {
    expect(isRateLimited("unit-test", "hash1", 2, 60_000)).toBe(false);
    expect(isRateLimited("unit-test", "hash1", 2, 60_000)).toBe(false);
    expect(isRateLimited("unit-test", "hash1", 2, 60_000)).toBe(true);
  });
});

