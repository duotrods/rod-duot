import { TECHNOLOGIES, TECHNOLOGIES2, TECHNOLOGIES3 } from "../constants"

const ALL = [...TECHNOLOGIES, ...TECHNOLOGIES2, ...TECHNOLOGIES3]

// Auto-scrolling tool tiles (CSS keyframes, see .marquee-track in index.css). rows > 1 alternates direction.
// The track is absolute so its width never feeds into the grid sizing.
const ToolsMarquee = ({ size = 54, rows = 1 }) => (
  <div className="flex w-full flex-col gap-2.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
    {Array.from({ length: rows }, (_, r) => {
      const items = ALL.filter((_, i) => i % rows === r)
      return (
        <div key={r} className="relative overflow-hidden" style={{ height: size }}>
          <div className={`marquee-track absolute left-0 top-0 flex w-max ${r % 2 ? "marquee-rev" : ""}`} style={{ "--dur": `${items.length * 3.5}s` }}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex gap-3 pr-3" aria-hidden={copy === 1}>
                {items.map(({ image, name }) => (
                  <div
                    key={name}
                    className="flex shrink-0 items-center justify-center rounded-[18px] border-[1.5px] border-white/80 bg-gradient-to-b from-[var(--tile-from)] to-[var(--tile-to)]"
                    style={{ width: size, height: size }}
                  >
                    <img src={image} alt={copy === 0 ? name : ""} className="size-1/2 object-contain" />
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

export default ToolsMarquee
