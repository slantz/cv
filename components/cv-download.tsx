"use client"

import { useState } from "react"
import { Download } from "lucide-react"
import { GlowButton } from "@/components/glow-button"
import { PasswordModal } from "@/components/password-modal"
import { event } from "@/lib/analytics"

interface CVDownloadProps {
  className?: string
}

export function CVDownload({ className }: CVDownloadProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleOpenModal = () => {
    setIsModalOpen(true)
    event({
      action: "cv_download_attempt",
      category: "user_interaction",
      label: "CV Download Modal Opened",
    })
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleDownloadSuccess = (blob: Blob) => {
    try {
      const url = window.URL.createObjectURL(blob)

      const a = document.createElement("a")
      a.href = url
      a.download = process.env.NEXT_PUBLIC_CV_FILE_DOWNLOAD_NAME || 'cv'
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.URL.revokeObjectURL(url)

      event({
        action: "cv_download_success",
        category: "user_interaction",
        label: "CV Downloaded Successfully",
      })
    } catch (err) {
      console.error("Failed to download CV:", err)
      event({
        action: "cv_download_failure",
        category: "server",
        label: `cv download error ${err}`,
      })
    }
  }

  return (
    <>
      <GlowButton variant="primary" onClick={handleOpenModal} className={className}>
        <span className="flex items-center justify-center">
          <Download className="mr-2 h-4 w-4" />
          <span>Download Resume</span>
        </span>
      </GlowButton>

      <PasswordModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleDownloadSuccess}
      />
    </>
  )
}
