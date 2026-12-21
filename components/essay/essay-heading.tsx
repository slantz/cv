import type { EssaySection } from "@/types/core"
import { EssayHeadingDateRange } from "@/components/essay/essay-heading-date-range"
import { EssayHeadingSubtitle } from "@/components/essay/essay-heading-subtitle"
import { EssayHeadingTitle } from "@/components/essay/essay-heading-title"

export function EssayHeading({ essay }: { essay: EssaySection }) {
  const { company, title, institution, project, platform, location, major, projects, dates } = essay
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <h3 className="text-lg font-semibold text-cyan-400">
        {company && title ? (
          <>
            {title}
            <span className="block text-base font-normal italic text-gray-300 sm:inline">
              <span className="hidden sm:inline"> — </span>{company}
            </span>
          </>
        ) : (
          <>
            <EssayHeadingTitle company={company} institution={institution} project={project} platform={platform} />
            <EssayHeadingSubtitle location={location} title={title} major={major} projects={projects} />
          </>
        )}
      </h3>
      <EssayHeadingDateRange dates={dates} />
    </div>
  )
}
