import { CONTACT } from "../constants"
import twitter from "../assets/about/twitter.svg"
import dribbble from "../assets/about/dribbble.svg"
import instagram from "../assets/about/instagram.svg"
import linkedin from "../assets/about/linkedin.svg"
import behance from "../assets/about/behance.svg"
import email from "../assets/about/email.svg"

// No X / Dribbble URLs in the repo yet, so those two tiles render without a link
export const SOCIALS = [
  { name: "Twitter", icon: twitter },
  { name: "Dribbble", icon: dribbble },
  { name: "Instagram", icon: instagram, href: "https://www.instagram.com/duotrods_" },
  { name: "LinkedIn", icon: linkedin, href: "https://www.linkedin.com/in/rod-olinor-du-ot-87a912278/" },
  { name: "Behance", icon: behance, href: "https://www.behance.net/rodolinorduot" },
  { name: "Email", icon: email, href: `mailto:${CONTACT.email}`, size: 32 },
]
