import { Card, Label } from "../components/bento"
import { Body, Heading, Meta, Pills, ColourCard, TypeCard, Stack, SpacingAndGrid } from "../components/study"
import { Laptop, Shot } from "../components/Devices"
import home from "../assets/projects/inacio/home.jpg"
import about from "../assets/projects/inacio/about.jpg"
import why from "../assets/projects/inacio/why.jpg"
import services from "../assets/projects/inacio/services.jpg"
import layoutGrid from "../assets/projects/inacio/layout-grid.svg"
import figma from "../assets/tools/figma.svg"
import wordpress from "../assets/tools/wordpress.svg"
import elementor from "../assets/tools/elementor.png"

const SITE = "https://inaciogeneralconstruction.com/"
const TOOLS = [["Figma", figma], ["WordPress", wordpress], ["Elementor", elementor]]
const META = [["Role", "UI/UX design and web development"], ["Timeline", "2026"], ["Platforms", "Responsive website"]]
const POINTS = [
  ["Brand", "Navy and amber palette taken from the logo."],
  ["Layout", "12-column grid, bold headlines, varied sections."],
  ["Built", "Designed in Figma, then built live in WordPress with Elementor."],
]
const SPACING = [
  [8, "Icon and label gaps"], [16, "Small card gaps"], [20, "Text and button gaps"], [24, "Grid gutter, card gaps"], [28, "Card and block gaps"],
  [36, "Button and card padding"], [40, "Larger block gaps"], [80, "Page margin"], [120, "Section padding, top and bottom"],
]
const PAGES = [[home, "Home"], [about, "About"], [why, "Why choose us"], [services, "What we do"]]

const BLACK = "'Archivo Black', sans-serif"
const ARCHIVO = "'Archivo', sans-serif"
const BARLOW = "'Barlow', sans-serif"

const InacioStudy = () => (
  <>
    {/* hero */}
    <Card className="grid gap-6 p-8 lg:h-[600px] lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-10">
        <div className="flex flex-col gap-6">
          <Label>Case Study</Label>
          <h1 className="text-[28px] font-normal leading-[1.3] text-[var(--text)] sm:text-[40px] sm:leading-[52px]">A BOLD WEBSITE FOR A TOWNSEND CONTRACTOR</h1>
        </div>
        <div className="flex flex-col gap-8">
          <Body className="max-w-[580px] leading-6">
            Inacio General Construction is a local general contractor in Townsend, MA. I designed their website in Figma with a bold navy and amber look taken from the logo, and it was built in WordPress with Elementor.
          </Body>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Pills tags={["Web Development", "UI/UX", "WordPress"]} />
            <a href={SITE} target="_blank" rel="noopener noreferrer" className="rounded-[18px] bg-[var(--text)] px-4 py-2.5 text-[13px] text-[var(--from)]">
              Visit website ↗
            </a>
          </div>
        </div>
      </div>
      <div className="relative aspect-[691/576] overflow-hidden rounded-[20px] border-[1.5px] border-white/60 bg-gradient-to-b from-[#cfcfcf] to-[#b4b4b4] lg:aspect-auto lg:h-full">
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
        <Body>Inacio General Construction is a local general contractor in Townsend, MA, doing kitchens, bathrooms, basements and additions. The site had to feel strong and trustworthy, and make a free estimate easy to ask for.</Body>
        <Body>So the design starts from the logo: deep navy, amber, bold uppercase headlines and a clear estimate button, all on a 12-column grid. The pages were then built in WordPress.</Body>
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
      blurb="A deep navy and amber palette from the company logo, over a soft grey-white. Flat solid fills only."
      swatches={[["Navy", "#08192C", "8 / 25 / 44"], ["Gold", "#C98700", "201 / 135 / 0"], ["Amber", "#F6A800", "246 / 168 / 0", true], ["Mist", "#F2F4F7", "242 / 244 / 247", true]]}
    />
    <TypeCard
      font="Archivo Black"
      family={BARLOW}
      titleClass="text-[36px] [font-family:'Archivo_Black'] sm:text-[60px]"
      blurb="Archivo Black for headlines and buttons, Barlow for body text and labels."
      weights={[["Archivo Black", 900, BLACK], ["Archivo ExtraBold", 800, ARCHIVO], ["Barlow SemiBold", 600, BARLOW], ["Barlow Regular", 400, BARLOW]]}
      scale={[
        ["H1 · 76", "LOCAL GENERAL CONTRACTOR", "text-[20px] sm:text-[30px]", BLACK],
        ["H2 · 48", "CABINETS THAT FIT CROOKED WALLS", "text-[18px] font-extrabold sm:text-[24px]", ARCHIVO],
        ["Body · 17", "Home remodeling and additions, with one written price.", "text-[16px]", BARLOW],
        ["Label · 15", "OUR SERVICES", "text-[13px] font-extrabold tracking-[1.82px]", ARCHIVO],
      ]}
    />

    <SpacingAndGrid
      title="SPACING SCALE"
      blurb="Mostly an 8px scale, with a few finer steps (20, 28, 36) for text, buttons and cards."
      steps={SPACING}
      color="#f6a800"
      grid={layoutGrid}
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

export default InacioStudy
