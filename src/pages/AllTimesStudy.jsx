import { Card, Label } from "../components/bento"
import { Body, Heading, Meta, Pills, ColourCard, TypeCard, Stack, SpacingAndGrid } from "../components/study"
import { Laptop, Shot } from "../components/Devices"
import home from "../assets/projects/alltimes/home.jpg"
import about from "../assets/projects/alltimes/about.jpg"
import kitchen from "../assets/projects/alltimes/kitchen.jpg"
import services from "../assets/projects/alltimes/services.jpg"
import layoutGrid from "../assets/projects/alltimes/layout-grid.svg"
import figma from "../assets/tools/figma.svg"
import wordpress from "../assets/tools/wordpress.svg"
import elementor from "../assets/tools/elementor.png"

const SITE = "https://alltimesconstruction.com/"
const TOOLS = [["Figma", figma], ["WordPress", wordpress], ["Elementor", elementor]]
const META = [["Role", "UI/UX design and web development"], ["Timeline", "2026"], ["Platforms", "Responsive website"]]
const POINTS = [
  ["Brand", "Red palette taken from the logo."],
  ["Layout", "12-column grid, bold headlines, varied sections."],
  ["Built", "Designed in Figma, then built live in WordPress with Elementor."],
]
const SPACING = [
  [8, "Icon and label gaps"], [12, "Small text gaps"], [16, "Small card gaps"], [24, "Grid gutter, card gaps"], [28, "Card and block gaps"],
  [32, "Button and card padding"], [40, "Larger block gaps"], [80, "Section gaps"], [120, "Page margin, section padding"],
]
const PAGES = [[home, "Home"], [about, "About"], [kitchen, "Kitchen Remodel"], [services, "Services"]]

const POPPINS = "'Poppins', sans-serif"
const OUTFIT = "'Outfit', sans-serif"
const INTER = "'Inter', sans-serif"

const AllTimesStudy = () => (
  <>
    {/* hero */}
    <Card className="grid gap-6 p-8 lg:h-[600px] lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-10">
        <div className="flex flex-col gap-6">
          <Label>Case Study</Label>
          <h1 className="text-[28px] font-normal leading-[1.3] text-[var(--text)] sm:text-[40px] sm:leading-[52px]">A BOLDER WEBSITE FOR A HOLLISTON CONTRACTOR</h1>
        </div>
        <div className="flex flex-col gap-8">
          <Body className="max-w-[580px] leading-6">
            All Times Construction is a licensed general contractor in Holliston, MA. This website gives the company a bolder look and a clearer path to a free estimate.
          </Body>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Pills tags={["Web", "UI/UX", "WordPress", "Web Development"]} />
            <a href={SITE} target="_blank" rel="noopener noreferrer" className="rounded-[18px] bg-[var(--text)] px-4 py-2.5 text-[13px] text-[var(--from)]">
              Visit website ↗
            </a>
          </div>
        </div>
      </div>
      <div className="relative aspect-[691/576] overflow-hidden rounded-[20px] border-[1.5px] border-white/60 bg-[linear-gradient(136deg,#2a0709_0%,#7c1214_35%,#b31d1e_71%)] lg:aspect-auto lg:h-full">
        <Laptop src={home} className="absolute left-[11.3%] top-[4.7%] w-[84%]" />
        <Laptop src={about} className="absolute left-[3.5%] top-[51%] w-[55%]" />
      </div>
    </Card>

    {/* meta */}
    <section className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
      {META.map(([k, v]) => (
        <Meta key={k} label={k}>
          <p className="text-[16px] font-medium leading-[22px] text-[var(--text)]">{v}</p>
        </Meta>
      ))}
      <Stack label="Tool" stack={TOOLS} />
    </section>

    {/* challenge */}
    <section className="grid gap-2 lg:grid-cols-[690fr_697fr]">
      <Card className="flex flex-col gap-5 p-8">
        <Heading label="The challenge" title="A BOLD LOOK FROM THE LOGO" />
        <Body>All Times Construction is a licensed general contractor in Holliston, MA, handling kitchens, baths, additions and whole-home remodels with its own crew.</Body>
        <Body>The design builds on the logo red: bold Poppins headlines, a dark hero and a clear call to schedule a free estimate on every page.</Body>
      </Card>
      <div className="flex flex-col gap-2">
        {POINTS.map(([t, d]) => (
          <Card key={t} className="flex flex-1 flex-col gap-3 px-7 py-5">
            <p className="text-[20px] font-medium text-[var(--text)]">{t}</p>
            <Body className="max-w-[320px] text-[var(--soft)]">{d}</Body>
          </Card>
        ))}
      </div>
    </section>

    <ColourCard
      blurb="A dark red palette from the company logo, with slate text over a soft light background."
      swatches={[["Header Text", "#1F0505", "31 / 5 / 5"], ["Secondary text", "#4B5563", "75 / 85 / 99"], ["Primary", "#B31D1E", "179 / 29 / 30"], ["Body", "#FAFAFA", "250 / 250 / 250", true]]}
    />
    <TypeCard
      font="Poppins"
      family={POPPINS}
      titleClass="text-[44px] font-extrabold sm:text-[60px]"
      blurb="Poppins for headlines and body text, Outfit for labels and Inter for small print."
      weights={[["Poppins ExtraBold", 800, POPPINS], ["Poppins SemiBold", 600, POPPINS], ["Outfit Bold", 700, OUTFIT], ["Inter Regular", 400, INTER]]}
      scale={[
        ["H1 · 60", "GENERAL CONTRACTOR", "text-[20px] font-extrabold sm:text-[30px]", POPPINS],
        ["H2 · 48", "REMODELING SERVICES", "text-[18px] font-semibold sm:text-[24px]", POPPINS],
        ["Body · 16", "Kitchens, baths, additions and remodels.", "text-[16px]", POPPINS],
        ["Label · 13", "SCHEDULE A FREE ESTIMATE", "text-[13px] font-semibold tracking-[1.82px]", POPPINS],
      ]}
    />

    <SpacingAndGrid
      title="SPACING SCALE"
      blurb="Mostly an 8px scale, with a few finer steps (12, 28) for text, buttons and cards."
      steps={SPACING}
      color="#b31d1e"
      grid={layoutGrid}
      margin={120}
    />

    {/* pages */}
    <Card className="grid gap-4 p-8 lg:grid-cols-2">
      <Heading label="Pages" title="SELECTED PAGES" />
      <Body>Selected pages from the design. Each one follows the same grid, spacing and colours.</Body>
    </Card>
    <section className="grid gap-2 md:grid-cols-2">
      {PAGES.map(([s, c]) => <Shot key={c} src={s} caption={c} laptop="w-[72%]" h="h-[240px] sm:h-[344px]" center />)}
    </section>

    <Card className="px-8 py-5">
      <p className="text-[13px] text-[var(--muted)]">Pages are the real designs from the Figma file. Layout drawings use the real values from the design. Updated December 2026.</p>
    </Card>
  </>
)

export default AllTimesStudy
