import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import arrow from "../assets/home/arrow.svg"

// Shared building blocks for the bento pages (Home, About, ...)

const THEMES = {
  light: { "--from": "#e9e9e9", "--to": "#d2d2d2", "--from2": "#f6f6f6", "--to2": "#e2e2e2", "--text": "#1b1b1b", "--muted": "#6b6b6b", "--soft": "#333", "--tile-from": "#f8f8f8", "--tile-to": "#e4e4e4", "--flip": "none", "--white-logo": "invert(1)", "--glow": 1, "--divider": "rgba(0,0,0,0.12)", "--dot": "#c4c4c4" },
  dark: { "--from": "#2c2c2c", "--to": "#1d1d1d", "--from2": "#343434", "--to2": "#262626", "--text": "#f2f2f2", "--muted": "#9a9a9a", "--soft": "#c8c8c8", "--tile-from": "#3b3b3b", "--tile-to": "#2a2a2a", "--flip": "invert(1)", "--white-logo": "none", "--glow": 0.05, "--divider": "rgba(255,255,255,0.14)", "--dot": "#555" },
}

const KEY = "bento-theme"

// light/dark choice shared by every bento page (persisted)
export const useBentoTheme = () => {
  const [mode, setModeState] = useState(() => {
    try {
      return localStorage.getItem(KEY) === "dark" ? "dark" : "light"
    } catch {
      return "light"
    }
  })
  useEffect(() => {
    document.querySelector("link[rel=icon]")?.setAttribute("href", mode === "dark" ? "/favicon-dark.svg" : "/favicon.svg")
  }, [mode])
  const setMode = (m) => {
    setModeState(m)
    try {
      localStorage.setItem(KEY, m)
    } catch {
      /* storage unavailable */
    }
  }
  return { mode, setMode, style: THEMES[mode] }
}

// desktop only: shrink content to the screen height so the page never scrolls.
// `outside` is the height around it that stays full size (padding, navbar)
export const useFitHeight = (designHeight, outside = 0) => {
  const measure = () => {
    if (window.innerWidth < 1024) return undefined
    const room = window.innerHeight - outside
    const zoom = Math.min(1, room / designHeight)
    return { zoom, height: room / zoom }
  }
  const [fit, setFit] = useState(measure)
  useEffect(() => {
    const onResize = () => setFit(measure())
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])
  return fit
}

// fixed + scroll so bento pages ignore the legacy #root width/padding in index.css
export const PAGE_CLASS = "fixed inset-0 overflow-y-auto bg-[#0e0e0e] font-['Geist_Mono',monospace] text-left"

export const Label = ({ children }) => <p className="text-[18px] text-[var(--muted)]">{children}</p>
export const Title = ({ children }) => <p className="text-[27px] leading-[34px] text-[var(--text)]">{children}</p>

// Bento card: internal route (to), external link (href) or plain div
export const Card = ({ to, href, className = "", style, children, arrowClass, soft, ...rest }) => {
  const grad = soft ? "from-[var(--from2)] to-[var(--to2)]" : "from-[var(--from)] to-[var(--to)]"
  const cls = `relative block overflow-hidden rounded-[26px] border-[1.5px] border-white/60 bg-gradient-to-b ${grad} text-left ${className}`
  const inner = (
    <>
      {children}
      {arrowClass && <img src={arrow} alt="" className={`absolute size-10 [filter:var(--flip)] ${arrowClass}`} />}
    </>
  )
  if (to) return <Link to={to} className={`${cls} transition-transform hover:-translate-y-0.5`} style={style} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={`${cls} transition-transform hover:-translate-y-0.5`} style={style} {...rest}>{inner}</a>
  return <div className={cls} style={style} {...rest}>{inner}</div>
}
