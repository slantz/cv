"use client"

import { ChevronDown } from "lucide-react"
import { event } from "@/lib/analytics"
import type { CVSection } from "@/types/core"
import { EssayHeading } from "@/components/essay/essay-heading"
import { EssayDescription } from "@/components/essay/essay-description"
import { EssayLinks } from "@/components/essay/essay-links"
import { EssayKeyProjects } from "@/components/essay/essay-key-projects"

export function EssaySection({ sections }: { sections: CVSection[] }) {
  return (
    <div className="mx-auto grid max-w-5xl gap-6">
      {sections.map(({ id, meta, data }) => (
        <details
          key={id}
          id={id}
          className="cv-section group scroll-mt-6 overflow-hidden rounded-xl border border-gray-700 bg-gray-800/50 backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.2)]"
        >
          <summary
            onClick={(e) => {
              if (!e.currentTarget.parentElement?.hasAttribute("open")) {
                event({ action: "expand_section", category: "user_interaction", label: id })
              }
            }}
            className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 text-left focus-visible:outline-offset-[-3px] sm:p-6 [&::-webkit-details-marker]:hidden"
          >
            <div>
              <h2 className="inline-block bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-xl font-bold text-transparent">
                {meta.title}
              </h2>
              <p className="mt-1 text-gray-300">{meta.subtitle}</p>
            </div>
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-purple-400 motion-safe:transition-transform motion-safe:duration-300 group-open:rotate-180" />
          </summary>
          <div className="min-h-0 overflow-hidden divide-y divide-gray-700 border-t border-gray-700 bg-gray-800/80 px-5 sm:px-6">
            {data.map(essay => (
              <article key={essay.order} className="py-6">
                <EssayHeading essay={essay} />
                <EssayDescription description={essay.description} highlights={essay.highlights} />
                <EssayLinks links={essay.links} />
                <EssayKeyProjects keyProjects={essay.keyProjects} />
              </article>
            ))}
          </div>
        </details>
      ))}
    </div>
  )
}
