import { Card, Label, Title } from "./bento"
import ToolsMarquee from "./ToolsMarquee"

// Shared pieces of the case-study pages (K2 Recovery, Lense, ...)

export const Body = ({ children, className = "" }) => <p className={`text-[14px] leading-[22px] text-[var(--text)] ${className}`}>{children}</p>

export const Heading = ({ label, title }) => (
  <div className="flex flex-col gap-3.5">
    <Label>{label}</Label>
    <Title>{title}</Title>
  </div>
)

export const Tile = ({ name, src }) => (
  <div className="flex size-[42px] items-center justify-center rounded-[14px] border-[1.5px] border-white/80 bg-gradient-to-b from-[var(--tile-from)] to-[var(--tile-to)]">
    <img src={src} alt={name} title={name} className="size-6" />
  </div>
)

export const Meta = ({ label, children }) => (
  <Card className="flex min-h-[130px] flex-col gap-4 p-7">
    <p className="text-[16px] text-[var(--muted)]">{label}</p>
    {children}
  </Card>
)

export const Stack = ({ stack, label = "Stack" }) => (
  <Meta label={label}>
    {/* bleeds past the card padding so the row spans the whole box */}
    <div className="-mx-7">
      <ToolsMarquee size={60} repeat={3} tools={stack.map(([name, image]) => ({ name, image }))} />
    </div>
  </Meta>
)

export const Pills = ({ tags }) => (
  <div className="flex flex-wrap gap-3 text-[13px]">
    {tags.map((t, i) => (
      <span key={t} className={`rounded-[18px] px-4 py-2.5 ${i ? "bg-black/[0.08] text-[var(--text)]" : "bg-[var(--text)] text-[var(--from)]"}`}>{t}</span>
    ))}
  </div>
)

// swatches go in a 3-column layout: [0] [1] [2 tall] / [3 wide]
const SWATCH_CLS = ["", "", "lg:col-start-3 lg:row-span-2 lg:row-start-1 justify-end", "lg:col-span-2"]

export const ColourCard = ({ blurb, swatches }) => (
  <Card className="flex flex-col gap-6 p-8">
    <div className="grid gap-4 lg:grid-cols-2">
      <Heading label="Design system" title="COLOUR" />
      <Body className="text-[var(--soft)]">{blurb}</Body>
    </div>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[424fr_424fr_455fr] lg:grid-rows-2">
      {swatches.map(([name, hex, rgb, light], i) => (
        <div key={name} className={`flex min-h-[179px] flex-col justify-between gap-6 rounded-[20px] p-6 ${SWATCH_CLS[i]}`} style={{ background: hex, color: light ? "#151515" : "#f2f2f2" }}>
          <p className="my-auto text-[22px] font-medium">{name}</p>
          <div className="text-[12px] leading-[18px] opacity-70">
            <p>HEX {hex}</p>
            <p className="whitespace-pre">RGB  {rgb}</p>
          </div>
        </div>
      ))}
    </div>
  </Card>
)

const WEIGHTS = [["Bold", 700], ["SemiBold", 600], ["Medium", 500], ["Regular", 400]]

const SCALE = [["H1", "text-[34px] font-semibold"], ["H2", "text-[22px] font-medium"], ["Body", "text-[15px]"], ["Caption", "text-[12px]"]]

// `weights` rows are [name, weight, family?]; `scale` rows are [key, sample, classes, family?]
export const TypeCard = ({ font, family = `'${font}', sans-serif`, blurb, samples, weights = WEIGHTS, scale = SCALE.map(([k, c], i) => [k, samples[i], c]), titleClass = "text-[56px] sm:text-[80px] xl:text-[104px]" }) => (
  <Card className="flex flex-col gap-6 p-8">
    <div className="grid gap-4 lg:grid-cols-2">
      <Heading label="Design system" title="TYPOGRAPHY" />
      <Body className="text-[var(--soft)]">{blurb}</Body>
    </div>
    <div className="grid gap-8 lg:grid-cols-2" style={{ fontFamily: family }}>
      <div>
        <p className={`font-semibold leading-none text-[var(--text)] ${titleClass}`}>{font}</p>
        <p className="mt-10 text-[18px] leading-[28px] text-[var(--muted)]">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789</p>
      </div>
      <div className="flex flex-col text-[var(--text)]">
        {weights.map(([n, w, f]) => (
          <div key={n} className="flex items-center justify-between border-t border-[var(--divider)] py-3.5 text-[26px]" style={{ fontWeight: w, fontFamily: f }}>
            {n}<span className="font-['Geist_Mono'] text-[14px] font-normal text-[var(--muted)]">{w}</span>
          </div>
        ))}
        {scale.map(([k, v, c, f]) => (
          <div key={k} className="flex items-baseline gap-6 border-t border-[var(--divider)] py-3">
            <span className="w-[72px] shrink-0 font-['Geist_Mono'] text-[12px] text-[var(--muted)]">{k}</span>
            <span className={c} style={{ fontFamily: f }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  </Card>
)

// `grid` is the Figma drawing of the 1440px, 12-column grid
export const SpacingAndGrid = ({ title, blurb, steps, color, grid, margin = 80 }) => (
  <section className="grid gap-2 lg:grid-cols-[690fr_697fr]">
    <Card className="flex flex-col gap-3 p-8">
      <Heading label="Design system" title={title} />
      <p className="text-[13px] text-[var(--muted)]">{blurb}</p>
      <ul className="mt-3">
        {steps.map(([px, use]) => (
          <li key={px} className="grid h-10 grid-cols-[34px_minmax(0,240px)_1fr] items-center gap-4 border-b border-[var(--divider)] last:border-b-0">
            <span className="text-[15px] text-[var(--text)]">{px}</span>
            <span className="h-[22px] rounded-md" style={{ width: `${(px / 120) * 100}%`, background: color }} />
            <span className="text-[12px] leading-4 text-[var(--muted)]">{use}</span>
          </li>
        ))}
      </ul>
    </Card>
    <Card className="flex flex-col gap-3 p-8">
      <Heading label="Design system" title="LAYOUT GRID" />
      <p className="text-[13px] text-[var(--muted)]">A 1440px canvas on 12 columns, with {margin}px page margins and a 24px gutter.</p>
      {/* the drawing has dark ink, so it keeps a light panel in dark mode */}
      <div className="my-auto rounded-[20px] bg-[#dedede]">
        <img src={grid} alt={`Layout grid: 1440px wide, 12 columns, 24px gutter, ${margin}px margin, stretch`} className="w-full" />
      </div>
    </Card>
  </section>
)
