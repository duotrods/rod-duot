import { PROJECTS } from "./index"
import lense from "../assets/projects/cards/lense.png"
import k2 from "../assets/projects/cards/k2.png"
import remotePharmacy from "../assets/projects/cards/remote-pharmacy.png"
import fbLinking from "../assets/projects/cards/fb-linking.png"
import virtualReel from "../assets/projects/cards/virtual-reel.png"
import lenseDashboard from "../assets/projects/lense/dashboard.png"
import lenseSignin from "../assets/projects/lense/signin.png"
import az from "../assets/projects/cards/az-cleaning.png"

export const FILTERS = ["All", "UI/UX", "Web", "AI"]

// the six featured projects use the designed card art; everything else falls back to its own image
const FEATURED = [
  { slug: "lense", title: "LENSE", tags: ["AI", "Software"], filters: ["AI"], art: lense, shots: [lenseDashboard, lenseSignin] },
  { slug: "k2-recovery", title: "K2 RECOVERY", tags: ["AI", "Software"], filters: ["AI", "Web"], art: k2 },
  { slug: "remote-pharmacy", title: "REMOTE PHARMACY", tags: ["UI/UX", "Redesign"], filters: ["UI/UX"], art: remotePharmacy },
  { slug: "fb-linking", title: "FB LINKING", tags: ["UI/UX", "Landing Page"], filters: ["UI/UX"], art: fbLinking },
  { slug: "virtual-reel", title: "VIRTUAL REEL", tags: ["UI/UX", "Landing Page"], filters: ["UI/UX"], art: virtualReel },
  { slug: "a-z-cleaning-services", title: "A-Z CLEANING SERVICES", tags: ["Web Design", "WordPress"], filters: ["UI/UX", "Web"], art: az },
]

const UX = ["UI/UX Design", "Website Redesign", "Web Design", "App Design"]
const WEB = ["Web Development", "Web Design"]

const rest = PROJECTS.filter((p) => !FEATURED.some((f) => f.slug === p.slug)).map((p) => ({
  slug: p.slug,
  title: p.title.toUpperCase(),
  tags: p.categories.slice(0, 2),
  filters: [...(p.categories.some((c) => UX.includes(c)) ? ["UI/UX"] : []), ...(p.categories.some((c) => WEB.includes(c)) ? ["Web"] : [])],
  art: p.image,
  plain: true,
}))

export const LIST = [...FEATURED, ...rest]
