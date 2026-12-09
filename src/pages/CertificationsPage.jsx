import { Link } from "react-router-dom"
import { Card, Label, Title, PAGE_CLASS, useBentoTheme, useFitHeight } from "../components/bento"
import BentoNavbar from "../components/BentoNavbar"
import { CERTIFICATIONS } from "../constants"

const PILL = "rounded-[20px] bg-black/[0.08] px-[18px] py-[11px] text-[14px] leading-[18px] text-[var(--text)]"

const CertificationsPage = () => {
  const { style } = useBentoTheme()
  // content is 726 tall (190 header + 2 rows of 260 + gaps); 120 = padding + navbar + gap
  const fit = useFitHeight(726, 120)

  return (
    <div className={PAGE_CLASS} style={style}>
      <main className="mx-auto flex max-w-[2200px] flex-col gap-2 p-6">
        <BentoNavbar active="About" />

        <div className="flex flex-col gap-2" style={fit}>
          <Card className="flex min-h-[190px] flex-col justify-between gap-4 p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Label>Certifications</Label>
              <Link to="/about" className={`${PILL} hover:bg-black/[0.14]`}>← Back to About</Link>
            </div>
            <h1 className="text-[40px] font-normal leading-none text-[var(--text)] sm:text-[56px]">WHAT I&apos;VE EARNED</h1>
            <p className="text-[14px] text-[var(--text)]">{CERTIFICATIONS.length} CERTIFICATIONS, EACH LINKED TO ITS PROOF.</p>
          </Card>

          <section className="grid gap-2 md:grid-cols-2 lg:flex-1 lg:grid-rows-2">
            {CERTIFICATIONS.map((c) => (
              <Card key={c.title} href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`${c.title}, view certificate`} className="flex min-h-[260px] flex-col gap-4 p-7 pr-20" arrowClass="bottom-[29.5px] right-[29.5px]">
                <div className="flex items-center gap-3">
                {c.issuerLogo && <img src={c.issuerLogo} alt="" className="size-8 rounded-lg bg-white object-contain p-1" />}
                <Label>{c.issuer}</Label>
              </div>
                <Title>{c.title.toUpperCase()}</Title>
                <p className="text-[14px] text-[var(--soft)]">{c.date}</p>
                <span className={`${PILL} mt-auto w-fit`}>{c.category}</span>
              </Card>
            ))}
          </section>
        </div>
      </main>
    </div>
  )
}

export default CertificationsPage
