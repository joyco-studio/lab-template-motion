"use client"

import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function HeaderInner() {
  const searchParams = useSearchParams()
  const isLab = searchParams.get("lab") === "true"

  if (isLab) return null

  return (
    <header className="fixed top-0 left-0 z-100 flex w-full p-6 mix-blend-difference pointer-events-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="w-[44px]" src="/joyco.svg" alt="Joyco" />
      <h1 className="sr-only">Joyco GSAP Lab Template</h1>
    </header>
  )
}

export function Header() {
  return (
    <Suspense>
      <HeaderInner />
    </Suspense>
  )
}
