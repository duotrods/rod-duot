import { useEffect, useRef } from "react"
import { useParams } from "react-router-dom"
import { Card, Label, Title, PAGE_CLASS, useBentoTheme } from "../components/bento"
import BentoNavbar from "../components/BentoNavbar"
import { CardArt } from "../components/Devices"
import K2Study from "./K2Study"
import LenseStudy from "./LenseStudy"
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
            {slug === "k2-recovery" ? <K2Study /> : slug === "lense" ? <LenseStudy /> : <Generic entry={entry} project={PROJECTS.find((p) => p.slug === slug)} />}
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
