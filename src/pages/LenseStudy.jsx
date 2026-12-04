import { Card } from "../components/bento"
import { Laptop, Shot } from "../components/Devices"
import { Body, Heading, Tile, Meta, Pills, ColourCard, TypeCard } from "../components/study"
import signin from "../assets/projects/lense/signin.png"
import dashboard from "../assets/projects/lense/dashboard.png"
import staffDashboard from "../assets/projects/lense/staff-dashboard.png"
import forms from "../assets/projects/lense/forms.png"
import incidentForm from "../assets/projects/lense/incident-form.png"
import cctvFaults from "../assets/projects/lense/cctv-faults.png"
import clientReports from "../assets/projects/lense/client-reports.png"
import clientUptime from "../assets/projects/lense/client-uptime.png"
import liveop from "../assets/projects/lense/liveop.png"
import cctvop from "../assets/projects/lense/cctvop.png"
import adminDashboard from "../assets/projects/lense/admin-dashboard.png"
import adminSchemes from "../assets/projects/lense/admin-schemes.png"
import react from "../assets/projects/k2/react.svg"
import vite from "../assets/projects/k2/vite.svg"
import tailwind from "../assets/projects/k2/tailwind.svg"
import cloudflare from "../assets/projects/k2/cloudflare.svg"
import firebase from "../assets/projects/lense/firebase.svg"

const STACK = [["React", react], ["Vite", vite], ["Tailwind CSS", tailwind], ["Cloudflare", cloudflare], ["Firebase", firebase]]
const ROLES = [
  ["Administrator", "Manages access codes, schemes, rotas and reports."],
  ["Client", "Follows incidents, faults and reports for their schemes."],
  ["Staff Member", "Fills in incident, CCTV and daily forms; views rota."],
  ["Live Operator", "Follows live incidents as they come in."],
  ["CCTV Fault Operator", "Acknowledges and works through camera faults."],
  ["Third Party", "Subscriber organisations using their own codes."],
]
const ROLE_TABLE = [
  ["Administrator", "Access codes, schemes, rotas, reports, uptime, live map, documents, charts", "Core role"],
  ["Client", "Live incidents, camera faults, reports, recordings, uptime, scheme documents", "Third-party version"],
  ["Staff Member", "Incident, CCTV check, camera fault and daily occurrence forms; rota; footage upload", "Third-party version"],
  ["Live Operator", "Follows live incidents and opens their detail", "Third-party version"],
  ["CCTV Fault Operator", "Reviews camera faults and acknowledges them", "Third-party version"],
  ["Third Party", "Subscriber organisations use the same forms and pages through their own roles, codes and reference numbers", "Subscriber"],
]
const BUILT = [
  ["Interface", "React 19, Vite, Tailwind CSS 4, DaisyUI 5"],
  ["Data", "Firestore live listeners; React Query"],
  ["Backend", "Firebase Auth, Firestore, Storage, Cloud Functions"],
  ["Uploads", "Cloudflare R2, short-lived upload links"],
  ["Documents", "jsPDF, pdfkit, Excel export"],
  ["Charts and maps", "Recharts, Leaflet"],
  ["Email and hosting", "Nodemailer; Vercel"],
  ["Tests", "Vitest, Playwright, Firestore rules tests"],
]
const SECURITY = [
  "Database rules check email verification, the second sign-in step, role and scheme",
  "A server function creates each account; role and scheme come from the access code",
  "Three wrong sign-in codes trigger a 12-hour lock; a trusted browser is remembered for 15 days",
  "A CCTV uptime report is emailed daily at 08:00 London time for schemes that have it",
  "The database is backed up every six hours; a holiday allowance reminder runs daily",
]
const DECISIONS = [
  ["Challenges and decisions", "ADDING SCHEMES WITHOUT A RELEASE", "Road schemes began as a fixed list in code. Admins can now add or archive them in the app, with the built-in list as a fallback and existing reports keeping their saved scheme."],
  ["", "KEEPING ALERT RULES IN STEP", "The browser and server each decide whether an incident sends email. Adding a trigger on the server alone sent nothing, so both are now changed together."],
  ["", "RELEASING TWO-FACTOR SIGN-IN", "Order mattered: functions first, then the web app, then database rules. Releasing the rules first would have locked out every signed-in user."],
]
const INCIDENT_POINTS = [
  "Camera health: checks, faults, acknowledgements and uptime per camera",
  "Daily records logged against each scheme",
  "Alerts: email for certain incidents and blackspot faults, with a PDF attached",
  "Evidence: body cam and dash cam footage, CCTV recordings",
  "Reporting: PDF for users, Excel and video exports for admins",
]

const TextCard = ({ label, title, children, className = "" }) => (
  <Card className={`flex flex-col gap-5 p-7 ${className}`}>
    <Heading label={label} title={title} />
    {children}
  </Card>
)
const BandCard = ({ label, title, children }) => (
  <Card className="grid gap-4 p-8 lg:grid-cols-2">
    <Heading label={label} title={title} />
    <Body className="text-[var(--soft)]">{children}</Body>
  </Card>
)

