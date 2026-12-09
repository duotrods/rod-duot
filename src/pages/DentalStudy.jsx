import { Card, Label } from "../components/bento"
import { Body, Heading, Tile, Meta, Pills, ColourCard, TypeCard, SpacingAndGrid } from "../components/study"
import { Laptop, Shot } from "../components/Devices"
import home from "../assets/projects/dental/home.jpg"
import about from "../assets/projects/dental/about.jpg"
import dentist from "../assets/projects/dental/dentist.jpg"
import implants from "../assets/projects/dental/implants.jpg"
import cosmetic from "../assets/projects/dental/cosmetic.jpg"
import testimonials from "../assets/projects/dental/testimonials.jpg"
import figma from "../assets/tools/figma.svg"
import layoutGrid from "../assets/projects/dental/layout-grid.svg"

const META = [["Role", "UI/UX design"], ["Timeline", "November 2026"], ["Platforms", "Responsive website"]]
const CHANGES = [
  ["Kept", "Navy and teal palette, pill buttons, logo and menu."],
  ["Modernised", "12-column grid, larger type, more white space."],
  ["Added", "Reviews, latest posts and an appointment form."],
]
const SPACING = [
  [8, "Icon, label and tag gaps"], [16, "Card padding, small gaps"], [24, "Grid gutter, card gaps"], [40, "Form and top bar gaps"], [48, "Header to content"],
  [56, "Tall section blocks"], [72, "Dentists header to grid"], [80, "Page margin"], [120, "Section padding, top and bottom"],
]
const PAGES = [[home, "Home"], [about, "About"], [dentist, "Dentist profile"], [implants, "Dental implants"], [cosmetic, "Cosmetic dentist"], [testimonials, "Testimonials"]]

const MANROPE = "'Manrope', sans-serif"
const OPEN = "'Open Sans', sans-serif"

const DentalStudy = () => (
  <>
    {/* hero */}
    <Card className="grid gap-6 p-8 lg:h-[600px] lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-10">
        <div className="flex flex-col gap-6">
          <Label>Case Study</Label>
          <h1 className="text-[28px] font-normal leading-[1.3] text-[var(--text)] sm:text-[40px] sm:leading-[52px]">A MODERN WEBSITE FOR A FAMILY DENTAL PRACTICE</h1>
        </div>
        <div className="flex flex-col gap-8">
          <Body className="max-w-[580px] leading-6">
            Family Dental of Westborough had an old, dated website. I modernised the design with a cleaner layout, calmer type and clear service pages, while keeping the brand patients already know.
          </Body>
          <Pills tags={["Web", "UI/UX", "Redesign"]} />
        </div>
      </div>
      <div className="relative aspect-[691/576] overflow-hidden rounded-[20px] border-[1.5px] border-white/60 bg-gradient-to-b from-[#cfcfcf] to-[#b4b4b4] lg:aspect-auto lg:h-full">
        <Laptop src={home} className="absolute left-[11.3%] top-[4.7%] w-[84%]" />
        <Laptop src={implants} className="absolute left-[3.5%] top-[51%] w-[55%]" />
      </div>
    </Card>

    {/* meta */}
    <section className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
      {META.map(([k, v]) => (
        <Meta key={k} label={k}>
          <p className="text-[16px] font-medium leading-[22px] text-[var(--text)]">{v}</p>
        </Meta>
      ))}
      <Meta label="Tool"><Tile name="Figma" src={figma} /></Meta>
    </section>

    {/* challenge */}
    <section className="grid gap-2 lg:grid-cols-[690fr_697fr]">
      <Card className="flex flex-col gap-5 p-8">
        <Heading label="The challenge" title="OLD SITE, SAME BRAND" />
        <Body>The practice&apos;s website felt dated and hard to scan. The job was to modernise it, not reinvent it: patients should still recognise the practice the moment the page opens.</Body>
        <Body>So the navy and teal palette, the pill buttons and the logo stayed. What changed is the structure, the spacing and the type, all built on an 8px system and a 12-column grid.</Body>
      </Card>
      <div className="flex flex-col gap-2">
        {CHANGES.map(([t, d]) => (
          <Card key={t} className="flex flex-1 flex-col gap-3 px-7 py-5">
            <p className="text-[20px] font-medium text-[var(--text)]">{t}</p>
            <Body className="max-w-[320px] text-[var(--soft)]">{d}</Body>
          </Card>
        ))}
      </div>
    </section>

    <ColourCard
      blurb="A calm navy and teal palette from the practice's own brand, over ice and white surfaces. Flat solid fills only, no gradients."
      swatches={[["Navy", "#2B5679", "43 / 86 / 121"], ["Deep", "#17577C", "23 / 87 / 124"], ["Teal", "#38C4C5", "56 / 196 / 197"], ["Ice", "#F4F8FF", "244 / 248 / 255", true]]}
    />
    <TypeCard
      font="Malayalam MN"
      family={MANROPE}
      titleClass="text-[40px] sm:text-[72px]"
      blurb="Malayalam MN for headings and body, Manrope Bold for buttons and labels, Open Sans for form fields."
      weights={[["Malayalam MN Bold", 700, MANROPE], ["Malayalam MN Regular", 400, OPEN], ["Manrope Bold", 700, MANROPE], ["Open Sans Regular", 400, OPEN]]}
      scale={[
        ["H1 · 48", "Complete Dental Services", "text-[24px] font-bold sm:text-[34px]", MANROPE],
        ["H2 · 24", "Lasting Relationships", "text-[24px] font-bold", MANROPE],
        ["Body · 16", "Planned with your surgeon and restored here.", "text-[16px]", OPEN],
        ["Label · 13", "OUR SERVICES", "text-[13px] font-bold tracking-[1.82px]", MANROPE],
      ]}
    />

    <SpacingAndGrid
      title="SPACING, ON AN 8PX SYSTEM"
      blurb="Layout spacing follows the 8px scale. Only small text and icon offsets use finer steps."
      steps={SPACING}
      color="#38c4c5"
      grid={layoutGrid}
    />

    {/* pages */}
    <Card className="grid gap-4 p-8 lg:grid-cols-2">
      <Heading label="Pages" title="SELECTED PAGES" />
      <Body>Selected pages from the redesign. Each one follows the same grid, spacing and colours.</Body>
    </Card>
    <section className="grid gap-2 md:grid-cols-2">
      {PAGES.map(([s, c]) => <Shot key={c} src={s} caption={c} laptop="w-[72%]" h="h-[240px] sm:h-[344px]" center />)}
    </section>

    <Card className="px-8 py-5">
      <p className="text-[13px] text-[var(--muted)]">Pages are the real designs from the Figma file. Layout drawings use the real values from the design. Updated December 2026.</p>
    </Card>
  </>
)

export default DentalStudy
