import { Link } from "react-router-dom"
import { Card } from "./bento"
import logo from "../assets/about/logo.svg"
import dot from "../assets/home/dot.svg"

const LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
]

const BentoNavbar = ({ active }) => (
  <Card className="grid h-16 grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-[26px]">
    <Link to="/" aria-label="Home" className="justify-self-start">
      <img src={logo} alt="" width={28} height={30} className="-scale-x-100 [filter:var(--flip)]" />
    </Link>
    <nav className="flex items-center text-[13px] sm:text-[14px]">
      {LINKS.map(({ label, to, href }) => {
        const cls = `rounded-[18px] px-3 py-[9px] sm:px-[18px] ${label === active ? "bg-[var(--text)] text-[var(--from)]" : "text-[var(--text)] hover:bg-black/5"}`
        return to ? (
          <Link key={label} to={to} className={cls}>{label}</Link>
        ) : (
          <a key={label} href={href} className={cls}>{label}</a>
        )
      })}
    </nav>
    <p className="flex items-center gap-2 justify-self-end text-[14px] text-[var(--text)]">
      <img src={dot} alt="" className="size-[9px]" />
      <span className="hidden sm:inline">AVAILABLE</span>
      <span className="sr-only sm:hidden">Available</span>
    </p>
  </Card>
)

export default BentoNavbar
