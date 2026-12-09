import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { motion, useReducedMotion } from "framer-motion"
import { Card, Label, Title, PAGE_CLASS, useBentoTheme, useFitHeight } from "../components/bento"
import BentoNavbar from "../components/BentoNavbar"
import { SOCIALS } from "../components/socials"
import ToolsMarquee from "../components/ToolsMarquee"
import { CERTIFICATIONS, EXPERIENCES } from "../constants"
import portrait from "../assets/home/portrait.png"
import glow from "../assets/about/glow.svg"
import arrow from "../assets/home/arrow.svg"

// "What I do best" slides
const BEST = [
  { title: "SOFTWARE ENGINEERING", text: "Building full-stack apps with React, Node.js and Firebase, like Lense, a role-based incident and CCTV fault platform for UK highway schemes." },
  { title: "UI/UX DESIGN", text: "Designing clear, user-friendly interfaces in Figma and turning them into responsive, polished websites." },
  { title: "WEBSITE DEVELOPMENT", text: "Shipping responsive WordPress and Elementor websites for clients in the US and Australia." },
  { title: "IDEA TO LAUNCH", text: "Wireframes, design, code and deployment. My DOST feedback system won 2nd Best Innovation in Region XI, 2024." },
]

// auto-advancing slides you can also drag; keyed on index so any change restarts the wait.
// Hover does not pause (it looked stuck); holding the card or keyboard focus does.
const useSlides = (count, delay, reduceMotion) => {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || reduceMotion) return
    const id = setTimeout(() => setIndex((index + 1) % count), delay)
    return () => clearTimeout(id)
  }, [index, paused, reduceMotion, count, delay])
  const onPointerDown = (e) => {
    const startX = e.clientX
    setPaused(true)
    // listen on window so releasing outside the card still ends the drag
    const end = (up) => {
      window.removeEventListener("pointerup", end)
      window.removeEventListener("pointercancel", end)
      setPaused(false)
      const dx = up.clientX - startX
      if (up.type === "pointerup" && Math.abs(dx) > 40) setIndex((i) => (i + (dx < 0 ? 1 : -1) + count) % count)
    }
    window.addEventListener("pointerup", end)
    window.addEventListener("pointercancel", end)
  }
  const handlers = {
    onPointerDown,
    onFocus: (e) => e.target.matches(":focus-visible") && setPaused(true),
    onBlur: () => setPaused(false),
  }
  return [index, setIndex, handlers]
}

const startYear = (period) => period.match(/\d{4}/)?.[0] ?? period
const ROLES = EXPERIENCES.slice(0, 4).sort((a, b) => startYear(b.period) - startYear(a.period))

const Dots = ({ count, index, onSelect, label }) => (
  <div className="flex items-center justify-center gap-2">
    {Array.from({ length: count }, (_, i) => (
      <button
        key={i}
        type="button"
        aria-label={`${label} ${i + 1} of ${count}`}
        aria-current={i === index}
        onClick={() => onSelect(i)}
        className="size-[9px] rounded-full"
        style={{ background: i === index ? "var(--text)" : "var(--dot)" }}
      />
    ))}
  </div>
)

