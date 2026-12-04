import { Card, Label, Title } from "../components/bento"
import { Laptop, Phone, Shot } from "../components/Devices"
import s1 from "../assets/projects/k2/s1.png"
import s2 from "../assets/projects/k2/s2.png"
import s3 from "../assets/projects/k2/s3.png"
import s4 from "../assets/projects/k2/s4.png"
import s5 from "../assets/projects/k2/s5.png"
import s6 from "../assets/projects/k2/s6.png"
import s7 from "../assets/projects/k2/s7.png"
import s8 from "../assets/projects/k2/s8.png"
import s9 from "../assets/projects/k2/s9.png"
import s10 from "../assets/projects/k2/s10.png"
import s11 from "../assets/projects/k2/s11.png"
import s12 from "../assets/projects/k2/s12.png"
import s13 from "../assets/projects/k2/s13.png"
import s14 from "../assets/projects/k2/s14.png"
import s15 from "../assets/projects/k2/s15.png"
import s16 from "../assets/projects/k2/s16.png"
import s17 from "../assets/projects/k2/s17.png"
import react from "../assets/projects/k2/react.svg"
import vite from "../assets/projects/k2/vite.svg"
import tailwind from "../assets/projects/k2/tailwind.svg"
import supabase from "../assets/projects/k2/supabase.svg"
import cloudflare from "../assets/projects/k2/cloudflare.svg"
import capacitor from "../assets/projects/k2/capacitor.svg"

const STACK = [["React", react], ["Vite", vite], ["Tailwind CSS", tailwind], ["Supabase", supabase], ["Cloudflare", cloudflare], ["Capacitor", capacitor]]
const META = [["Role", "Design and development"], ["Timeline", "June – November 2026"], ["Platforms", "Responsive web, installable PWA, Android"]]
const AUDIENCES = [
  ["Operators", "Fill in job sheets and safety checks on a phone, often at the roadside and between other apps."],
  ["Administrators", "Manage people, schemes, access codes and rosters, and watch live work on a map."],
  ["Clients", "See only their own schemes: live incidents, completed reports, footage, charts and exports."],
]
const STEPS = [[s3, "Step 1: start job"], [s4, "Step 2: on scene"], [s5, "Step 3: vehicle details and condition"], [s6, "Step 4: acceptance and signature"]]
const PHONES = [[s2, "Sign in"], [s7, "Operator dashboard"], [s8, "On-scene step"], [s9, "Client dashboard"]]
const OPS = [[s14, "Every submitted form in one list"], [s15, "Operational analytics"], [s16, "Weekly staff and vehicle rosters"], [s17, "Daily vehicle check"]]
const DECISIONS = [
  ["Engineering decisions", "MOVING OFF FIREBASE MID-PROJECT", "Data and authentication moved to Supabase (Postgres, row-level security and Realtime), with row mappers so forms, views and the PDF generator kept their existing data shape."],
  ["", "MOVING HOSTING TO CLOUDFLARE", "The site and its server functions run on Cloudflare Pages. Files go straight from the browser to R2 through short-lived signed URLs, so large videos never pass through a function."],
  ["", "KEEPING IT QUICK AND TESTABLE", "Lists are paginated in the database and fetch only the columns they show. Heavy libraries for maps, charts, PDF and Excel are split out. Time, statistics and location rules are plain functions covered by 99 unit tests."],
]
const SWATCHES = [
  ["Ink", "#1C2733", "28 / 39 / 51", "light", ""],
  ["Deep", "#032A49", "3 / 42 / 73", "light", ""],
  ["Brand", "#0865AD", "8 / 101 / 173", "light", "lg:col-start-3 lg:row-span-2 lg:row-start-1 justify-end"],
  ["Soft", "#F3F6F9", "243 / 246 / 249", "dark", "lg:col-span-2"],
]
const WEIGHTS = [["Bold", 700], ["SemiBold", 600], ["Medium", 500], ["Regular", 400]]

const Body = ({ children, className = "" }) => <p className={`text-[14px] leading-[22px] text-[var(--text)] ${className}`}>{children}</p>
const Heading = ({ label, title }) => (
  <div className="flex flex-col gap-3.5">
    <Label>{label}</Label>
    <Title>{title}</Title>
  </div>
)
const Tile = ({ name, src }) => (
  <div className="flex size-[42px] items-center justify-center rounded-[14px] border-[1.5px] border-white/80 bg-gradient-to-b from-[var(--tile-from)] to-[var(--tile-to)]">
    <img src={src} alt={name} title={name} className="size-6" />
  </div>
)

