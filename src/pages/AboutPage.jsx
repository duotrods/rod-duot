import { useState } from "react"
import { Card, Label, Title, PAGE_CLASS, useBentoTheme } from "../components/bento"
import BentoNavbar from "../components/BentoNavbar"
import { SOCIALS } from "../components/socials"
import ToolsMarquee from "../components/ToolsMarquee"
import { CERTIFICATIONS, EXPERIENCES, SERVICES } from "../constants"
import portrait from "../assets/home/portrait.png"
import glow from "../assets/about/glow.svg"

// "What I do best" slides: the first is from the design, the rest come from SERVICES
const BEST = [
  { title: "UI/UX DESIGN", text: "Designing clear, user-friendly interfaces in Figma and turning them into responsive, polished websites." },
  ...SERVICES.filter((s) => s.title !== "UI/UX Design").slice(0, 3).map((s) => ({ title: s.title.toUpperCase(), text: s.description })),
]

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
  const [cert, setCert] = useState(0)
  const [best, setBest] = useState(0)
  const c = CERTIFICATIONS[cert]
  const b = BEST[best]

  return (
    <div className={PAGE_CLASS} style={style}>
      <main className="mx-auto flex max-w-[2200px] flex-col gap-2 p-6 lg:min-h-full">
        <BentoNavbar active="About" />

        <section className="grid gap-2 md:grid-cols-2 lg:flex-1 lg:grid-cols-[640fr_424fr_315fr]">
          {/* column 1: about + experience */}
          <div className="flex flex-col gap-2 md:col-span-2 lg:col-span-1 lg:min-h-[988px]">
            <Card className="min-h-[420px] p-6 sm:p-8 lg:flex-[420_1_0%]">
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
                    Graduated in 2024 with a BS in Information Technology from Davao del Norte State College. Today I&apos;m a Software Developer at Chellan Highway Safety Services Ltd., building Lense and shipping full-stack products with React, Node.js and Firebase.
                  </p>
                  <p>
                    I also design interfaces in Figma and bring them to life with WordPress and Elementor. Earlier, I built the DOST Customer Satisfaction Feedback System, recognized for innovation.
                  </p>
                </div>
              </div>
            </Card>

            <Card to="/experience" className="flex min-h-[460px] flex-col justify-between gap-8 p-6 sm:p-7 lg:flex-[560_1_0%]" arrowClass="right-[29.5px] top-[26.5px]">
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
            <Card className="flex min-h-[260px] flex-col p-7 md:flex-[322_1_0%]">
              <Label>What I do best</Label>
              <p className="mt-4 text-[27px] leading-[34px] text-[var(--text)]">{b.title}</p>
              <p className="mt-9 max-w-[360px] text-[14px] text-[var(--text)]">{b.text}</p>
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
            <Card className="flex min-h-[250px] flex-col p-7 md:flex-[270_1_0%]">
              <Label>Certifications</Label>
              <p className="mt-4 text-[27px] leading-[34px] text-[var(--text)]">{c.title.toUpperCase()}</p>
              <p className="mt-4 text-[14px] text-[var(--soft)]">
                {c.issuer}
                <br />
                {c.date}
              </p>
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
      </main>
    </div>
  )
}

export default AboutPage