const AboutPage = () => {
  const { style } = useBentoTheme()
  // content is 988 tall; 120 = padding + navbar + gap, kept full size so the navbar matches other pages
  const fit = useFitHeight(988, 120)
  const reduceMotion = useReducedMotion()
  const [cert, setCert, certDrag] = useSlides(CERTIFICATIONS.length, 4000, reduceMotion)
  const [best, setBest, bestDrag] = useSlides(BEST.length, 5000, reduceMotion)
  const c = CERTIFICATIONS[cert]
  const b = BEST[best]

  return (
    <div className={PAGE_CLASS} style={style}>
      <main className="mx-auto flex max-w-[2200px] flex-col gap-2 p-6">
        <BentoNavbar active="About" />

        <div className="flex flex-col gap-2" style={fit}>
          <section className="grid gap-2 md:grid-cols-2 lg:flex-1 lg:grid-cols-[640fr_424fr_315fr]">
            {/* column 1: about + experience */}
            <div className="flex flex-col gap-2 md:col-span-2 lg:col-span-1 lg:min-h-[988px]">
              <Card className="min-h-[420px] p-6 sm:p-8 lg:flex-[480_1_0%]">
                <div className="pointer-events-none absolute left-[46%] top-[40%] size-[440px] [opacity:var(--glow)]">
                  <div className="absolute -inset-[22.73%]">
                    <img src={glow} alt="" className="block size-full max-w-none" />
                  </div>
                </div>
                <div className="relative flex flex-col">
                  <Label>About</Label>
                  <h1 className="mt-4 text-[18px] font-normal leading-normal text-[var(--text)] min-[460px]:text-[26px] sm:text-[34px]">
                    SOFTWARE ENGINEER
                    <br />
                    WITH A DESIGNER&apos;S EYE.
                  </h1>
                  <div className="mt-6 flex max-w-[560px] flex-col gap-[18px] text-[14px] text-[var(--text)]">
                    <p>
                      I&apos;m a Software Developer and UI/UX Designer who enjoys turning complex challenges into practical, intuitive digital solutions.
                    </p>
                    <p>
                      My work spans full-stack development, UI/UX design, and business systems. I use technologies like React, TypeScript, Node.js, Firebase, and Supabase to build scalable applications, while leveraging Figma to create thoughtful user experiences.
                    </p>
                    <p>
                      I believe great software isn&apos;t just about writing code. It&apos;s about understanding problems, simplifying complex processes, and creating solutions that make a meaningful difference.
                    </p>
                  </div>
                </div>
              </Card>

              <Card to="/experience" className="flex min-h-[460px] flex-col justify-between gap-8 p-6 sm:p-7 lg:flex-[500_1_0%]" arrowClass="right-[29.5px] top-[26.5px]">
                <div className="flex flex-col gap-3.5">
                  <Label>Experience</Label>
                  <Title>WHERE I&apos;VE WORKED</Title>
                </div>
                <ul>
                  {ROLES.map((r) => (
                    <li key={r.company} className="grid grid-cols-[56px_1fr] gap-x-2 border-t border-[var(--divider)] py-4 sm:grid-cols-[100px_1fr]">
                      <span className="pt-0.5 text-[16px] text-[var(--muted)]">{startYear(r.period)}</span>
                      <div>
                        <p className="text-[17px] font-medium text-[var(--text)]">{r.role}</p>
                        <p className="mt-1.5 text-[15px] text-[var(--muted)]">{r.company}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* column 2: photo, what I do best, tools */}
            <div className="flex flex-col gap-2 md:min-h-[988px]">
              <Card className="h-[380px] md:h-auto md:flex-[420_1_0%]">
                <img src={portrait} alt="Rod Du-ot, black and white portrait" className="absolute inset-0 size-full origin-bottom scale-125 object-contain lg:max-[1299px]:scale-100 object-bottom" />
              </Card>
              <Card className="cursor-grab touch-pan-y select-none active:cursor-grabbing flex min-h-[260px] flex-col p-7 md:flex-[322_1_0%]" {...bestDrag}>
                <Label>What I do best</Label>
                <motion.div key={best} initial={reduceMotion ? false : { opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                  <p className="mt-4 text-[27px] leading-[34px] text-[var(--text)]">{b.title}</p>
                  <p className="mt-9 max-w-[360px] text-[14px] text-[var(--text)]">{b.text}</p>
                </motion.div>
                <div className="mt-auto pt-6">
                  <Dots count={BEST.length} index={best} onSelect={setBest} label="Skill" />
                </div>
              </Card>
              <Card className="flex min-h-[200px] flex-col justify-between gap-6 p-7 md:flex-[230_1_0%]">
                <div className="flex flex-col gap-3.5">
                  <Label>Tools I Use</Label>
                  <Title>MY DAILY STACK</Title>
                </div>
                <ToolsMarquee size={54} />
              </Card>
            </div>

            {/* column 3: socials, certifications, education, resume */}
            <div className="flex flex-col gap-2 md:min-h-[988px]">
              <div className="grid grid-cols-3 gap-2">
                {SOCIALS.map(({ name, icon, href, size = 25 }) => (
                  <Card key={name} href={href} aria-label={name} className="flex h-[90px] items-center justify-center">
                    <img src={icon} alt="" width={size} height={size} className="[filter:var(--flip)]" />
                  </Card>
                ))}
              </div>
              <Card
                className="cursor-grab touch-pan-y select-none active:cursor-grabbing flex min-h-[250px] flex-col p-7 md:flex-[270_1_0%]"
                {...certDrag}
              >
                <Label>Certifications</Label>
              <Link to="/certifications" aria-label="View all certifications" className="absolute right-[24px] top-[22px] transition-transform hover:-translate-y-0.5">
                <img src={arrow} alt="" className="size-10 [filter:var(--flip)]" />
              </Link>
                <motion.div key={cert} initial={reduceMotion ? false : { opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                  <p className="mt-4 text-[27px] leading-[34px] text-[var(--text)]">{c.title.toUpperCase()}</p>
                  <p className="mt-4 text-[14px] text-[var(--soft)]">
                    {c.issuer}
                    <br />
                    {c.date}
                  </p>
                </motion.div>
                <div className="mt-auto pt-4">
                  <Dots count={CERTIFICATIONS.length} index={cert} onSelect={setCert} label="Certificate" />
                </div>
              </Card>
              <Card className="flex min-h-[200px] flex-col gap-4 p-7 md:flex-[224_1_0%]">
                <Label>Education</Label>
                <Title>BSIT</Title>
                <p className="max-w-[255px] text-[14px] text-[var(--text)]">
                  Information Technology
                  <br />
                  Davao del Norte State College · Class of 2024
                </p>
              </Card>
              <Card href="/Rod_Du-ot_CV.pdf" download target="_blank" rel="noopener noreferrer" className="flex min-h-[200px] flex-col gap-4 p-7 md:flex-[282_1_0%]" arrowClass="bottom-[29.5px] right-[29.5px]">
                <Label>Resume</Label>
                <Title>
                  DOWNLOAD
                  <br />
                  RESUME
                </Title>
              </Card>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default AboutPage