const K2Study = () => (
  <>
    {/* hero */}
    <Card className="grid gap-6 p-8 lg:h-[600px] lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-10">
        <div className="flex flex-col gap-6">
          <Label>Case Study</Label>
          <h1 className="text-[28px] font-normal leading-[1.3] text-[var(--text)] sm:text-[40px] sm:leading-[52px]">FROM PAPER JOB SHEETS TO A LIVE RECOVERY OPERATION</h1>
        </div>
        <div className="flex flex-col gap-8">
          <Body className="max-w-[580px] leading-6">
            A web and Android platform for K2 Roadworks Recovery. Operators log breakdowns at the roadside, administrators see who is on duty and where, and highway scheme clients follow incidents and reports as they happen.
          </Body>
          <div className="flex flex-wrap gap-3 text-[13px]">
            {["Web", "PWA", "Android"].map((t, i) => (
              <span key={t} className={`rounded-[18px] px-4 py-2.5 ${i ? "bg-black/[0.08] text-[var(--text)]" : "bg-[var(--text)] text-[var(--from)]"}`}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="relative aspect-[691/576] overflow-hidden rounded-[20px] border-[1.5px] border-white/60 bg-gradient-to-b from-[#cfcfcf] to-[#b4b4b4] lg:aspect-auto lg:h-full">
        <Laptop src={s1} className="absolute left-[16%] top-[17%] w-[80%]" />
        <Phone src={s2} className="absolute left-[5%] top-[24%] w-[27%]" />
      </div>
    </Card>

    {/* meta */}
    <section className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
      {META.map(([k, v]) => (
        <Card key={k} className="flex min-h-[130px] flex-col gap-4 p-7">
          <p className="text-[16px] text-[var(--muted)]">{k}</p>
          <p className="text-[16px] font-medium leading-[22px] text-[var(--text)]">{v}</p>
        </Card>
      ))}
      <Card className="flex min-h-[130px] flex-col gap-4 p-7">
        <p className="text-[16px] text-[var(--muted)]">Stack</p>
        <div className="flex flex-wrap gap-1.5">{STACK.map(([n, s]) => <Tile key={n} name={n} src={s} />)}</div>
      </Card>
    </section>

    {/* problem + audiences */}
    <section className="grid gap-2 lg:grid-cols-[690fr_697fr]">
      <Card className="flex flex-col gap-5 p-8">
        <Heading label="The problem" title="RECORDS, NOT JUST ROADSIDE WORK" />
        <Body>Roadworks recovery runs on records: what was called in, when the operator arrived, what condition the vehicle was in, and whether the customer signed for it. The job sheet began as a paper form, with a damage diagram, a list of acceptance statements and a signature box.</Body>
        <Body>The platform carries that whole record onto a phone, makes it visible while the job is still open, and turns it into the reporting each scheme client expects.</Body>
      </Card>
      <div className="flex flex-col gap-2">
        {AUDIENCES.map(([t, d]) => (
          <Card key={t} className="flex flex-1 flex-col gap-3 p-7">
            <p className="text-[20px] font-medium text-[var(--text)]">{t}</p>
            <Body className="text-[var(--soft)]">{d}</Body>
          </Card>
        ))}
      </div>
    </section>

    {/* colour */}
    <Card className="flex flex-col gap-6 p-8">
      <div className="grid gap-4 lg:grid-cols-2">
        <Heading label="Design system" title="COLOUR" />
        <Body className="text-[var(--soft)]">A calm blue-led palette taken from the K2 Recovery brand, kept high-contrast for use outdoors.</Body>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[424fr_424fr_455fr] lg:grid-rows-2">
        {SWATCHES.map(([name, hex, rgb, tone, cls]) => (
          <div key={name} className={`flex min-h-[179px] flex-col justify-between gap-6 rounded-[20px] p-6 ${cls}`} style={{ background: hex, color: tone === "dark" ? "#151515" : "#f2f2f2" }}>
            <p className="my-auto font-['Poppins'] text-[22px] font-medium">{name}</p>
            <div className="text-[12px] leading-[18px] opacity-70">
              <p>HEX {hex}</p>
              <p className="whitespace-pre">RGB  {rgb}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>

    {/* typography */}
    <Card className="flex flex-col gap-6 p-8">
      <div className="grid gap-4 lg:grid-cols-2">
        <Heading label="Design system" title="TYPOGRAPHY" />
        <Body className="text-[var(--soft)]">Poppins for headings and body in the product. Rounded, open letterforms stay legible on a phone in bright daylight.</Body>
      </div>
      <div className="grid gap-8 font-['Poppins'] lg:grid-cols-2">
        <div>
          <p className="text-[64px] font-semibold leading-none text-[var(--text)] sm:text-[96px] xl:text-[128px]">Poppins</p>
          <p className="mt-10 text-[18px] leading-[28px] text-[var(--muted)]">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789</p>
        </div>
        <div className="flex flex-col text-[var(--text)]">
          {WEIGHTS.map(([n, w]) => (
            <div key={n} className="flex items-center justify-between border-t border-[var(--divider)] py-3.5 text-[26px]" style={{ fontWeight: w }}>
              {n}<span className="font-['Geist_Mono'] text-[14px] font-normal text-[var(--muted)]">{w}</span>
            </div>
          ))}
          {[["H1", "Live Incidents", "text-[34px] font-semibold"], ["H2", "Complete Job Sheet", "text-[22px] font-medium"], ["Body", "Monitor live and completed incidents in real time.", "text-[15px]"], ["Caption", "Last update 31 Oct 2026", "text-[12px]"]].map(([k, v, c]) => (
            <div key={k} className="flex items-baseline gap-6 border-t border-[var(--divider)] py-3">
              <span className="w-12 shrink-0 font-['Geist_Mono'] text-[12px] text-[var(--muted)]">{k}</span>
              <span className={c}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>

    {/* job sheet */}
    <section className="grid gap-2 lg:grid-cols-[460fr_927fr]">
      <Card className="flex flex-col gap-5 p-7">
        <Heading label="Job sheet" title="A JOB SHEET BUILT FOR THE ROADSIDE" />
        <Body className="leading-5">Four steps follow the job: start, on scene, drop-off, customer sign-off. Creating step one makes the incident live for administrators and the client. Each later step saves, so an operator can stop and resume.</Body>
        <ul className="flex flex-col text-[14px] leading-[22px] text-[var(--text)]">
          {["Photos and video upload in the background", "Switching apps mid-job does not reset the form", "Late arrivals ask for a reason; unusually long jobs are flagged", "Recovery-specific checks open up for heavy vehicles", "Stood-down jobs are kept on record", "The finished record exports as a PDF with the signature"].map((t) => <li key={t}>• {t}</li>)}
        </ul>
      </Card>
      <div className="grid gap-2 sm:grid-cols-2">
        {STEPS.map(([s, c]) => <Shot key={c} src={s} caption={c} />)}
      </div>
    </section>

    {/* phone */}
    <Card className="flex flex-col gap-8 p-8">
      <Heading label="On a phone" title="DESIGNED FOR ONE-HANDED USE" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {PHONES.map(([s, c]) => (
          <figure key={c} className="flex flex-col items-center gap-6">
            <Phone src={s} className="w-full max-w-[260px]" />
            <figcaption className="text-[14px] text-[var(--text)]">{c}</figcaption>
          </figure>
        ))}
      </div>
    </Card>

    {/* live map */}
    <section className="grid gap-2 lg:grid-cols-[460fr_927fr]">
      <Card className="flex flex-col gap-5 p-7">
        <Heading label="Live location" title="KNOWING WHERE EVERYONE IS" />
        <Body>Operators go on duty with one switch. The administrator map shows each person, coloured by the type of recovery they are on, and marks positions that have gone quiet.</Body>
        <Body>A browser can only report location while the page is open, so the Android app, wrapped with Capacitor, keeps reporting with the screen locked. Location writes are rate-limited to ignore GPS jitter.</Body>
      </Card>
      <Shot src={s10} laptop="w-[75%]" h="h-[300px] sm:h-[446px]" />
    </section>

    {/* reporting */}
    <section className="grid gap-2 lg:grid-cols-[927fr_460fr]">
      <Shot src={s11} laptop="w-[75%]" h="h-[300px] sm:h-[446px]" className="order-2 lg:order-1" />
      <Card className="order-1 flex flex-col gap-5 p-7 lg:order-2">
        <Heading label="Reporting" title="REPORTING CLIENTS CAN USE" />
        <Body>Each client sees their schemes only. The dashboard charts response time, clearance time, fault and vehicle type for any date range, opens the jobs behind a bar, and exports to PDF or an Excel layout matching the monthly recovery report.</Body>
      </Card>
    </section>
    <section className="grid gap-2 md:grid-cols-2">
      <Shot src={s12} caption="Searchable, paginated reports" laptop="w-[80%]" h="h-[300px] sm:h-[360px]" />
      <Shot src={s13} caption="Jobs with video footage" laptop="w-[80%]" h="h-[300px] sm:h-[360px]" />
    </section>

    {/* operations */}
    <Card className="grid gap-4 p-8 lg:grid-cols-2">
      <Heading label="Operations" title="RUNNING THE OPERATION" />
      <Body>Administrators control who gets in and what they see: invite codes for sign-up, per-scheme assignment, account archiving and a login audit log. Daily safety checks and weekly rosters live alongside the job sheets.</Body>
    </Card>
    <section className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {OPS.map(([s, c]) => <Shot key={c} src={s} caption={c} laptop="w-[91%]" h="h-[240px]" />)}
    </section>

    {/* decisions */}
    <section className="grid gap-2 lg:grid-cols-3">
      {DECISIONS.map(([l, t, d]) => (
        <Card key={t} className="flex flex-col gap-3.5 p-7">
          {l && <Label>{l}</Label>}
          <p className={`text-[20px] leading-7 text-[var(--text)] ${l ? "" : "lg:pt-[32px]"}`}>{t}</p>
          <Body className="text-[var(--soft)]">{d}</Body>
        </Card>
      ))}
    </section>

    <Card className="px-8 py-5">
      <p className="text-[13px] text-[var(--muted)]">All names, vehicles, incidents and locations shown in the screenshots are invented demonstration data. Map data © OpenStreetMap contributors.</p>
    </Card>
  </>
)

export default K2Study
