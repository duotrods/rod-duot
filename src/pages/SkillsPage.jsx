import { MotionConfig, motion } from "framer-motion"
import { Card, Label, PAGE_CLASS, useBentoTheme } from "../components/bento"
import BentoNavbar from "../components/BentoNavbar"
import { TECHNOLOGIES, TECHNOLOGIES2, TECHNOLOGIES3, EXTRA_SKILLS } from "../constants"
import { groupByCategory } from "../utils/groupByCategory"
import { floatVariants } from "../utils/floatVariants"

// a tool can be listed twice (with and without an icon): keep the one with the icon
const ALL = [...TECHNOLOGIES, ...TECHNOLOGIES2, ...TECHNOLOGIES3, ...EXTRA_SKILLS].reduce((acc, t) => {
  const i = acc.findIndex((x) => x.name === t.name)
  if (i < 0) acc.push(t)
  else if (!acc[i].image && t.image) acc[i] = t
  return acc
}, [])

const SkillsPage = () => {
  const { style } = useBentoTheme()
  const groups = groupByCategory(ALL)

  return (
    <div className={PAGE_CLASS} style={style}>
      <main className="mx-auto flex max-w-[2200px] flex-col gap-2 p-6">
        <BentoNavbar />
        <Card className="flex min-h-[190px] flex-col justify-between gap-4 p-7">
          <Label>Skills</Label>
          <h1 className="text-[40px] font-normal leading-none text-[var(--text)] sm:text-[56px]">MY DAILY STACK</h1>
          <p className="text-[14px] text-[var(--text)]">
            {ALL.length} TOOLS ACROSS {groups.length} CATEGORIES.
          </p>
        </Card>

        <MotionConfig reducedMotion="user">
          <Card className="flex flex-col gap-10 p-7">
            {groups.map(({ category, items }) => (
              <section key={category} className="flex flex-col gap-6">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[20px] text-[var(--text)]">{category.toUpperCase()}</p>
                  <span className="text-[14px] text-[var(--muted)]">{String(items.length).padStart(2, "0")}</span>
                </div>
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(72px,1fr))] gap-x-2 gap-y-6">
                  {items.map(({ image, name, white, delay = 3 }) => (
                    <motion.li key={name} initial="initial" animate="animate" variants={floatVariants(delay)} className="flex flex-col items-center gap-2 text-center">
                      <div className="flex size-14 items-center justify-center rounded-[18px] border-[1.5px] border-white/80 bg-gradient-to-b from-[var(--tile-from)] to-[var(--tile-to)]">
                        {image ? (
                          <img src={image} alt="" className={`size-7 object-contain ${white ? "[filter:var(--white-logo)]" : ""}`} />
                        ) : (
                          <span className="text-[13px] text-[var(--muted)]">{name.slice(0, 2).toUpperCase()}</span>
                        )}
                      </div>
                      <span className="text-[11px] leading-tight text-[var(--soft)]">{name}</span>
                    </motion.li>
                  ))}
                </ul>
              </section>
            ))}
          </Card>
        </MotionConfig>
      </main>
    </div>
  )
}

export default SkillsPage
