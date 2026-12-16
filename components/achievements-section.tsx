"use client"

import { motion } from "framer-motion"
import { Accessibility, Code2, Database, Dices, FileCode2, Gamepad2, Handshake, Network, Palette, RefreshCw, Rocket, Server, Smartphone, Users, type LucideIcon } from 'lucide-react'
import type {AchievementIcon, CVData} from "@/types/core";

interface IconConfig {
  Icon: LucideIcon;
  color: string;
}

const achievementIcons = {
  'stake-pool': { Icon: Server, color: 'text-amber-400' },
  'product-launch': { Icon: Rocket, color: 'text-purple-400' },
  'team-leadership': { Icon: Users, color: 'text-cyan-400' },
  'api-architecture': { Icon: FileCode2, color: 'text-yellow-400' },
  'accessibility': { Icon: Accessibility, color: 'text-blue-400' },
  'mobile-app': { Icon: Smartphone, color: 'text-amber-400' },
  'design-system': { Icon: Palette, color: 'text-red-400' },
  'modernization': { Icon: RefreshCw, color: 'text-green-400' },
  'cardano-index': { Icon: Database, color: 'text-indigo-400' },
  'portfolio': { Icon: Code2, color: 'text-pink-400' },
  'game-provider': { Icon: Gamepad2, color: 'text-violet-400' },
  'rng-platform': { Icon: Dices, color: 'text-fuchsia-400' },
  'aggregator': { Icon: Network, color: 'text-teal-400' },
  'partnerships': { Icon: Handshake, color: 'text-orange-400' },
} satisfies Record<AchievementIcon, IconConfig>;

const fallbackIcons = Object.values(achievementIcons);

interface AchievementProps {
  icon: IconConfig
  text: string
}

interface AchievementsProps {
  achievements: CVData['about']['achievements']
}

const Achievement = ({ icon: { Icon, color }, text }: AchievementProps) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="flex items-start gap-3 group"
  >
    <div className="w-8 h-8 rounded-full bg-gray-800/80 flex items-center justify-center border border-gray-700 group-hover:border-slate-500/50 transition-all mt-0.5 flex-shrink-0">
      <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
    </div>
    <p className="text-base leading-snug text-gray-300 group-hover:text-white transition-colors">{text}</p>
  </motion.div>
)

export function AchievementsSection(props: AchievementsProps) {
  const achievementsWithIcons = props.achievements.map((achievement, index) => ({
    icon: (achievement.icon && achievementIcons[achievement.icon]) || fallbackIcons[index % fallbackIcons.length],
    text: achievement.text
  }))

  return (
    <div className="max-w-4xl mx-auto mb-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 inline-block mb-2">
          Achievements
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievementsWithIcons.map((achievement, index) => (
          <Achievement key={index} icon={achievement.icon} text={achievement.text} />
        ))}
      </div>
    </div>
  )
}

