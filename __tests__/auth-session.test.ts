import { describe, expect, test } from "bun:test"
import type { User } from "firebase/auth"
import { ensureServerSession } from "@/lib/auth-session"

const user = {
  uid: "owner",
  getIdToken: async () => "fresh-id-token",
} as Pick<User, "uid" | "getIdToken">

const session = { user: { uid: "owner" }, isAdmin: true }

describe("server session restoration", () => {
  test("keeps a valid session for the current Firebase user", async () => {
    const originalFetch = globalThis.fetch
    const calls: string[] = []
    globalThis.fetch = async (input, init) => {
      calls.push(`${init?.method || "GET"} ${input}`)
      return Response.json(session)
    }

    try {
      expect((await ensureServerSession(user)).isAdmin).toBe(true)
      expect(calls).toEqual(["GET /api/auth/me"])
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  test("renews an expired cookie before granting admin access", async () => {
    const originalFetch = globalThis.fetch
    const calls: string[] = []
    globalThis.fetch = async (input, init) => {
      calls.push(`${init?.method || "GET"} ${input}`)
      if (calls.length === 1) return Response.json({ error: "Invalid session" }, { status: 401 })
      if (calls.length === 2) return Response.json({ success: true })
      return Response.json(session)
    }

    try {
      expect((await ensureServerSession(user)).isAdmin).toBe(true)
      expect(calls).toEqual([
        "GET /api/auth/me",
        "POST /api/auth/session",
        "GET /api/auth/me",
      ])
    } finally {
      globalThis.fetch = originalFetch
    }
  })

  test("rejects a failed renewal instead of trusting browser login", async () => {
    const originalFetch = globalThis.fetch
    globalThis.fetch = async (_input, init) => init?.method === "POST"
      ? Response.json({ error: "Failed to create session" }, { status: 401 })
      : Response.json({ error: "Invalid session" }, { status: 401 })

    try {
      await expect(ensureServerSession(user)).rejects.toThrow("Unable to create the server session")
    } finally {
      globalThis.fetch = originalFetch
    }
  })
})
