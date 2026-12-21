import { cache } from "react"
import { getAdminDB } from "@/lib/firebase-admin"
import { CV_COLLECTION, prepareCV } from "@/lib/cv-data"

// Metadata and the page share a single Firestore read per render.
export const fetchCVDocuments = cache(async () => {
  const db = getAdminDB()
  if (!db) return null

  const snapshot = await db.collection(CV_COLLECTION).get()
  return prepareCV(Object.fromEntries(snapshot.docs.map(doc => [doc.id, doc.data()])))
})
