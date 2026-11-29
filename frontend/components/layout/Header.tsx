"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BookOpen } from "lucide-react"

const fullName = "Glycoconjugate Laboratory for Analysis & Computational Infrastructure for Enabling Research"

export default function Header() {
  const isDocumentation = usePathname() === "/documentation"

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-6 sm:pt-5">
      <nav
        aria-label="Main"
        className="pointer-events-auto mx-auto grid w-full max-w-[54rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border border-white/80 bg-[#fbf9fe]/95 px-2 py-1.5 shadow-[0_6px_22px_rgba(44,31,68,0.12)] backdrop-blur-md md:grid-cols-[10rem_minmax(0,1fr)_10rem] md:px-3 [@media(prefers-reduced-transparency:reduce)]:bg-[#fbf9fe] [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none"
      >
        <span className="hidden flex-col justify-center border-r border-[#ddd5ea] py-0.5 pl-2 leading-tight md:flex">
          <span className="text-[11px] text-[#625870]">An initiative by</span>
          <span className="text-sm font-semibold text-[#2b2039]">SimBioSys Lab</span>
        </span>
        <Link
          href="/"
          aria-label={`GLACIER home: ${fullName}`}
          className="group relative inline-flex min-h-11 w-full items-center rounded-lg px-2 text-[#21192b] focus-visible:outline-2 focus-visible:outline-[#60479b] md:justify-center md:px-3"
        >
          <span
            aria-hidden="true"
            className="text-xl motion-safe:transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0 md:text-2xl"
            style={{ fontFamily: "var(--font-nothing), monospace" }}
          >
            GLACIER
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 top-1/2 -translate-y-1/2 text-[10px] font-medium leading-tight opacity-0 motion-safe:transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 max-[359px]:inset-x-1 md:inset-x-3 md:text-center md:text-xs md:text-balance"
          >
            {fullName}
          </span>
        </Link>
        <Link
          href="/documentation"
          aria-current={isDocumentation ? "page" : undefined}
          className={`inline-flex min-h-11 items-center justify-self-end gap-2 whitespace-nowrap rounded-xl px-3 text-sm font-semibold text-[#49357f] motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-[#60479b] max-[359px]:gap-1.5 max-[359px]:px-2 max-[359px]:text-xs ${
            isDocumentation ? "bg-[#e5dbf6]" : "bg-[#f1ebfa] hover:bg-[#e5dbf6]"
          }`}
        >
          <BookOpen aria-hidden="true" className="size-4 shrink-0" />
          Documentation
        </Link>
      </nav>
    </header>
  )
}
