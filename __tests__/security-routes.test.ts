import { beforeAll, describe, expect, mock, test } from "bun:test"
import { NextRequest } from "next/server"

let downloadCV: typeof import("@/app/api/cv/get-cv-file/route").POST
let submitContact: typeof import("@/app/api/contact/route").POST

beforeAll(async () => {
  mock.module("server-only", () => ({}))
  ;({ POST: downloadCV } = await import("@/app/api/cv/get-cv-file/route"))
  ;({ POST: submitContact } = await import("@/app/api/contact/route"))
})

const request = (path: string, body: string, contentType = "application/json") =>
  new NextRequest(`http://localhost${path}`, {
    method: "POST",
    headers: { "content-type": contentType },
    body,
  })

describe("CV download input validation", () => {
  test("rejects malformed JSON without a server error", async () => {
    const response = await downloadCV(request("/api/cv/get-cv-file", "{"))
    expect(response.status).toBe(400)
  })

  test("rejects an incorrect password without returning a file", async () => {
    const response = await downloadCV(request("/api/cv/get-cv-file", JSON.stringify({ password: "invalid-audit-password" })))
    expect(response.status).toBe(401)
    expect(response.headers.get("cache-control")).toBe("no-store")
  })

  test("rejects oversized requests", async () => {
    const response = await downloadCV(request("/api/cv/get-cv-file", JSON.stringify({ password: "x".repeat(1025) })))
    expect(response.status).toBe(413)
  })
})

describe("contact form input validation", () => {
  test("rejects a message exceeding the limit before writing to Firestore", async () => {
    const response = await submitContact(request("/api/contact", JSON.stringify({
      name: "Audit",
      email: "test@example.com",
      message: "x".repeat(2001),
    })))
    expect(response.status).toBe(400)
  })

  test("rejects non-string fields", async () => {
    const response = await submitContact(request("/api/contact", JSON.stringify({
      name: { unexpected: true },
      email: "test@example.com",
      message: "Hello",
    })))
    expect(response.status).toBe(400)
  })
})
