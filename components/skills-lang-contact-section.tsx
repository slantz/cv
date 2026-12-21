"use client"

import { SkillBadge } from "@/components/skill-badge"
import { LanguageCard } from "@/components/language-card"
import { ContactDetails } from "@/components/contact-details"
import { motion } from "framer-motion"
import type { CVData } from "@/types/core"

type Props = Pick<CVData["about"], "subtitle" | "skills" | "languages" | "contact">

export function SkillsLangContactSection({ subtitle, skills, languages, contact }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative z-10 mx-auto mb-16 grid max-w-5xl items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(27.25rem,1fr)]"
    >
      <section id="technical-skills" aria-labelledby="skills-heading" className="relative z-10">
        <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-between">
          <h2 id="skills-heading" className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-xl font-bold text-transparent">
            Technical Skills
          </h2>
          <div className="rounded-full border border-gray-700 bg-gray-800/80 px-4 py-1.5 text-center text-sm text-gray-300 backdrop-blur-sm">
            <span className="font-semibold text-purple-400">{subtitle.duration}</span>
            {subtitle.years}
            <span className="font-semibold text-cyan-400">{subtitle.major}</span>
          </div>
        </div>
        <p className="mb-4 mt-2 text-center text-sm text-gray-400 lg:text-left">
          More dots mean more hands-on experience.
        </p>
        <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
          {skills.map((skill) => (
            <SkillBadge key={skill.key} name={skill.key} level={skill.level} details={skill.details} />
          ))}
        </div>
      </section>
      <div className="grid items-stretch gap-4 sm:grid-cols-2">
        <LanguageCard languages={languages} />
        <ContactDetails contact={contact} />
      </div>
    </motion.div>
  )
}
