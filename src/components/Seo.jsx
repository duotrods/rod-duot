import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { LIST } from "../constants/projectList"

const NAME = "Rod Du-ot"
const SITE = "https://rodu-ot.com"

// title + description per route; case studies are built from the project list
const PAGES = {
  "/": ["Software Developer & UI/UX Designer", "Rod Du-ot is a Software Developer and UI/UX Designer in Davao City, Philippines. Full-stack apps with React, TypeScript, Node.js and Firebase, plus Figma designs built in WordPress."],
  "/about": ["About", "Software Engineer with a designer's eye, based in Davao City, Philippines. Rod Du-ot's background, experience, education and certifications."],
  "/experience": ["Work Experience", "Six roles across software development, web design and IT support, from Chellan Highway Safety Services to DOST Davao del Norte."],
  "/projects": ["Projects", "Selected software, UI/UX and web projects by Rod Du-ot, including Lense, K2 Recovery, Inacio General Construction and All Times Construction."],
  "/certifications": ["Certifications", "Cybersecurity and networking certifications earned by Rod Du-ot from Coursera and Cisco Networking Academy."],
  "/skills": ["Skills & Tools", "The design and development tools Rod Du-ot uses every day, from Figma and React to Firebase and WordPress."],
  "/contact": ["Contact", "Have a project in mind, or need a software engineer who designs? Send Rod Du-ot a message. Based in Davao City, Philippines, working with clients worldwide."],
}

const set = (selector, value) => document.head.querySelector(selector)?.setAttribute("content", value)
const setHref = (selector, value) => document.head.querySelector(selector)?.setAttribute("href", value)

const Seo = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/"
    const project = LIST.find((p) => path === `/projects/${p.slug}`)
    const known = project || path in PAGES
    const [title, description] = project
      ? [`${project.title} Case Study`, `Case study of ${project.title}: a ${project.tags.join(", ")} project by ${NAME}.`]
      : PAGES[path] ?? ["Page not found", PAGES["/"][1]]
    const full = path === "/" ? `${NAME} | ${title}` : `${title} | ${NAME}`
    document.title = full
    set('meta[name="description"]', description)
    set('meta[property="og:title"]', full)
    set('meta[property="og:description"]', description)
    // an unknown path must not claim to be its own page
    const url = SITE + (known ? path : "/")
    setHref('link[rel="canonical"]', url)
    set('meta[property="og:url"]', url)
  }, [pathname])

  return null
}

export default Seo
