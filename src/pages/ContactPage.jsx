import { useState } from "react"
import emailjs from "emailjs-com"
import { Card, Label, Title, PAGE_CLASS, useBentoTheme, useFitHeight } from "../components/bento"
import BentoNavbar from "../components/BentoNavbar"
import { SOCIALS } from "../components/socials"
import { CONTACT } from "../constants"
import twitter from "../assets/contact/twitter.svg"
import dribbble from "../assets/contact/dribbble.svg"
import instagram from "../assets/contact/instagram.svg"
import linkedin from "../assets/contact/linkedin.svg"
import behance from "../assets/contact/behance.svg"
import email from "../assets/contact/email.svg"
import dot from "../assets/home/dot.svg"

// brand-coloured logos from the Contact design; only the mail glyph is monochrome
// keep in sync with the FAQPage data in index.html
const FAQ = [
  ["Who is Rod Du-ot?", "A Software Developer and UI/UX Designer based in Davao City, Philippines, building full-stack apps and websites."],
  ["Where are you based?", "Davao City, Philippines. I work remotely with clients and teams worldwide."],
  ["What do you do?", "Software engineering with React, TypeScript, Node.js, Firebase and Supabase; UI/UX design in Figma; WordPress and Elementor sites, from idea to launch."],
  ["Where do you work now?", "Software Developer at Chellan Highway Safety Services Ltd, building Lense for UK highway schemes."],
  ["How can I contact you?", `Use the form above, or email ${CONTACT.email}.`],
]

const ICONS = { Twitter: twitter, Dribbble: dribbble, Instagram: instagram, LinkedIn: linkedin, Behance: behance, Email: email }

// same EmailJS account the old form used; the public key is meant to be in browser code
const EMAILJS = ["service_0v9gjbl", "template_ufqsnoa", "10gjJhFMrhNyGG-Mk"]

const FIELD = "w-full rounded-[18px] border-[1.5px] border-white/80 bg-white/55 px-[18px] text-[15px] text-[#151515] outline-none placeholder:text-[#8a8a8a] focus:border-[#151515]"

