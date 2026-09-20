// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sendMock = vi.fn().mockResolvedValue({});
const originalEnv = { ...process.env };

vi.mock("resend", () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: { send: sendMock },
  })),
}));

import { POST } from "@/app/api/quote/route";

const validCustomPayload = {
  kind: "custom",
  name: "Alex",
  email: "alex@example.com",
  notes: "Please prioritize quiet cooling.",
  honeypot: "",
  selection: {
    budgetId: "budget-1800-2500",
    useCase: "gaming",
    cpuId: "cpu-r7-7700",
    gpuId: "gpu-rx-7800xt",
    ramId: "ram-32",
    storageId: "storage-2tb",
    caseId: "case-premium",
    extraIds: [],
  },
  total: 2200,
  compatibility: { isCompatible: true, issues: [] },
} as const;

beforeEach(() => {
  process.env = { ...originalEnv };
  process.env.RESEND_API_KEY = "test_key";
  process.env.QUOTE_FROM_EMAIL = "from@example.com";
  process.env.QUOTE_TO_EMAIL = "to@example.com";
  sendMock.mockClear();
  sendMock.mockResolvedValue({});
});

afterEach(() => {
  process.env = { ...originalEnv };
});

describe("quote api route", () => {
  it("accepts a custom quote payload", async () => {
    const response = await POST(
      new Request("http://localhost/api/quote", {
        method: "POST",
        body: JSON.stringify(validCustomPayload),
      }),
    );

    expect(response.status).toBe(200);
    expect(sendMock).toHaveBeenCalledTimes(1);
  });

  it("accepts a contact payload", async () => {
    const response = await POST(
      new Request("http://localhost/api/quote", {
        method: "POST",
        body: JSON.stringify({
          kind: "contact",
          name: "Taylor",
          email: "taylor@example.com",
          notes: "Need help upgrading RAM.",
          honeypot: "",
        }),
      }),
    );

    expect(response.status).toBe(200);
    expect(sendMock).toHaveBeenCalledTimes(1);
  });



  it("accepts a reserve payload", async () => {
    const response = await POST(
      new Request("http://localhost/api/quote", {
        method: "POST",
        body: JSON.stringify({
          kind: "reserve",
          name: "Jordan",
          email: "jordan@example.com",
          notes: "Reserve Pulse 1080",
          buildSlug: "pulse-1080",
          honeypot: "",
        }),
      }),
    );

    expect(response.status).toBe(200);
    expect(sendMock).toHaveBeenCalledTimes(1);
  });
  it("returns 400 for malformed json", async () => {
    const response = await POST(new Request("http://localhost/api/quote", { method: "POST", body: "{" }));
    expect(response.status).toBe(400);
  });

  it("returns 400 for schema validation failures", async () => {
    const response = await POST(
      new Request("http://localhost/api/quote", {
        method: "POST",
        body: JSON.stringify({ kind: "custom", name: "A", email: "invalid", honeypot: "" }),
      }),
    );
    expect(response.status).toBe(400);
  });

  it("short-circuits honeypot submissions", async () => {
    const response = await POST(
      new Request("http://localhost/api/quote", {
        method: "POST",
        body: JSON.stringify({ ...validCustomPayload, honeypot: "spam" }),
      }),
    );
    expect(response.status).toBe(200);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("returns 500 when email config is missing", async () => {
    delete process.env.RESEND_API_KEY;
    const response = await POST(
      new Request("http://localhost/api/quote", {
        method: "POST",
        body: JSON.stringify(validCustomPayload),
      }),
    );
    expect(response.status).toBe(500);
  });



  it("returns 500 when sender email config is missing", async () => {
    delete process.env.QUOTE_FROM_EMAIL;
    const response = await POST(
      new Request("http://localhost/api/quote", {
        method: "POST",
        body: JSON.stringify(validCustomPayload),
      }),
    );
    expect(response.status).toBe(500);
  });

  it("returns 500 when destination email config is missing", async () => {
    delete process.env.QUOTE_TO_EMAIL;
    const response = await POST(
      new Request("http://localhost/api/quote", {
        method: "POST",
        body: JSON.stringify(validCustomPayload),
      }),
    );
    expect(response.status).toBe(500);
  });
  it("returns 502 when resend send fails", async () => {
    sendMock.mockRejectedValueOnce(new Error("resend down"));
    const response = await POST(
      new Request("http://localhost/api/quote", {
        method: "POST",
        body: JSON.stringify(validCustomPayload),
      }),
    );
    expect(response.status).toBe(502);
  });
});
