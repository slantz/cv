import { type NextRequest, NextResponse } from "next/server"
import { getAdminDB } from "@/lib/firebase-admin"
import {ensureResource} from "@/lib/firebase-utils";
import { readLimitedJson } from "@/lib/read-limited-json"

export async function POST(req: NextRequest) {
  const parsed = await readLimitedJson(req, 4096)
  if (parsed.error) return NextResponse.json({ success: false, message: parsed.error }, { status: parsed.status })
  if (!parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value)) {
    return NextResponse.json({ success: false, message: "Invalid request" }, { status: 400 })
  }

  const body = parsed.value as Record<string, unknown>
  const { name, email, subject, message } = body
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string" ||
      (subject !== undefined && typeof subject !== "string")) {
    return NextResponse.json({ success: false, message: "Invalid fields" }, { status: 400 })
  }

  const cleanName = name.trim()
  const cleanEmail = email.trim()
  const cleanSubject = (subject || "").trim()
  const cleanMessage = message.trim()
  if (!cleanName || !cleanEmail || !cleanMessage || cleanName.length > 100 ||
      cleanEmail.length > 254 || cleanSubject.length > 200 || cleanMessage.length > 2000) {
    return NextResponse.json({ success: false, message: "Invalid field length" }, { status: 400 })
  }

  const db = ensureResource(getAdminDB(), "Firestore not initialized")

  if (db instanceof NextResponse) return db

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(cleanEmail)) {
    return NextResponse.json({ success: false, message: "Invalid email format" }, { status: 400 })
  }

  try {
    await db.collection("contact-messages").add({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
      read: false,
      timestamp: new Date(),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ success: false, message: "Internal error" }, { status: 500 })
  }
}
