import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { Button } from './components/ui/button'

const Demo = () => {
  const [play, setPlay] = useState(true)

  const tlRef = useRef<GSAPTimeline | null>(null)
  const ballRef = useRef<HTMLDivElement>(null)
  const shadowRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const ball = ballRef.current
      const shadow = shadowRef.current
      if (!ball || !shadow) return

      gsap.set(ball, {
        opacity: 1,
        transformOrigin: '50% 100%',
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
            ease: 'none',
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
          '>-0.1'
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
        ease: 'circ.inOut',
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
      <div className="relative flex flex-col items-center justify-center w-full h-full">
        <div
          ref={shadowRef}
          style={{
            opacity: 0,
          }}
          className="absolute h-[5%] aspect-[3.5] bg-black/35 rounded-[100%]"
        />
        <div
          ref={ballRef}
          style={{ opacity: 0 }}
          className="absolute h-[10%] aspect-square bg-black rounded-full"
        />
      </div>
      <div className="fixed -translate-x-1/2 bottom-10 left-1/2">
        <Button
          onClick={() => {
            setPlay((prev) => !prev)
          }}
        >
          {play ? 'Pause' : 'Play'}
        </Button>
      </div>
    </>
  )
}

function App() {
  return (
    <div className="flex items-center justify-center w-screen h-screen">
      <Demo />
    </div>
  )
}

export default App
