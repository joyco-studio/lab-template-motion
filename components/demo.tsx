"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP)
}

export function Demo() {
  const [play, setPlay] = useState(true)

  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const ballRef = useRef<HTMLDivElement>(null)
  const shadowRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const ball = ballRef.current
      const shadow = shadowRef.current
      if (!ball || !shadow) return

      gsap.set(ball, {
        opacity: 1,
        transformOrigin: "50% 100%",
        yPercent: -200,
      })

      gsap.set(shadow, {
        opacity: 1,
        yPercent: 100,
      })

      const ballTl = gsap
        .timeline({
          paused: true,
          defaults: {
            ease: "none",
          },
        })
        .to(ball, {
          yPercent: 0,
          duration: 1,
        })
        .to(
          ball,
          {
            scaleX: 1.5,
            scaleY: 0.5,
            duration: 0.2,
          },
          ">-0.1"
        )
        .fromTo(
          shadow,
          {
            opacity: 0.4,
            scale: 0.2,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 1.1,
          },
          0
        )

      tlRef.current = gsap.timeline({ yoyo: true, repeat: -1 }).to(ballTl, {
        progress: 1,
        ease: "circ.inOut",
      })

      return () => {
        ballTl.kill()
        tlRef.current?.kill()
      }
    },
    {
      revertOnUpdate: true,
      dependencies: [],
    }
  )

  useEffect(() => {
    if (play) {
      tlRef.current?.play()
    } else {
      tlRef.current?.pause()
    }
  }, [play])

  return (
    <>
      <div className="relative flex h-full w-full flex-col items-center justify-center">
        <div
          ref={shadowRef}
          style={{ opacity: 0 }}
          className="absolute aspect-[3.5] h-[5%] rounded-[100%] bg-black/35"
        />
        <div
          ref={ballRef}
          style={{ opacity: 0 }}
          className="absolute aspect-square h-[10%] rounded-full bg-black"
        />
      </div>
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2">
        <Button onClick={() => setPlay((prev) => !prev)}>
          {play ? "Pause" : "Play"}
        </Button>
      </div>
    </>
  )
}
