import { type NextRequest, NextResponse } from "next/server"
import {getAdminStorage} from "@/lib/firebase-admin"
import { createHash, timingSafeEqual } from "node:crypto"
import { Readable } from "node:stream"
import { readLimitedJson } from "@/lib/read-limited-json"

export async function POST(req: NextRequest) {
  const body = await readLimitedJson(req, 1024)
  if (body.error) return NextResponse.json({ success: false, message: body.error }, { status: body.status })
  const inputPassword = body.value && typeof body.value === "object" && "password" in body.value
    ? body.value.password : undefined

  const expectedPassword = process.env.CV_PASSWORD

  if (typeof inputPassword !== "string" || !inputPassword || inputPassword.length > 256 || !expectedPassword) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } })
  }

  const actualHash = createHash("sha256").update(inputPassword).digest()
  const expectedHash = createHash("sha256").update(expectedPassword).digest()
  if (!timingSafeEqual(actualHash, expectedHash)) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } })
  }

  const CV_FILE_PATH = process.env.CV_FILE_PATH
  if (!CV_FILE_PATH) {
    return NextResponse.json({ success: false, message: "CV unavailable" }, { status: 500 })
  }

  const storage = getAdminStorage()

  if (!storage) {
    return NextResponse.json({ success: false, message: "Firebase storage not initialized" }, { status: 500 })
  }

  try {
    const bucket = storage.bucket()
    const file = bucket.file(CV_FILE_PATH)

    const [metadata] = await file.getMetadata()
    const stream = file.createReadStream()

    return new NextResponse(Readable.toWeb(stream) as ReadableStream<Uint8Array>, {
      status: 200,
      headers: {
        "Content-Type": metadata.contentType || "application/pdf",
        "Content-Disposition": `attachment; filename="${encodeURIComponent(metadata.name || process.env.CV_FILE_DOWNLOAD_NAME || 'cv')}"`,
        "Cache-Control": "private, no-store",
      },
    })
  } catch (error) {
    console.error("Error generating signed URL for CV:", error)
    return NextResponse.json({ success: false, message: "Failed to get CV file" }, { status: 500 })
  }
}
