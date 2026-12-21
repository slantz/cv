import type { CVData, CVSection, EssaySection } from "@/types/core"
import { parseTemplateDescriptionWithDates } from "@/lib/utils"

export const CV_COLLECTION = "cv-data-v2"

const sectionIds: CVSection["id"][] = [
  "professional-experience",
  "independent-projects",
  "education",
  "publications",
]

const month = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" })

function formatDates(entry: EssaySection): EssaySection {
  if (!entry.dates) return entry
  const { startDate, endDate } = entry.dates
  return {
    ...entry,
    dates: {
      startDate: month.format(new Date(startDate)),
      ...(endDate && { endDate: month.format(new Date(endDate)) }),
    },
  }
}

function ordered<T extends { order: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.order - b.order)
}

export function prepareCV(documents: Record<string, unknown>): CVData {
  const about = documents.about as CVData["about"]
  if (!about?.title || !about.description) throw new Error("Missing CV profile")

  // Read only the public v2 sections. Legacy project and employment records are never merged in.
  const sections = sectionIds.map((id) => {
    const section = documents[id] as Omit<CVSection, "id">
    if (!section?.meta || !Array.isArray(section.data)) throw new Error(`Missing CV section: ${id}`)
    return { id, meta: section.meta, data: ordered(section.data).map(formatDates) }
  })

  const year = new Date().getUTCFullYear()
  const resolve = (text: string) => parseTemplateDescriptionWithDates(text, year)
  return {
    about: {
      ...about,
      title: resolve(about.title),
      description: resolve(about.description),
      subtitle: { ...about.subtitle, duration: resolve(about.subtitle.duration) },
      skills: ordered(about.skills),
      achievements: ordered(about.achievements),
      languages: ordered(about.languages),
    },
    sections: sections.sort((a, b) => a.meta.order - b.meta.order),
  }
}
