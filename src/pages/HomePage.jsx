import { useEffect, useState } from "react"
import { Card, Label, Title, PAGE_CLASS, useBentoTheme, useFitHeight } from "../components/bento"
import ToolsMarquee from "../components/ToolsMarquee"
import portrait from "../assets/about/portrait.png"
import glow from "../assets/home/glow.svg"
import logo from "../assets/home/logo.svg"
import dot from "../assets/home/dot.svg"
import plus from "../assets/home/plus.svg"
import sun from "../assets/home/sun.svg"
import thumbLense from "../assets/home/thumb-lense.png"
import thumbK2 from "../assets/home/thumb-k2.png"
import thumbInacio from "../assets/projects/inacio/cover.jpg"

const EMAIL = "mailto:duotrodolinor@gmail.com"
const GITHUB = "https://github.com/duotrods"
const BEHANCE = "https://www.behance.net/rodolinorduot"
const LINKEDIN = "https://www.linkedin.com/in/rod-olinor-du-ot-87a912278/"

const THUMBS = [
  ["Lense", thumbLense],
  ["K2 Recovery", thumbK2],
  ["Inacio Construction", thumbInacio],
]

// contribution level 0 (none, lightest) .. 4 (most, darkest)
const SHADES = ["#c2c2c2", "#a6a6a6", "#7a7a7a", "#4a4a4a", "#1e1e1e"]
const WEEKS_SHOWN = 22
const CACHE = "gh-contributions"
const EMPTY = Array.from({ length: WEEKS_SHOWN }, () => Array(7).fill(0))

// days (oldest first) -> the last WEEKS_SHOWN weeks as columns of 7 levels, Sunday first
const toWeeks = (days) => {
  const weeks = []
  days.forEach(({ date, level }) => {
    const dow = new Date(`${date}T00:00:00Z`).getUTCDay()
    if (!weeks.length || dow === 0) weeks.push(Array(7).fill(0))
    weeks.at(-1)[dow] = level
  })
  return weeks.slice(-WEEKS_SHOWN)
}

