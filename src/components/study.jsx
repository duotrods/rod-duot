import { Card, Label, Title } from "./bento"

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

export const TypeCard = ({ font, blurb, samples }) => (
  <Card className="flex flex-col gap-6 p-8">
    <div className="grid gap-4 lg:grid-cols-2">
      <Heading label="Design system" title="TYPOGRAPHY" />
      <Body className="text-[var(--soft)]">{blurb}</Body>
    </div>
    <div className="grid gap-8 lg:grid-cols-2" style={{ fontFamily: `'${font}', sans-serif` }}>
      <div>
        <p className="text-[56px] font-semibold leading-none text-[var(--text)] sm:text-[80px] xl:text-[104px]">{font}</p>
        <p className="mt-10 text-[18px] leading-[28px] text-[var(--muted)]">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789</p>
      </div>
      <div className="flex flex-col text-[var(--text)]">
        {WEIGHTS.map(([n, w]) => (
          <div key={n} className="flex items-center justify-between border-t border-[var(--divider)] py-3.5 text-[26px]" style={{ fontWeight: w }}>
            {n}<span className="font-['Geist_Mono'] text-[14px] font-normal text-[var(--muted)]">{w}</span>
          </div>
        ))}
        {[["H1", samples[0], "text-[34px] font-semibold"], ["H2", samples[1], "text-[22px] font-medium"], ["Body", samples[2], "text-[15px]"], ["Caption", samples[3], "text-[12px]"]].map(([k, v, c]) => (
          <div key={k} className="flex items-baseline gap-6 border-t border-[var(--divider)] py-3">
            <span className="w-12 shrink-0 font-['Geist_Mono'] text-[12px] text-[var(--muted)]">{k}</span>
            <span className={c}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  </Card>
)
