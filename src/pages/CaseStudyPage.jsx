import { useEffect, useRef } from "react"
import { Link, useParams } from "react-router-dom"
import { Card, Label, Title, PAGE_CLASS, useBentoTheme } from "../components/bento"
import BentoNavbar from "../components/BentoNavbar"
import { CardArt } from "../components/Devices"
import K2Study from "./K2Study"
import LenseStudy from "./LenseStudy"
import DentalStudy from "./DentalStudy"
import InacioStudy from "./InacioStudy"
import AllTimesStudy from "./AllTimesStudy"
import { PROJECTS } from "../constants"
import { LIST } from "../constants/projectList"

const Body = ({ children }) => <p className="text-[14px] leading-[22px] text-[var(--text)]">{children}</p>

const Generic = ({ entry, project }) => (
  <>
    <Card className="grid gap-6 p-8 lg:min-h-[520px] lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-10">
        <div className="flex flex-col gap-6">
          <Label>Case Study{project?.role ? ` · ${project.role}` : ""}</Label>
          <h1 className="text-[28px] font-normal leading-[1.3] text-[var(--text)] sm:text-[40px] sm:leading-[52px]">{entry.title}</h1>
        </div>
        <div className="flex flex-col gap-8">
          <Body>{project?.description ?? "The full case study for this project is coming soon."}</Body>
          <div className="flex flex-wrap gap-3 text-[13px]">
            {entry.tags.map((t, i) => (
              <span key={t} className={`rounded-[18px] px-4 py-2.5 ${i ? "bg-black/[0.08] text-[var(--text)]" : "bg-[var(--text)] text-[var(--from)]"}`}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <CardArt entry={entry} className="self-start" />
    </Card>

    {project && (
      <section className="grid gap-2 lg:grid-cols-3">
        {[["The problem", project.problem], ["The process", project.process], ["The solution", project.solution]]
          .filter(([, text]) => text)
          .map(([label, text]) => (
            <Card key={label} className="flex flex-col gap-5 p-7">
              <Label>{label}</Label>
              <Body>{text}</Body>
            </Card>
          ))}
      </section>
    )}

    {project?.images?.length > 0 && (
      <section className="grid gap-2 sm:grid-cols-2">
        {project.images.map((src) => (
          <Card key={src} className="p-2.5">
            <img src={src} alt="" loading="lazy" className="w-full rounded-[20px]" />
          </Card>
        ))}
      </section>
    )}

    {(project?.technologies?.length > 0 || project?.link) && (
      <Card className="flex flex-wrap items-center gap-4 p-7">
        {project.technologies.length > 0 && <p className="text-[16px] text-[var(--muted)]">Tools</p>}
        {project.technologies.map((t) => (
          <div key={t.name} title={t.name} className="flex size-[42px] items-center justify-center rounded-[14px] border-[1.5px] border-white/80 bg-gradient-to-b from-[var(--tile-from)] to-[var(--tile-to)]">
            <img src={t.image} alt={t.name} className="size-6" />
          </div>
        ))}
        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="ml-auto rounded-[20px] bg-[var(--text)] px-[18px] py-[11px] text-[14px] text-[var(--from)]">
            View project
          </a>
        )}
      </Card>
    )}
  </>
)

// projects with their own designed page; the rest use <Generic>
const STUDIES = {
  "k2-recovery": K2Study,
  lense: LenseStudy,
  "family-dental": DentalStudy,
  "inacio-general-construction": InacioStudy,
  "all-times-construction": AllTimesStudy,
}

const CaseStudyPage = () => {
  const { slug } = useParams()
  const { style } = useBentoTheme()
  const page = useRef(null)
  useEffect(() => {
    page.current?.scrollTo(0, 0)
  }, [slug])

  const i = LIST.findIndex((p) => p.slug === slug)
  const entry = LIST[i]
  const next = LIST[(i + 1) % LIST.length]
  const Study = STUDIES[slug]

  return (
    <div ref={page} className={PAGE_CLASS} style={style}>
      <main className="mx-auto flex max-w-[2200px] flex-col gap-2 p-6">
        <BentoNavbar active="Projects" />
        {!entry ? (
          <Card to="/projects" className="flex flex-col gap-4 p-8" arrowClass="bottom-[29.5px] right-[29.5px]">
            <Label>Case Study</Label>
            <Title>PROJECT NOT FOUND</Title>
          </Card>
        ) : (
          <>
            {/* sticky so the way back stays in reach while reading */}
            <div className="sticky top-3 z-20">
              <Card className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 px-3 py-2.5 shadow-md">
                <div className="flex min-w-0 items-center gap-4">
                  <Link to="/projects" state={{ restore: true }} className="shrink-0 rounded-[18px] bg-[var(--text)] px-[18px] py-[9px] text-[14px] text-[var(--from)] hover:opacity-85">
                    ← Back to Projects
                  </Link>
                  <p className="truncate text-[16px] text-[var(--text)]">{entry.title}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[14px]">
                  {entry.tags.map((t) => (
                    <span key={t} className="rounded-[18px] bg-black/[0.08] px-[14px] py-[9px] text-[var(--text)]">{t}</span>
                  ))}
                  <span className="px-3 text-[var(--muted)]">
                    {String(i + 1).padStart(2, "0")} / {String(LIST.length).padStart(2, "0")}
                  </span>
                </div>
              </Card>
            </div>
            {Study ? <Study /> : <Generic entry={entry} project={PROJECTS.find((p) => p.slug === slug)} />}
            <Card to={`/projects/${next.slug}`} className="flex min-h-[130px] flex-col gap-4 p-7 pr-20" arrowClass="bottom-[29.5px] right-[29.5px]">
              <Label>Next project</Label>
              <Title>{next.title}</Title>
            </Card>
          </>
        )}
      </main>
    </div>
  )
}

export default CaseStudyPage
