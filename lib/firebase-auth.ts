"use client"

import { GithubAuthProvider, signInWithPopup, signOut as firebaseSignOut } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { ensureServerSession } from "@/lib/auth-session"

// Sign in with GitHub
export const signInWithGitHub = async () => {
  if (!auth) throw new Error("Firebase Auth is not initialized")

  const provider = new GithubAuthProvider()
  provider.addScope("read:user")

  try {
    const result = await signInWithPopup(auth, provider)

    await ensureServerSession(result.user)

    return result.user
  } catch (error: any) {
    console.error("Error signing in with GitHub:", error)
    throw error
  }
}

// Sign out
export const signOut = async () => {
  if (!auth) throw new Error("Firebase Auth is not initialized")

  try {
    await firebaseSignOut(auth)

    // Clear the session cookie
    await fetch("/api/auth/session", {
      method: "DELETE",
    })
  } catch (error) {
    console.error("Error signing out:", error)
    throw error
  }
}

// Get the current auth instance
export { auth }
