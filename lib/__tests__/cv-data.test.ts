import { describe, expect, test } from "bun:test"
import { CV_COLLECTION, prepareCV } from "../cv-data"
import { parseTemplateDescriptionWithDates } from "../utils"

function fixture() {
  const section = (order: number) => ({ meta: { order, title: "Test", subtitle: "" }, data: [] })
  return {
    about: {
      title: "Lead & Architect",
      description: "{{devExperienceYears}}+ years in engineering, {{manageExperienceYears}}+ leading teams.",
      subtitle: { duration: "{{devExperienceYears}}+", major: "Engineering", years: " years of " },
      achievements: [{ order: 2, text: "Two" }, { order: 1, text: "One" }],
      skills: [{ order: 3, key: "Web3" }, { order: 0, key: "Backend" }],
      languages: [{ order: 1, name: "German" }, { order: 0, name: "English" }],
    },
    "professional-experience": {
      ...section(1),
      data: [
        { order: 2, title: "Previous", dates: { startDate: "2019-02-01", endDate: "2020-12-31" } },
        { order: 0, title: "Founder", dates: { startDate: "2025-10-01" }, highlights: [{ label: "Product", text: "Launched" }] },
      ],
    },
    "independent-projects": section(0),
    education: section(3),
    publications: section(2),
    employment: section(4),
    projects: section(5),
  }
}

describe("Public CV v2", () => {
  test("reads only the v2 layout and honors section and entry order, including zero", () => {
    const source = fixture()
    expect(CV_COLLECTION).toBe("cv-data-v2")
    const { about, sections } = prepareCV(source)
    expect(sections.map(s => s.id)).toEqual(["independent-projects", "professional-experience", "publications", "education"])
    expect(sections[1].data.map(e => e.title)).toEqual(["Founder", "Previous"])
    expect(about.skills.map(s => s.key)).toEqual(["Backend", "Web3"])
    expect(about.achievements.map(a => a.text)).toEqual(["One", "Two"])
    expect(about.languages.map(l => l.name)).toEqual(["English", "German"])
    expect(source).toEqual(fixture())
  })

  test("keeps open-ended roles, month boundaries and labelled paragraphs intact", () => {
    const { sections } = prepareCV(fixture())
    const [current, previous] = sections[1].data
    expect(current.dates).toEqual({ startDate: "Oct 2025" })
    expect(previous.dates).toEqual({ startDate: "Feb 2019", endDate: "Dec 2020" })
    expect(current.highlights).toEqual([{ label: "Product", text: "Launched" }])
  })

  test("resolves both experience placeholders and the badge from a common calendar year", () => {
    const profile = fixture()
    const { about } = prepareCV(profile)
    expect(about.title).toBe(profile.about.title)
    expect(about.description).toBe(parseTemplateDescriptionWithDates(profile.about.description))
    expect(about.subtitle.duration).toBe(about.description.split(" ")[0])
    expect(parseTemplateDescriptionWithDates(profile.about.description, 2027)).toBe("14+ years in engineering, 8+ leading teams.")
  })

  test("keeps website paragraph breaks when resolving the experience counts", () => {
    const source = fixture()
    const intro = source.about.description
    source.about.description += "\n\nBuilt the platform in Go.\n\nLed teams."
    expect(prepareCV(source).about.description.split("\n\n")).toEqual([
      parseTemplateDescriptionWithDates(intro), "Built the platform in Go.", "Led teams.",
    ])
  })

  test("does not substitute old records for a missing v2 section", () => {
    expect(() => prepareCV({ ...fixture(), "professional-experience": undefined })).toThrow("professional-experience")
  })
})
