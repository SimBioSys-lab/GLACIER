"use client"

import { useEffect, useRef } from "react"

interface StepIndicatorProps {
  currentStep: number
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  const indicatorRef = useRef<HTMLDivElement>(null)
  const lastStep = useRef(currentStep)

  useEffect(() => {
    if (lastStep.current === currentStep) return
    lastStep.current = currentStep
    indicatorRef.current?.focus({ preventScroll: true })
    indicatorRef.current?.scrollIntoView({ block: "start" })
  }, [currentStep])

  return (
    <div
      ref={indicatorRef}
      tabIndex={-1}
      role="group"
      aria-label={`Step ${currentStep} of 2: ${currentStep === 1 ? "Upload files" : "Contact information"}`}
      className="mb-8 flex scroll-mt-24 items-center justify-center focus-visible:outline-2 focus-visible:outline-[#60479b]"
    >
      <div aria-hidden="true" className="flex items-center space-x-4">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
            currentStep >= 1 ? "bg-[#1A1A1A] text-white" : "bg-[#1A1A1A]/20 text-[#1A1A1A]/60"
          }`}
        >
          1
        </div>
        <div className={`w-16 h-0.5 transition-colors ${currentStep >= 2 ? "bg-[#1A1A1A]" : "bg-[#1A1A1A]/20"}`} />
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
            currentStep >= 2 ? "bg-[#1A1A1A] text-white" : "bg-[#1A1A1A]/20 text-[#1A1A1A]/60"
          }`}
        >
          2
        </div>
      </div>
    </div>
  )
}
