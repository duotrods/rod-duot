import { useState } from "react"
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
const ICONS = { Twitter: twitter, Dribbble: dribbble, Instagram: instagram, LinkedIn: linkedin, Behance: behance, Email: email }

const FIELD = "w-full rounded-[18px] border-[1.5px] border-white/80 bg-white/55 px-[18px] text-[15px] text-[#151515] outline-none placeholder:text-[#8a8a8a] focus:border-[#151515]"

const ContactPage = () => {
  const { style } = useBentoTheme()
  // content is 988 tall; 120 = padding + navbar + gap, kept full size so the navbar matches other pages
  const fit = useFitHeight(988, 120)
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // no backend: hand the message to the visitor's mail app
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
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
                <button type="submit" className="flex h-14 w-fit cursor-pointer items-center gap-3 rounded-[28px] bg-[var(--text)] px-7 text-[15px] font-medium text-[var(--from)]">
                  SEND MESSAGE <span className="text-[18px] font-normal">↗</span>
                </button>
              </form>
            </Card>
          </section>

          <section className="grid gap-2 md:grid-cols-2 lg:flex-[400_1_0%] lg:grid-cols-[460fr_487fr_460fr]">
            <Card href={`mailto:${CONTACT.email}`} className="flex min-h-[200px] flex-col gap-3.5 p-7 lg:min-h-[400px]" arrowClass="bottom-[29.5px] right-[29.5px]">
              <Label>Email</Label>
              <Title>SAY HELLO</Title>
              <p className="break-all text-[14px] text-[var(--text)]">{CONTACT.email}</p>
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