const ContactPage = () => {
  const { style } = useBentoTheme()
  // content is 988 tall; 120 = padding + navbar + gap, kept full size so the navbar matches other pages
  const fit = useFitHeight(988, 120)
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState(null) // null | "sending" | "sent" | "failed"
  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value })
    if (status !== "sending") setStatus(null)
  }

  const submit = (e) => {
    e.preventDefault()
    setStatus("sending")
    emailjs
      .send(EMAILJS[0], EMAILJS[1], form, EMAILJS[2])
      .then(() => {
        setForm({ name: "", email: "", message: "" })
        setStatus("sent")
      })
      .catch((err) => {
        console.error("EmailJS failed", err)
        setStatus("failed")
      })
  }

  return (
    <div className={PAGE_CLASS} style={style}>
      <main className="mx-auto flex max-w-[2200px] flex-col gap-2 p-6">
        <BentoNavbar active="Contact" />

        <div className="flex flex-col gap-2" style={fit}>
          <section className="grid gap-2 lg:flex-[580_1_0%] lg:grid-cols-[640fr_747fr]">
            <Card className="flex min-h-[420px] flex-col justify-between gap-10 p-8 lg:min-h-[580px]">
              <div className="flex flex-col gap-6">
                <Label>Contact</Label>
                <h1 className="text-[40px] font-normal leading-[normal] text-[var(--text)] sm:text-[56px]">
                  LET&apos;S WORK
                  <br />
                  TOGETHER.
                </h1>
              </div>
              <p className="max-w-[520px] text-[14px] text-[var(--text)]">
                Have a project in mind, or need a software engineer who designs? Send me a message and I&apos;ll get back to you.
              </p>
              <p className="flex w-fit items-center gap-[9px] rounded-[20px] bg-black/[0.08] px-[18px] py-[11px] text-[14px] leading-[18px] text-[var(--text)]">
                <img src={dot} alt="" className="size-[9px]" />
                AVAILABLE FOR WORK
              </p>
            </Card>

            <Card className="p-7 lg:min-h-[580px]">
              <form onSubmit={submit} className="flex h-full flex-col gap-4">
                <div className="flex flex-col gap-3.5">
                  <Label>Send a message</Label>
                  <Title>TELL ME ABOUT YOUR PROJECT</Title>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex flex-col gap-2 text-[14px] text-[var(--muted)]">
                    Name
                    <input required value={form.name} onChange={set("name")} placeholder="Your name" className={`${FIELD} h-14`} />
                  </label>
                  <label className="flex flex-col gap-2 text-[14px] text-[var(--muted)]">
                    Email
                    <input required type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" className={`${FIELD} h-14`} />
                  </label>
                </div>
                <label className="flex flex-1 flex-col gap-2 text-[14px] text-[var(--muted)]">
                  Message
                  <textarea required value={form.message} onChange={set("message")} placeholder="Tell me about your project..." className={`${FIELD} min-h-[160px] flex-1 resize-none py-[18px]`} />
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  <button type="submit" disabled={status === "sending"} className="flex h-14 w-fit cursor-pointer items-center gap-3 rounded-[28px] bg-[var(--text)] px-7 text-[15px] font-medium text-[var(--from)] disabled:cursor-wait disabled:opacity-60">
                    {status === "sending" ? "SENDING..." : "SEND MESSAGE"} <span className="text-[18px] font-normal">↗</span>
                  </button>
                  <p role="status" className="text-[14px] text-[var(--text)]">
                    {status === "sent" && "Message sent. I'll get back to you soon."}
                    {status === "failed" && (
                      <>
                        Couldn&apos;t send. Try again or email <a href={`mailto:${CONTACT.email}`} className="underline">{CONTACT.email}</a>.
                      </>
                    )}
                  </p>
                </div>
              </form>
            </Card>
          </section>

          <section className="grid gap-2 md:grid-cols-2 lg:flex-[400_1_0%] lg:grid-cols-[460fr_487fr_460fr]">
            <Card className="flex min-h-[200px] flex-col gap-3.5 p-7 lg:min-h-[400px]">
              <Label>FAQ</Label>
              <div className="-mr-2 flex min-h-0 flex-1 flex-col overflow-y-auto pr-2">
                {FAQ.map(([q, a]) => (
                  <details key={q} className="group border-t border-[var(--divider)] py-3 first:border-t-0 first:pt-0">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[14px] font-medium text-[var(--text)]">
                      {q}
                      <span className="text-[18px] leading-none text-[var(--muted)] transition-transform group-open:rotate-45" aria-hidden>+</span>
                    </summary>
                    <p className="mt-2 text-[13px] text-[var(--muted)]">{a}</p>
                  </details>
                ))}
              </div>
            </Card>

            <div className="grid grid-cols-3 gap-2 md:order-last md:col-span-2 lg:order-none lg:col-span-1">
              {SOCIALS.map(({ name, href, size = 31 }) => (
                <Card key={name} href={href} aria-label={name} className="flex min-h-[120px] items-center justify-center lg:h-auto">
                  <img src={ICONS[name]} alt="" width={size} height={size} className={name === "Email" ? "[filter:var(--flip)]" : ""} />
                </Card>
              ))}
            </div>

            <Card href="/Rod_Du-ot_CV.pdf" download target="_blank" rel="noopener noreferrer" className="flex min-h-[200px] flex-col gap-3.5 p-7 lg:min-h-[400px]" arrowClass="bottom-[29.5px] right-[29.5px]">
              <Label>Resume</Label>
              <Title>
                DOWNLOAD
                <br />
                RESUME
              </Title>
            </Card>
          </section>
        </div>
      </main>
    </div>
  )
}

export default ContactPage
