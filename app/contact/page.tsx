"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import {
  ArrowLeft, Mail, MapPin, Phone, Clock, Send,
  CheckCircle, Loader2, Calendar, MessageSquare, Building
} from "lucide-react"
import { Button } from "@/components/ui/button"

/* ─── Intersection-Observer reveal hook ─── */
function useReveal<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("is-visible"); io.unobserve(el) } },
      { threshold }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return ref
}

/* ─── Floating-label input ─── */
function FloatingInput({
  id, label, type = "text", placeholder = " ", required = false,
}: { id: string; label: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div className="relative group">
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        required={required}
        className="peer w-full rounded-2xl border border-border bg-background/60 px-5 pt-6 pb-3 text-sm text-foreground outline-none
          focus:border-primary focus:ring-2 focus:ring-primary/20
          placeholder-transparent transition-all duration-300 backdrop-blur-sm"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-5 top-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground
          transition-all duration-300 peer-placeholder-shown:top-[1.1rem] peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal
          peer-focus:top-4 peer-focus:text-xs peer-focus:font-semibold peer-focus:tracking-widest peer-focus:text-primary"
      >
        {label}
      </label>
    </div>
  )
}

/* ─── Interest chip selector ─── */
const INTEREST_OPTIONS = [
  { value: "viewing", label: "Schedule Viewing", icon: Building },
  { value: "information", label: "Property Info", icon: MessageSquare },
  { value: "custom", label: "Custom Build", icon: MapPin },
  { value: "appointment", label: "Book Appointment", icon: Calendar },
]

const INFO_CARDS = [
  {
    icon: Phone,
    title: "Call Us",
    lines: ["(555) 123-4567", "Mon–Fri, 9am–6pm"],
    color: "#3c2415",
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["info@privedaestates.com", "Reply within 24 hours"],
    color: "#3c2415",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["123 Satellite Road", "Ahmedabad, Gujarat 380015"],
    color: "#3c2415",
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: ["Mon–Fri: 9am – 6pm", "Sat: 10am – 4pm"],
    color: "#3c2415",
  },
]