// real activity from a public contributions API; shows the last visit's data (or blanks) until it loads
const useContributions = () => {
  const [weeks, setWeeks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CACHE)) ?? EMPTY
    } catch {
      return EMPTY
    }
  })
  useEffect(() => {
    const ctrl = new AbortController()
    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB.split("/").pop()}?y=last`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(({ contributions }) => {
        const next = toWeeks(contributions)
        setWeeks(next)
        try {
          localStorage.setItem(CACHE, JSON.stringify(next))
        } catch {
          /* storage unavailable */
        }
      })
      .catch(() => {}) // keep what is shown if offline or the API is down
    return () => ctrl.abort()
  }, [])
  return weeks
}

const useClock = () => {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(id)
  }, [])
  return {
    day: now.toLocaleDateString("en-US", { weekday: "long" }),
    time: now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
  }
}

// 658 top row + 322 bottom row + 8 gap + 48 padding: the shortest the desktop layout can be
const DESIGN_HEIGHT = 1036

const HomePage = () => {
  const fit = useFitHeight(DESIGN_HEIGHT)
  const { mode, setMode, style } = useBentoTheme()
  const { day, time } = useClock()
  const weeks = useContributions()
  const dark = mode === "dark"

  return (
    <div className={PAGE_CLASS} style={style}>
      <main className="mx-auto flex max-w-[2200px] flex-col gap-2 p-6" style={fit}>
        {/* top block */}
        <section className="grid gap-2 md:grid-cols-2 lg:flex-[658_1_0%] lg:grid-cols-[640fr_424fr_315fr]">
          <Card className="flex min-h-[460px] flex-col justify-between p-6 sm:p-8 md:col-span-2 lg:col-span-1 lg:min-h-[658px]">
            <div className="pointer-events-none absolute left-[46%] top-[26%] size-[440px] [opacity:var(--glow)]">
              <div className="absolute -inset-[22.73%]">
                <img src={glow} alt="" className="block size-full max-w-none" />
              </div>
            </div>
            <div className="relative flex items-start justify-between">
              <img src={logo} alt="Rod Du-ot logo" width={59} height={64} className="-scale-x-100 [filter:var(--flip)]" />
              <div className="flex flex-col items-end gap-0.5">
                <p className="text-[21px] text-[var(--muted)]">{day}</p>
                <p className="text-[36px] text-[var(--text)]">{time}</p>
              </div>
            </div>
            <div className="relative flex flex-col gap-10">
              <h1 className="text-[17px] font-normal leading-[28px] text-[var(--text)] min-[460px]:text-[22px] min-[460px]:leading-[32px] sm:text-[34px] sm:leading-[46px]">
                <span className="block lg:whitespace-nowrap">HELLO: I&apos;M ROD 👋</span>
                <span className="block lg:whitespace-nowrap">UI/UX DESIGNER + SOFTWARE</span>
                <span className="block lg:whitespace-nowrap">ENGINEER ✨ PROBABLY.</span>
              </h1>
              <div className="flex gap-8 whitespace-nowrap text-[16px] leading-[27px] text-[var(--soft)] sm:gap-16 sm:text-[19px]">
                <ul>
                  <li><a href={BEHANCE} className="hover:underline">BEHANCE</a></li>
                  <li>DRIBBBLE</li>
                  <li><a href={EMAIL} className="hover:underline">EMAIL</a></li>
                </ul>
                <ul>
                  <li><a href={LINKEDIN} className="hover:underline">LINKEDIN</a></li>
                  <li>X (TWITTER)</li>
                </ul>
              </div>
            </div>
          </Card>

          <div className="flex flex-col gap-2 md:min-h-[640px] lg:min-h-0">
            <Card className="h-[380px] md:h-auto md:flex-[409_1_0%]">
              <img src={portrait} alt="Rod Du-ot" className="absolute left-1/2 top-[9%] h-[158%] w-auto max-w-none -translate-x-1/2" />
            </Card>
            <Card soft to="/contact"className="flex min-h-[200px] flex-col gap-5 p-7 md:flex-[241_1_0%]" arrowClass="bottom-[29.5px] right-[29.5px]">
              <Label>Say Hello 👋</Label>
              <Title>LET&apos;S WORK TOGETHER</Title>
            </Card>
          </div>

          <div className="flex flex-col gap-2 md:min-h-[640px] lg:min-h-0">
            <Card className="flex min-h-[99px] flex-col justify-between p-6 md:flex-[99_1_0%]">
              <Label>Status</Label>
              <div className="flex items-center gap-2.5">
                <img src={dot} alt="" className="size-[9px]" />
                <p className="text-[20px] text-[var(--text)]">AVAILABLE</p>
              </div>
              <img src={plus} alt="" className="absolute right-[25.5px] top-[18.5px] size-10 [filter:var(--flip)]" />
            </Card>
            <button
              type="button"
              onClick={() => setMode(dark ? "light" : "dark")}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className="relative flex min-h-[150px] cursor-pointer flex-col items-start justify-between overflow-hidden rounded-[26px] border-[1.5px] border-white/[0.18] bg-gradient-to-b from-[#7e7e7e] to-[#646464] p-7 text-left transition-transform hover:-translate-y-0.5 md:flex-[186_1_0%]"
            >
              <img src={sun} alt="" className="size-11" />
              <span className="text-[17px] tracking-[0.4px] text-[rgba(242,242,242,0.85)]">
                {dark ? "SWITCH TO LIGHT MODE." : "SWITCH TO DARK MODE."}
              </span>
            </button>
            <Card to="/projects" className="flex min-h-[200px] flex-col gap-4 p-7 md:flex-[224_1_0%]" arrowClass="bottom-[29.5px] right-[29.5px]">
              <Label>Works</Label>
              <Title>VIEW MY WORK</Title>
            </Card>
            <Card to="/about" className="flex min-h-[110px] flex-col gap-3.5 p-6 md:flex-[125_1_0%]" arrowClass="bottom-[25.5px] right-[25.5px]">
              <Label>About</Label>
            </Card>
          </div>
        </section>

        {/* bottom block */}
        <section className="grid gap-2 md:grid-cols-2 lg:flex-[322_1_0%] lg:grid-cols-[499fr_433fr_447fr]">
          <Card to="/projects" className="flex min-h-[322px] flex-col justify-between gap-6 p-7" arrowClass="right-[29.5px] top-[26.5px]">
            <div className="flex flex-col gap-3.5">
              <Label>Case Studies</Label>
              <Title>
                SOFTWARE, WEBSITES
                <br />
                &amp; UX PROCESS.
              </Title>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {THUMBS.map(([name, src]) => (
                <figure key={name}>
                  <img src={src} alt={`${name} preview`} className="aspect-[141/90] w-full rounded-[14px] object-cover lg:aspect-auto lg:h-[110px]" />
                  <figcaption className="mt-2 text-[12px] text-[var(--text)]">{name}</figcaption>
                </figure>
              ))}
            </div>
          </Card>

          <Card href={GITHUB} className="flex min-h-[322px] flex-col justify-between gap-6 p-7">
            <div className="flex flex-col gap-3.5">
              <Label>GitHub Activity</Label>
              <Title>CONTRIBUTION GRAPH</Title>
            </div>
            <div className="grid w-full grid-flow-col grid-rows-7 auto-cols-fr gap-1 [filter:var(--flip)]" aria-hidden="true">
              {weeks.flatMap((week, w) =>
                week.map((level, d) => (
                  <div key={`${w}-${d}`} className="h-3.5 w-full rounded-[3px] sm:h-4" style={{ background: SHADES[level] }} />
                )),
              )}
            </div>
          </Card>

          <Card to="/skills" className="flex min-h-[322px] flex-col justify-between gap-6 p-7 md:col-span-2 lg:col-span-1">
            <div className="flex flex-col gap-3.5">
              <Label>Tools I Use</Label>
              <Title>MY DAILY STACK</Title>
            </div>
            <ToolsMarquee size={64} rows={2} />
          </Card>
        </section>
      </main>
    </div>
  )
}

export default HomePage
