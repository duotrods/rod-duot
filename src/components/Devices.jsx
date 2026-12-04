import { Card } from "./bento"

// CSS device frames for case-study screenshots. Screens show the top of a tall image.
export const Laptop = ({ src, className = "" }) => (
  <div className={`drop-shadow-[0_12px_12px_rgba(0,0,0,0.22)] ${className}`}>
    <div className="mx-[2.6%] rounded-xl border-[1.5px] border-[#3a3a3a] bg-[#141414] p-1.5">
      <div className="aspect-[1.6] overflow-hidden rounded-[5px]">
        <img src={src} alt="" loading="lazy" className="w-full" />
      </div>
    </div>
    <div className="h-3 rounded-b-xl rounded-t-[2px] border border-[#9a9a9a] bg-gradient-to-b from-[#e4e4e4] to-[#b9b9b9]" />
  </div>
)

export const Phone = ({ src, className = "" }) => (
  <div className={`relative aspect-[190/389] overflow-hidden rounded-[30px] border-[1.5px] border-[#3a3a3a] bg-[#121212] shadow-[0_16px_28px_-6px_rgba(0,0,0,0.4)] ${className}`}>
    <div className="absolute inset-x-[2.4%] bottom-[1.9%] top-[3.7%] overflow-hidden rounded-b-[22px] rounded-t-[10px]">
      <img src={src} alt="" loading="lazy" className="w-full" />
    </div>
    <div className="absolute left-1/2 top-[0.9%] h-[2.3%] w-[23%] -translate-x-1/2 rounded-full bg-[#0a0a0a]" />
  </div>
)

// grey stage with a laptop, plus an optional caption
export const Shot = ({ src, caption, laptop = "w-[67%]", h = "h-[218px]", center = false, className = "" }) => (
  <Card className={`p-2.5 ${className}`}>
    <div className={`flex justify-center overflow-hidden rounded-[20px] bg-[#c9c9c9] ${center ? "items-center" : "pt-3.5"} ${h}`}>
      <Laptop src={src} className={laptop} />
    </div>
    {caption && <p className="px-3 pb-3 pt-4 text-[14px] text-[var(--text)]">{caption}</p>}
  </Card>
)

// card artwork: a flat image, or (when `shots` is set) two laptops laid over the background
export const CardArt = ({ entry, className = "" }) => (
  <div className={`relative aspect-[436/394] overflow-hidden rounded-[20px] ${entry.plain ? "bg-[#c9c9c9]" : ""} ${className}`}>
    <img src={entry.art} alt={entry.shots ? "" : `${entry.title} preview`} loading="lazy" className="size-full object-cover" />
    {entry.shots && (
      <>
        <Laptop src={entry.shots[0]} className="absolute left-[9.2%] top-[11.7%] w-[87.5%]" />
        <Laptop src={entry.shots[1]} className="absolute left-[2.8%] top-[55.8%] w-[56.9%]" />
      </>
    )}
  </div>
)