export default function ContactPage() {
  const [interest, setInterest] = useState("viewing")
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const heroRef = useReveal<HTMLDivElement>()
  const formRef = useReveal<HTMLDivElement>()
  const infoRef = useReveal<HTMLDivElement>()
  const mapRef = useReveal<HTMLDivElement>()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => { setSending(false); setSent(true) }, 1800)
  }

  return (
    <>
      <style>{`
        /* ── Reveal animations ── */
        .c-reveal { opacity: 0; transform: translateY(44px); transition: opacity .9s cubic-bezier(.23,1,.32,1), transform .9s cubic-bezier(.23,1,.32,1); }
        .c-reveal.is-visible { opacity: 1; transform: translateY(0); }
        .c-reveal-left { opacity: 0; transform: translateX(-44px); transition: opacity .9s cubic-bezier(.23,1,.32,1), transform .9s cubic-bezier(.23,1,.32,1); }
        .c-reveal-left.is-visible { opacity: 1; transform: translateX(0); }
        .c-reveal-right { opacity: 0; transform: translateX(44px); transition: opacity .9s cubic-bezier(.23,1,.32,1), transform .9s cubic-bezier(.23,1,.32,1); }
        .c-reveal-right.is-visible { opacity: 1; transform: translateX(0); }

        /* ── Stagger inside a stagger-parent ── */
        .stagger-child { opacity: 0; transform: translateY(28px); transition: opacity .7s cubic-bezier(.23,1,.32,1), transform .7s cubic-bezier(.23,1,.32,1); }
        .stagger-parent.is-visible .stagger-child:nth-child(1) { opacity:1; transform:none; transition-delay:.05s }
        .stagger-parent.is-visible .stagger-child:nth-child(2) { opacity:1; transform:none; transition-delay:.15s }
        .stagger-parent.is-visible .stagger-child:nth-child(3) { opacity:1; transform:none; transition-delay:.25s }
        .stagger-parent.is-visible .stagger-child:nth-child(4) { opacity:1; transform:none; transition-delay:.35s }

        /* ── Info card hover lift ── */
        .info-card { transition: transform .4s cubic-bezier(.23,1,.32,1), box-shadow .4s cubic-bezier(.23,1,.32,1); }
        .info-card:hover { transform: translateY(-6px); box-shadow: 0 24px 48px -12px rgba(60,36,21,.18); }

        /* ── Chip active ── */
        .chip { transition: all .25s ease; cursor: pointer; }
        .chip.active { background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); border-color: hsl(var(--primary)); }

        /* ── Input focus glow ── */
        input:focus, textarea:focus { box-shadow: 0 0 0 3px rgba(60,36,21,0.12); }

        /* ── Success pulse ── */
        @keyframes successPulse { 0%{transform:scale(.5);opacity:0} 60%{transform:scale(1.15)} 100%{transform:scale(1);opacity:1} }
        .success-icon { animation: successPulse .6s cubic-bezier(.23,1,.32,1) forwards; }

        /* ── Hero grid pattern ── */
        .hero-grid {
          background-image:
            repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(221,217,206,.15) 40px),
            repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(221,217,206,.15) 40px);
        }
      `}</style>

      <div className="overflow-hidden min-h-screen">

        {/* ── HERO BANNER ── */}
        <div
          ref={heroRef}
          className="c-reveal relative flex min-h-[340px] md:min-h-[420px] items-end overflow-hidden bg-primary px-8 py-16"
        >
          <div className="hero-grid pointer-events-none absolute inset-0" />
          {/* decorative blobs */}
          <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-primary-foreground/5" />
          <div className="absolute right-8 bottom-8 h-48 w-48 rounded-full bg-primary-foreground/5" />
          <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-primary-foreground/3" />

          <div className="relative z-10 max-w-3xl">
            <Button asChild variant="ghost" size="sm" className="mb-6 text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/10">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <div className="mb-3 inline-block rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground/80">
              Get In Touch
            </div>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl">
              Let's Start a<br />Conversation
            </h1>
            <p className="mt-4 max-w-xl text-lg text-primary-foreground/60">
              Our advisors are ready to help you find your dream property or answer any questions you may have.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16 grid gap-10">

          {/* ── MAIN GRID: Form + Info ── */}
          <div className="grid gap-12 lg:grid-cols-[1fr_380px]">

            {/* ── Contact Form ── */}
            <div ref={formRef} className="c-reveal-left">
              {sent ? (
                <div className="flex flex-col items-center justify-center gap-6 rounded-3xl border border-border bg-card p-16 text-center shadow-xl">
                  <CheckCircle className="success-icon h-16 w-16 text-primary" />
                  <div>
                    <h2 className="text-2xl font-bold">Message Sent!</h2>
                    <p className="mt-2 text-muted-foreground">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                  </div>
                  <Button onClick={() => setSent(false)} variant="outline" size="lg">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <div className="rounded-3xl border border-border bg-card p-8 shadow-xl md:p-12">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Send us a Message</h2>
                    <p className="mt-2 text-muted-foreground">Fill out the form and we'll be in touch shortly.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name row */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FloatingInput id="first-name" label="First Name" required />
                      <FloatingInput id="last-name" label="Last Name" required />
                    </div>

                    {/* Contact row */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FloatingInput id="email" label="Email Address" type="email" required />
                      <FloatingInput id="phone" label="Phone Number" type="tel" />
                    </div>

                    {/* Interest chips */}
                    <div className="space-y-3">
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">I'm interested in</p>
                      <div className="flex flex-wrap gap-3">
                        {INTEREST_OPTIONS.map(({ value, label, icon: Icon }) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setInterest(value)}
                            className={`chip flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium ${interest === value ? "active" : "bg-background hover:border-primary/40 hover:text-primary"}`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message / Budget */}
                    <FloatingInput id="property-interest" label="Property / Budget in Mind?" />

                    {/* Textarea */}
                    <div className="relative group">
                      <textarea
                        id="message"
                        placeholder=" "
                        rows={5}
                        className="peer w-full rounded-2xl border border-border bg-background/60 px-5 pt-6 pb-3 text-sm text-foreground outline-none resize-none
                          focus:border-primary focus:ring-2 focus:ring-primary/20
                          placeholder-transparent transition-all duration-300 backdrop-blur-sm"
                      />
                      <label
                        htmlFor="message"
                        className="pointer-events-none absolute left-5 top-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground
                          transition-all duration-300 peer-placeholder-shown:top-[1.1rem] peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal
                          peer-focus:top-4 peer-focus:text-xs peer-focus:font-semibold peer-focus:tracking-widest peer-focus:text-primary"
                      >
                        Your Message
                      </label>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={sending}
                      className="w-full py-6 text-base font-bold uppercase tracking-widest transition-all hover:scale-[1.01] active:scale-[0.98]"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      By submitting you agree to our{" "}
                      <Link href="#" className="underline hover:text-primary transition-colors">Privacy Policy</Link>
                    </p>
                  </form>
                </div>
              )}
            </div>

            {/* ── Info Column ── */}
            <div ref={infoRef} className="stagger-parent c-reveal-right space-y-6">

              {/* Quick stat strip */}
              <div className="stagger-child rounded-3xl bg-primary px-8 py-8 text-primary-foreground">
                <p className="mb-1 text-4xl font-bold">24h</p>
                <p className="text-sm text-primary-foreground/70">Average response time</p>
                <div className="mt-4 h-px w-full bg-primary-foreground/10" />
                <p className="mt-4 text-3xl font-bold">500+</p>
                <p className="text-sm text-primary-foreground/70">Happy homeowners</p>
              </div>

              {/* Info cards */}
              {INFO_CARDS.map(({ icon: Icon, title, lines }) => (
                <div key={title} className="stagger-child info-card rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold">{title}</p>
                      {lines.map((l) => (
                        <p key={l} className="mt-0.5 text-sm text-muted-foreground">{l}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Book appointment CTA */}
              <div className="stagger-child rounded-3xl border border-border bg-card p-6 text-center shadow-sm">
                <Calendar className="mx-auto mb-4 h-8 w-8 text-primary" />
                <h3 className="font-bold tracking-tight">Prefer a Call?</h3>
                <p className="mt-1 mb-4 text-sm text-muted-foreground">Book a time with our advisors</p>
                <Button className="w-full" size="lg">Book Appointment</Button>
              </div>
            </div>
          </div>

          {/* ── MAP SECTION ── */}
          <div ref={mapRef} className="c-reveal space-y-6">
            <div className="text-center">
              <span className="rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">Find Us</span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">Our Office Location</h2>
              <p className="mt-2 text-muted-foreground">Come visit us at our Ahmedabad headquarters</p>
            </div>
            <div className="overflow-hidden rounded-3xl border border-border shadow-xl">
              <div className="relative h-[380px] bg-muted flex items-center justify-center">
                {/* Placeholder map visual */}
                <div className="absolute inset-0"
                  style={{
                    backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 49px,rgba(60,36,21,.06) 50px),repeating-linear-gradient(90deg,transparent,transparent 49px,rgba(60,36,21,.06) 50px)",
                    backgroundColor: "hsl(var(--muted))"
                  }}
                />
                <div className="relative flex flex-col items-center gap-3 text-center px-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary shadow-xl">
                    <MapPin className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <div className="rounded-2xl border border-border bg-card/90 px-6 py-4 shadow-lg backdrop-blur-sm">
                    <p className="font-bold">Priveda Estates HQ</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">123 Satellite Road, Ahmedabad, Gujarat</p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      Open in Google Maps ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