const LenseStudy = () => (
  <>
    {/* hero */}
    <Card className="grid gap-6 p-8 lg:h-[600px] lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-10">
        <div className="flex flex-col gap-6">
          <p className="text-[18px] text-[var(--muted)]">Case Study</p>
          <h1 className="text-[28px] font-normal leading-[1.3] text-[var(--text)] sm:text-[40px] sm:leading-[52px]">A WEB PLATFORM FOR HIGHWAY CCTV MONITORING</h1>
        </div>
        <div className="flex flex-col gap-8">
          <Body className="max-w-[580px] leading-6">
            LENSE by Chellan is a web platform for highway CCTV monitoring and incident reporting. Staff record what they see on camera, and clients follow incidents, camera faults and reports for their own road schemes.
          </Body>
          <Pills tags={["Web", "AI", "Software"]} />
        </div>
      </div>
      <div className="relative aspect-[691/576] overflow-hidden rounded-[20px] border-[1.5px] border-white/60 bg-gradient-to-b from-[#cfcfcf] to-[#b4b4b4] lg:aspect-auto lg:h-full">
        <Laptop src={signin} className="absolute left-[15.5%] top-[12%] w-[81%]" />
        <Laptop src={dashboard} className="absolute left-[4%] top-[52%] w-[50.6%]" />
      </div>
    </Card>

    {/* meta */}
    <section className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
      <Meta label="Role"><p className="text-[16px] font-medium leading-[22px] text-[var(--text)]">Design and development</p></Meta>
      <Meta label="Timeline"><p className="text-[16px] font-medium leading-[22px] text-[var(--text)]">November 2025 – November 2026</p></Meta>
      <Meta label="Platforms"><p className="text-[16px] font-medium leading-[22px] text-[var(--text)]">Responsive web app</p></Meta>
      <Meta label="Stack"><div className="flex flex-wrap gap-1.5">{STACK.map(([n, s]) => <Tile key={n} name={n} src={s} />)}</div></Meta>
    </section>

    {/* what it handles + roles */}
    <section className="grid gap-2 lg:grid-cols-[690fr_697fr]">
      <TextCard label="What it handles" title="RECORDS THAT NEED DIFFERENT SPEEDS" className="lg:min-h-[350px]">
        <Body>Highway monitoring produces a steady stream of records that different people need at different speeds. Staff open a live incident in a first step, then complete the full report later, while clients and live operators see it as it happens.</Body>
        <Body>Camera checks and faults, daily records, automatic alert emails, evidence uploads, PDF and Excel reporting, and staff rotas all live in the same platform.</Body>
      </TextCard>
      <div className="grid gap-2 sm:grid-cols-2">
        {ROLES.map(([t, d]) => (
          <Card key={t} className="flex flex-col gap-3 p-6">
            <p className="text-[20px] font-medium leading-tight text-[var(--text)]">{t}</p>
            <Body className="text-[var(--soft)]">{d}</Body>
          </Card>
        ))}
      </div>
    </section>

    <ColourCard
      blurb="A clean teal-led palette over soft greys, kept calm and high-contrast for long monitoring sessions."
      swatches={[["Ink", "#1E2939", "30 / 41 / 57"], ["Mint", "#CBFBF1", "203 / 251 / 241", true], ["Teal", "#00BBA7", "0 / 187 / 167"], ["Soft", "#F9FAFB", "249 / 250 / 251", true]]}
    />
    <TypeCard
      font="Montserrat"
      blurb="Montserrat for headings and body across the interface. A geometric sans that stays clear in dense tables and dashboards."
      samples={["Live Incidents", "Camera Overview", "Average camera uptime across the scheme (last 30 days).", "Demo mode · DMO1 Demo Scheme"]}
    />

    {/* incidents */}
    <section className="grid gap-2 lg:grid-cols-[460fr_927fr]">
      <TextCard label="Incidents" title="INCIDENTS IN TWO STEPS">
        <Body className="leading-5">Step 1 captures the essentials and publishes a live incident. Step 2 completes the full report later. Clients and live operators see the incident while it is still open.</Body>
        <ul className="flex flex-col gap-0.5 text-[14px] leading-[22px] text-[var(--text)]">
          {INCIDENT_POINTS.map((t) => <li key={t}>• {t}</li>)}
        </ul>
      </TextCard>
      <div className="grid gap-2 sm:grid-cols-2">
        <Shot src={staffDashboard} caption="Staff dashboard" laptop="w-[69%]" />
        <Shot src={forms} caption="Form selection" laptop="w-[69%]" />
        <Shot src={incidentForm} caption="Incident form, step 1" laptop="w-[69%]" />
        <Shot src={cctvFaults} caption="Live camera faults" laptop="w-[69%]" />
      </div>
    </section>

    {/* users and roles */}
    <Card className="grid gap-8 p-8 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <Heading label="Users and roles" title="NINE ROLES, SCOPED BY ROAD SCHEME" />
        <Body className="text-[var(--soft)]">Five core roles plus a Third Party option for subscriber organisations, which get their own versions of the Client, Staff, Live Operator and CCTV Fault Operator roles. Each role has its own dashboard and routes check the role before showing a page. A user can belong to several schemes, and clients switch between them.</Body>
      </div>
      <div className="flex flex-col">
        {ROLE_TABLE.map(([r, d, tag]) => (
          <div key={r} className="flex flex-col gap-1 border-t border-[var(--divider)] py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <div className="flex flex-col gap-2 sm:max-w-[540px]">
              <p className="text-[16px] font-medium text-[var(--text)]">{r}</p>
              <p className="text-[13px] text-[var(--soft)]">{d}</p>
            </div>
            <p className="shrink-0 text-[12px] text-[var(--muted)] sm:w-[160px]">{tag}</p>
          </div>
        ))}
      </div>
    </Card>

    {/* client */}
    <section className="grid gap-2 lg:grid-cols-[927fr_460fr]">
      <Shot src={dashboard} laptop="w-[76%]" h="h-[300px] sm:h-[446px]" className="order-2 lg:order-1" />
      <TextCard label="Client" title="WHAT CLIENTS SEE" className="order-1 lg:order-2">
        <Body>The client dashboard summarises incidents, response times and camera uptime for the selected scheme. Further pages list live and completed incidents, full report detail with PDF download, camera faults and uptime per camera.</Body>
      </TextCard>
    </section>
    <section className="grid gap-2 md:grid-cols-2">
      <Shot src={clientReports} caption="Client reports list" laptop="w-[80%]" h="h-[300px] sm:h-[360px]" />
      <Shot src={clientUptime} caption="Camera uptime per camera" laptop="w-[80%]" h="h-[300px] sm:h-[360px]" />
    </section>

    {/* operators */}
    <section className="grid gap-2 md:grid-cols-2 lg:grid-cols-[460fr_460fr_459fr]">
      <TextCard label="Operators" title="LIVE AND CCTV FAULT OPERATORS" className="md:col-span-2 lg:col-span-1">
        <Body>Both roles work from one dashboard that opens into record detail. Live operators watch open and completed incidents. CCTV operators acknowledge camera faults and add notes.</Body>
      </TextCard>
      <Shot src={liveop} caption="Live operator dashboard" laptop="w-[93%]" h="h-[300px] sm:h-[412px]" center />
      <Shot src={cctvop} caption="CCTV fault operator dashboard" laptop="w-[93%]" h="h-[300px] sm:h-[412px]" center />
    </section>

    {/* admin */}
    <BandCard label="Administrator" title="RUNNING THE PLATFORM">
      Administrators manage users, access codes and road schemes. Other admin pages cover rotas, reports, exports, uptime, a live map, documents and charts.
    </BandCard>
    <section className="grid gap-2 md:grid-cols-2">
      <Shot src={adminDashboard} caption="Admin dashboard with user management" laptop="w-[80%]" h="h-[300px] sm:h-[360px]" />
      <Shot src={adminSchemes} caption="Manage road schemes" laptop="w-[80%]" h="h-[300px] sm:h-[360px]" />
    </section>

    {/* built + security */}
    <section className="grid gap-2 lg:grid-cols-[690fr_697fr]">
      <TextCard label="How it is built" title="REACT APP ON FIREBASE">
        <Body>LENSE is a React single-page app on a Firebase backend. There is no separate application server: the browser talks to Firebase, and Cloud Functions handle the work that must stay server-side.</Body>
        <dl className="flex flex-col text-[13px]">
          {BUILT.map(([k, v]) => (
            <div key={k} className="flex gap-4 border-t border-[var(--divider)] py-2.5">
              <dt className="w-[110px] shrink-0 text-[var(--muted)] sm:w-[166px]">{k}</dt>
              <dd className="text-[var(--text)]">{v}</dd>
            </div>
          ))}
        </dl>
      </TextCard>
      <TextCard label="Security" title="ACCESS AND SCHEDULED WORK">
        <ul className="flex flex-col gap-1 text-[14px] leading-[26px] text-[var(--text)]">
          {SECURITY.map((t) => <li key={t}>• {t}</li>)}
        </ul>
      </TextCard>
    </section>

    {/* decisions */}
    <section className="grid gap-2 lg:grid-cols-3">
      {DECISIONS.map(([l, t, d]) => (
        <Card key={t} className="flex flex-col gap-3.5 p-7">
          {l && <p className="text-[18px] text-[var(--muted)]">{l}</p>}
          <p className={`text-[20px] leading-7 text-[var(--text)] ${l ? "" : "lg:pt-[32px]"}`}>{t}</p>
          <Body className="text-[var(--soft)]">{d}</Body>
        </Card>
      ))}
    </section>

    <BandCard label="Where it stands" title="TESTED AND BUILDING">
      On 27 November 2026 all 305 unit tests passed and the production build completed. The client menu marks the Recovery Dashboard as coming soon, and the browser test of the signed-in incident flow is still a scaffold.
    </BandCard>
    <Card className="px-8 py-5">
      <p className="text-[13px] text-[var(--muted)]">Screenshots come from a local test copy using the demo scheme and made-up records, taken on 27 November 2026.</p>
    </Card>
  </>
)

export default LenseStudy
