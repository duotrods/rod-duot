import { Link } from "react-router-dom"
import { FaMicrosoft, FaWindows } from "react-icons/fa6"
import { FcGoogle } from "react-icons/fc"
import { SiCanva, SiCisco, SiMysql, SiYoast } from "react-icons/si"
import { Card, Label, PAGE_CLASS, useBentoTheme } from "../components/bento"
import BentoNavbar from "../components/BentoNavbar"
import { EXPERIENCES } from "../constants"
import react from "../assets/tools/react.svg"
import vite from "../assets/tools/vite.svg"
import tailwind from "../assets/tools/tailwind.svg"
import firebase from "../assets/tools/firebase.svg"
import cloudflare from "../assets/tools/cloudflare.svg"
import figma from "../assets/tools/figma.svg"
import wordpress from "../assets/tools/wordpress.svg"
import elementor from "../assets/tools/elementor.svg"
import clickup from "../assets/tools/clickup.svg"
import ghl from "../assets/tools/ghl.jpg"
import html from "../assets/tools/html.svg"
import php from "../assets/tools/php.svg"
import xampp from "../assets/tools/xampp.svg"

const PILL = "rounded-[20px] bg-black/[0.08] px-[18px] py-[11px] text-[14px] leading-[18px] text-[var(--text)]"

const img = (src) => <img src={src} alt="" className="size-4 object-contain" />

// keyed by the technology names used in EXPERIENCES; a name with no logo shows as text only
const ICONS = {
  React: img(react),
  Vite: img(vite),
  "Tailwind CSS": img(tailwind),
  Firebase: img(firebase),
  Firestore: img(firebase),
  Cloudflare: img(cloudflare),
  Figma: img(figma),
  Wordpress: img(wordpress),
  Elementor: img(elementor),
  "Elementor Pro": img(elementor),
  ClickUP: img(clickup),
  GHL: img(ghl),
  HTML: img(html),
  PHP: img(php),
  MySQL: <SiMysql color="#4479a1" />,
  XAMPP: img(xampp),
  "Yoast SEO": <SiYoast color="#a4286a" />,
  "Google Workspace": <FcGoogle />,
  Canva: <SiCanva color="#00c4cc" />,
  Windows: <FaWindows color="#0078d4" />,
  Cisco: <SiCisco color="#1ba0d7" />,
  "MS Offices": <FaMicrosoft color="#d83b01" />,
}

const ExperiencePage = () => {
  const { style } = useBentoTheme()

  return (
    <div className={PAGE_CLASS} style={style}>
      <main className="mx-auto flex max-w-[2200px] flex-col gap-2 p-6">
        <BentoNavbar active="About" />

        <Card className="flex min-h-[190px] flex-col justify-between gap-4 p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Label>Experience</Label>
            <Link to="/about" className={`${PILL} hover:bg-black/[0.14]`}>← Back to About</Link>
          </div>
          <h1 className="text-[40px] font-normal leading-none text-[var(--text)] sm:text-[56px]">WHERE I&apos;VE WORKED</h1>
          <p className="text-[14px] text-[var(--text)]">{EXPERIENCES.length} ROLES ACROSS MY CAREER SO FAR.</p>
        </Card>

        {EXPERIENCES.map((e) => (
          <Card key={e.company} className="grid gap-6 p-7 lg:grid-cols-[320px_1fr]">
            <div className="flex flex-col gap-2 text-[14px] text-[var(--muted)]">
              <p className="text-[18px] text-[var(--text)]">{e.period}</p>
              <p>{e.employment}</p>
              <p>{e.location}</p>
            </div>
            <div className="flex max-w-[900px] flex-col gap-4">
              <div>
                <h2 className="text-[27px] font-normal leading-[34px] text-[var(--text)]">{e.role}</h2>
                <p className="mt-1.5 text-[16px] text-[var(--muted)]">{e.company}</p>
              </div>
              <p className="text-[14px] text-[var(--soft)]">{e.description}</p>
              <ul className="flex flex-wrap gap-2.5">
                {e.technologies.map((t) => (
                  <li key={t} className={`${PILL} flex items-center gap-2.5`}>
                    {/* white chip keeps dark logos visible in dark mode */}
                    {ICONS[t] && <span className="-my-1 -ml-2 flex size-[26px] items-center justify-center rounded-full bg-white">{ICONS[t]}</span>}
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </main>
    </div>
  )
}

export default ExperiencePage
