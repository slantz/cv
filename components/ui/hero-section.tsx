"use client"

import {Avatar} from "@/components/avatar";
import {motion} from "framer-motion";
import {CVDownload} from "@/components/cv-download";
import {GlowButton} from "@/components/glow-button";
import {useTracking} from "@/hooks/use-tracking";
import {ContactForm} from "@/components/contact-form";
import {useState} from "react";
import type {CVData} from "@/types/core";

type Props = Pick<CVData["about"], "title" | "description">

export function HeroSection({ title, description }: Props) {
  const {trackButtonClick} = useTracking();
  const [isContactFormOpen, setIsContactFormOpen] = useState(false)
  const [intro, ...details] = description.split(/\n\s*\n/)

  return (
    <section className="mx-auto mb-8 grid max-w-5xl items-center gap-y-5 text-center md:mb-12 md:grid-cols-[auto_minmax(0,1fr)] md:gap-x-10 md:gap-y-6 md:text-left lg:gap-x-12">
      <div className="z-[1] mb-3 md:mb-0">
        <Avatar />
      </div>
      <div className="z-0 flex flex-col gap-5">
        <h2 className="font-orbitron text-balance text-2xl min-[370px]:text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 leading-tight">
          {title}
        </h2>
        <p className="text-pretty text-gray-300 leading-relaxed">
          {intro.split(/(\b\d+\+ years\b)/).map((part, i) =>
            i % 2 === 1
              ? <strong key={i} className="whitespace-nowrap font-semibold text-white">{part}</strong>
              : part
          )}
        </p>
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.5}}
          className="flex flex-wrap justify-center md:justify-start gap-4"
        >
          <div data-shortcut="download">
            <CVDownload />
          </div>
          <div data-shortcut="contact">
            <GlowButton
              variant="secondary"
              onClick={() => {
                trackButtonClick("contact_me")
                setIsContactFormOpen(true)
              }}
            >
              <span className="flex items-center justify-center">
                <span>Contact Me</span>
              </span>
            </GlowButton>
          </div>
        </motion.div>
      </div>
      {details.length > 0 && (
        <div className="space-y-3 text-pretty leading-relaxed text-gray-300 md:col-span-2">
          {details.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      )}
      <ContactForm isOpen={isContactFormOpen} onClose={() => setIsContactFormOpen(false)} />
    </section>
  );
}
