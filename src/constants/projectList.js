import { PROJECTS } from "./index"
import lense from "../assets/projects/cards/lense.png"
import k2 from "../assets/projects/cards/k2.png"
import remotePharmacy from "../assets/projects/cards/remote-pharmacy.png"
import fbLinking from "../assets/projects/cards/fb-linking.png"
import virtualReel from "../assets/projects/cards/virtual-reel.png"
import lenseDashboard from "../assets/projects/lense/dashboard.png"
import lenseSignin from "../assets/projects/lense/signin.png"
import dental from "../assets/projects/dental/cover.jpg"
import inacio from "../assets/projects/inacio/cover.jpg"
import alltimes from "../assets/projects/alltimes/cover.jpg"
import az from "../assets/projects/cards/az-cleaning.png"

export const FILTERS = ["All", "Software", "UI/UX", "Web", "Graphic Design"]

// the featured projects use the designed card art; everything else falls back to its own image
const FEATURED = [
  { slug: "lense", title: "LENSE", tags: ["Software"], filters: ["Software"], art: lense, shots: [lenseDashboard, lenseSignin] },
  { slug: "k2-recovery", title: "K2 RECOVERY", tags: ["Mobile App", "Software"], filters: ["Software"], art: k2 },
  { slug: "inacio-general-construction", title: "INACIO GENERAL CONSTRUCTION", tags: ["UI/UX", "Redesign", "Web Development"], filters: ["UI/UX", "Web"], art: inacio },
  { slug: "all-times-construction", title: "ALL TIMES CONSTRUCTION", tags: ["UI/UX", "Web Development"], filters: ["UI/UX", "Web"], art: alltimes },
  { slug: "family-dental", title: "FAMILY DENTAL", tags: ["UI/UX", "Redesign"], filters: ["UI/UX"], art: dental },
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
  tags: p.categories.slice(0, 3),
  filters: [...(p.categories.includes("Software") ? ["Software"] : []), ...(p.categories.some((c) => UX.includes(c)) ? ["UI/UX"] : []), ...(p.categories.some((c) => WEB.includes(c)) ? ["Web"] : []), ...(p.categories.includes("Graphic Design") ? ["Graphic Design"] : [])],
  art: p.image,
  plain: true,
}))

export const LIST = [...FEATURED, ...rest]
