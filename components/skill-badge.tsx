"use client"

import { useId, useLayoutEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { useOutsideClick } from "@/hooks/use-outside-click"

interface SkillBadgeProps {
  name: string
  level: number
  details: string[]
}

const colors = [
  "from-gray-400 to-gray-500",
  "from-blue-400 to-cyan-500",
  "from-cyan-400 to-teal-500",
  "from-purple-400 to-pink-500",
  "from-pink-400 to-purple-600",
]

export function SkillBadge({ name, level, details }: SkillBadgeProps) {
  const [expanded, setExpanded] = useState(false)
  const id = useId()
  const container = useOutsideClick<HTMLDivElement>(() => setExpanded(false), expanded)
  const panel = useRef<HTMLDivElement>(null)
  const rating = Math.max(1, Math.min(5, level))

  useLayoutEffect(() => {
    if (!expanded) return
    const position = () => {
      if (!panel.current || !container.current) return
      const badge = container.current.getBoundingClientRect()
      const width = panel.current.offsetWidth
      const center = badge.left + (badge.width - width) / 2
      const left = Math.max(8, Math.min(center, window.innerWidth - width - 8))
      panel.current.style.left = `${left - badge.left}px`
    }
    position()
    window.addEventListener("resize", position)
    return () => window.removeEventListener("resize", position)
  }, [container, expanded])

  return (
    <div ref={container} className={cn("relative", expanded && "z-20")}>
      <motion.button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        whileHover={{ scale: 1.05 }}
        className={cn(
          "inline-flex items-center rounded-full bg-gradient-to-r px-3 py-1 text-xs font-medium uppercase text-white shadow-sm",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400",
          colors[rating - 1],
        )}
        onClick={() => setExpanded(!expanded)}
        onKeyDown={(e) => { if (e.key === "Escape") setExpanded(false) }}
        onBlur={() => setExpanded(false)}
      >
        {name}
        <span className="sr-only">, hands-on experience {rating} out of 5</span>
        <span className="ml-1.5 flex" aria-hidden="true">
          {colors.map((color, i) => (
            <span key={color} className={cn("ml-0.5 h-1 w-1 rounded-full", i < rating ? "bg-white" : "bg-white/30")} />
          ))}
        </span>
        <ChevronDown aria-hidden="true" className={cn("ml-1 h-3 w-3 motion-safe:transition-transform motion-safe:duration-200", expanded && "rotate-180")} />
      </motion.button>
      <div
        id={id}
        ref={panel}
        aria-hidden={!expanded}
        inert={!expanded}
        className={cn(
          "absolute top-full z-10 mt-2 grid w-72 max-w-[calc(100vw-1rem)] rounded-lg shadow-lg",
          "motion-safe:transition-[grid-template-rows,opacity,transform,visibility] motion-safe:duration-200",
          expanded ? "visible grid-rows-[1fr] translate-y-0 opacity-100" : "invisible grid-rows-[0fr] -translate-y-2 opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden rounded-lg">
          <div className="rounded-lg border border-gray-700 bg-gray-800 p-3">
            <h3 className="mb-2 text-sm font-medium text-white">{name}</h3>
            <ul className="flex flex-wrap gap-1">
              {details.map(skill => (
                <li key={skill} className="rounded-md bg-gray-700/50 px-2 py-0.5 text-sm text-gray-300">{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
