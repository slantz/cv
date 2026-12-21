import type { EssaySection } from "@/types/core"
import { parseTextWithLinks } from "@/lib/render-utils"

type Props = Pick<EssaySection, "description" | "highlights">

export function EssayDescription({ description, highlights }: Props) {
  if (!description && !highlights?.length) return null

  return (
    <div className="mt-2 space-y-2 leading-relaxed text-gray-300">
      {description && <p>{parseTextWithLinks(description)}</p>}
      {highlights?.map(({ label, text }) => (
        <p key={label ?? text}>
          {label && <strong className="font-semibold text-white">{label}. </strong>}
          {parseTextWithLinks(text)}
        </p>
      ))}
    </div>
  )
}
