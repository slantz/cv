"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import type { User } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { onAuthStateChanged } from "firebase/auth"
import { ensureServerSession } from "@/lib/auth-session"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  isAdmin: false,
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    if (!auth) {
      setIsLoading(false)
      return
    }

    let generation = 0
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      const currentGeneration = ++generation
      setIsLoading(true)
      setUser(currentUser)
      setIsAdmin(false)

      if (!currentUser) {
        setIsLoading(false)
        return
      }

      try {
        const session = await ensureServerSession(currentUser)
        if (currentGeneration === generation) setIsAdmin(session.isAdmin)
      } catch (error) {
        console.error("Error checking admin session:", error)
      } finally {
        if (currentGeneration === generation) setIsLoading(false)
      }
    })

    return () => {
      generation++
      unsubscribe()
    }
  }, [])

  return <AuthContext.Provider value={{ user, isLoading, isAdmin }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
