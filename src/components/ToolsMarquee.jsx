import { useRef } from "react"
import { TECHNOLOGIES, TECHNOLOGIES2, TECHNOLOGIES3 } from "../constants"

const ALL = [...TECHNOLOGIES, ...TECHNOLOGIES2, ...TECHNOLOGIES3]

// slide a row by `dx` pixels by scrubbing its CSS animation, so it carries on from wherever it is dropped
const slide = (row, dx) => {
  const track = row.firstElementChild
  const anim = track.getAnimations()[0]
  if (!anim) return void (row.scrollLeft -= dx) // reduced motion: no animation to scrub
  const { duration } = anim.effect.getTiming()
  const dir = track.classList.contains("marquee-rev") ? 1 : -1
  const t = anim.currentTime + (dir * dx * duration) / (track.offsetWidth / 2)
  anim.currentTime = ((t % duration) + duration) % duration
}

// Auto-scrolling tool tiles (CSS keyframes, see .marquee-track in index.css). rows > 1 alternates direction.
// The track is absolute so its width never feeds into the grid sizing.
// `repeat` pads short lists so one copy is always wider than its card.
const ToolsMarquee = ({ size = 54, rows = 1, tools = ALL, repeat = 1 }) => {
  const drag = useRef({ x: null, moved: false })

  const start = (e) => {
    drag.current = { x: e.clientX, moved: false }
  }
  const move = (e) => {
    const d = drag.current
    if (d.x === null || !e.buttons) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) < 5) return // still a click
    if (!d.moved) e.currentTarget.setPointerCapture(e.pointerId)
    d.moved = true
    d.x = e.clientX
    slide(e.currentTarget, dx)
  }
  // on the Home card the row sits inside a link: a drag must not open it
  const click = (e) => {
    if (drag.current.moved) e.preventDefault()
  }

  return (
    <div className="flex w-full flex-col gap-2.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      {Array.from({ length: rows }, (_, r) => {
        const row = tools.filter((_, i) => i % rows === r)
        const items = Array.from({ length: repeat }, () => row).flat()
        return (
          <div
            key={r}
            className="relative cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
            style={{ height: size }}
            onPointerDown={start}
            onPointerMove={move}
            onClickCapture={click}
            onDragStart={(e) => e.preventDefault()}
          >
            <div className={`marquee-track absolute left-0 top-0 flex w-max ${r % 2 ? "marquee-rev" : ""}`} style={{ "--dur": `${items.length * 3.5}s` }}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex gap-3 pr-3" aria-hidden={copy === 1}>
                  {items.map(({ image, name, white }, i) => (
                    <div
                      key={i}
                      className="flex shrink-0 items-center justify-center rounded-[18px] border-[1.5px] border-white/80 bg-gradient-to-b from-[var(--tile-from)] to-[var(--tile-to)]"
                      style={{ width: size, height: size }}
                    >
                      <img src={image} alt={copy === 0 && i < row.length ? name : ""} title={name} className={`size-1/2 object-contain ${white ? "[filter:var(--white-logo)]" : ""}`} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ToolsMarquee
