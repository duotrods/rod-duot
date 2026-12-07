import { useLayoutEffect, useRef, useState } from "react"
import { useLocation, useNavigationType } from "react-router-dom"
import { Card, Label, PAGE_CLASS, useBentoTheme } from "../components/bento"
import BentoNavbar from "../components/BentoNavbar"
import { CardArt } from "../components/Devices"
import { FILTERS, LIST } from "../constants/projectList"

// where the visitor was, so returning from a project lands on the same spot
const saved = { filter: "All", top: 0 }

const ProjectsPage = () => {
  // POP = browser back; state.restore = the back button on a project page
  const navType = useNavigationType()
  const { state } = useLocation()
  const returning = navType === "POP" || state?.restore
  const page = useRef(null)
  const { style } = useBentoTheme()
  const [filter, setFilter] = useState(returning ? saved.filter : "All")
  saved.filter = filter

  // restore on the way in, remember on the way out
  useLayoutEffect(() => {
    const el = page.current
    if (returning) el.scrollTop = saved.top
    return () => {
      saved.top = el.scrollTop
    }
  }, [])
  const items = LIST.filter((p) => filter === "All" || p.filters.includes(filter))

  return (
    <div ref={page} className={PAGE_CLASS} style={style}>
      <main className="mx-auto flex max-w-[2200px] flex-col gap-2 p-6">
        <BentoNavbar active="Projects" />
        <Card className="flex min-h-[190px] flex-col gap-6 p-7 md:flex-row md:justify-between">
          <div className="flex flex-col justify-between gap-4">
            <Label>Projects</Label>
            <h1 className="text-[40px] font-normal leading-none text-[var(--text)] sm:text-[56px]">PROJECTS</h1>
            <p className="text-[14px] text-[var(--text)]">SELECTED WORK FROM RECENT YEARS.</p>
          </div>
          <div className="flex flex-col justify-between gap-4 md:items-end">
            <div className="flex flex-wrap gap-2.5">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`cursor-pointer rounded-[20px] px-[18px] py-[11px] text-[14px] leading-[18px] ${f === filter ? "bg-[var(--text)] text-[var(--from)]" : "bg-black/[0.08] text-[var(--text)]"}`}
                >
                  {f}
                </button>
              ))}
            </div>
            <p className="text-[14px] text-[var(--muted)]">Last Update: Dec 3, 2026</p>
          </div>
        </Card>

        <section className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <Card key={p.slug} to={`/projects/${p.slug}`} className="flex flex-col p-2.5" arrowClass="bottom-[11.5px] right-[11.5px]">
              <CardArt entry={p} />
              <div className="flex flex-wrap gap-2 px-3.5 pt-3.5">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-xl bg-white/55 px-[11px] py-[7px] text-[12px] leading-4 text-[#151515]">{t}</span>
                ))}
              </div>
              <p className="truncate px-3 pb-3.5 pr-16 pt-4 text-[20px] text-[var(--text)]">{p.title}</p>
            </Card>
          ))}
        </section>
      </main>
    </div>
  )
}

export default ProjectsPage
