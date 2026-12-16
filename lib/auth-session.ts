import type { User } from "firebase/auth"

interface ServerSession {
  user: {
    uid: string
    email?: string | null
    displayName?: string | null
    photoURL?: string | null
  }
  isAdmin: boolean
}

async function readSession(): Promise<Response> {
  return fetch("/api/auth/me", { cache: "no-store" })
}

export async function ensureServerSession(user: Pick<User, "uid" | "getIdToken">): Promise<ServerSession> {
  const existing = await readSession()
  if (existing.ok) {
    const session = await existing.json() as ServerSession
    if (session.user?.uid === user.uid) return session
  } else if (existing.status !== 401) {
    throw new Error("Unable to verify the server session")
  }

  const idToken = await user.getIdToken()
  const created = await fetch("/api/auth/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
  })
  if (!created.ok) throw new Error("Unable to create the server session")

  const verified = await readSession()
  if (!verified.ok) throw new Error("Unable to verify the new server session")

  const session = await verified.json() as ServerSession
  if (session.user?.uid !== user.uid) throw new Error("Server session user does not match")
  return session
}
