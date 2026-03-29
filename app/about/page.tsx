"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { ArrowLeft, Award, Building, Clock, Users, Star, CheckCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

/* ─── tiny hook: observe an element and apply a class when visible ─── */
function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible")
          observer.unobserve(el)
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return ref
}

const stats = [
  { value: "200+", label: "Projects Completed" },
  { value: "18+", label: "Years of Experience" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Industry Awards" },
]

const values = [
  {
    icon: Building,
    title: "Quality",
    desc: "We never compromise on quality, using only the finest materials and construction techniques to ensure longevity and value.",
  },
  {
    icon: Users,
    title: "Integrity",
    desc: "We conduct our business with honesty and transparency, building trust with our clients through every interaction.",
  },
  {
    icon: Award,
    title: "Innovation",
    desc: "We embrace new technologies and design approaches to create spaces that are both beautiful and functional.",
  },
  {
    icon: Clock,
    title: "Reliability",
    desc: "We deliver on our promises, completing projects on time and within budget without sacrificing quality.",
  },
]

const team = [
  {
    name: "John Smith",
    role: "CEO & Founder",
    bio: "With over 25 years of experience in construction and real estate development, John leads our company with a vision for innovation and excellence.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Sarah Johnson",
    role: "Chief Architect",
    bio: "Sarah brings creative vision and technical expertise to every project, ensuring our designs are both beautiful and functional.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Michael Chen",
    role: "Construction Director",
    bio: "Michael oversees all construction operations, ensuring that every project is built to our exacting standards of quality and safety.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Emily Rodriguez",
    role: "Interior Design Lead",
    bio: "Emily creates thoughtful interior spaces that enhance the architectural design and meet the unique needs of each client.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "David Kim",
    role: "Technology Director",
    bio: "David leads our digital initiatives, including our virtual tour platform and 3D visualization tools.",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Lisa Patel",
    role: "Client Relations Manager",
    bio: "Lisa ensures that every client receives personalized attention and support throughout their journey with us.",
    image: "/placeholder.svg?height=400&width=400",
  },
]

export default function AboutPage() {
  /* individual section refs */
  const heroRef = useReveal<HTMLDivElement>()
  const storyRef = useReveal<HTMLDivElement>()
  const statsRef = useReveal<HTMLDivElement>()
  const valuesRef = useReveal<HTMLDivElement>()
  const teamRef = useReveal<HTMLDivElement>()
  const ctaRef = useReveal<HTMLDivElement>()

  return (
    <>
      {/* ── inline animation styles ── */}
      <style>{`
        .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.8s cubic-bezier(0.23,1,0.32,1), transform 0.8s cubic-bezier(0.23,1,0.32,1); }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
        .reveal-left { opacity: 0; transform: translateX(-50px); transition: opacity 0.9s cubic-bezier(0.23,1,0.32,1), transform 0.9s cubic-bezier(0.23,1,0.32,1); }
        .reveal-left.is-visible { opacity: 1; transform: translateX(0); }
        .reveal-right { opacity: 0; transform: translateX(50px); transition: opacity 0.9s cubic-bezier(0.23,1,0.32,1), transform 0.9s cubic-bezier(0.23,1,0.32,1); }
        .reveal-right.is-visible { opacity: 1; transform: translateX(0); }
        .stagger-child { opacity: 0; transform: translateY(30px); transition: opacity 0.7s cubic-bezier(0.23,1,0.32,1), transform 0.7s cubic-bezier(0.23,1,0.32,1); }
        .stagger-parent.is-visible .stagger-child:nth-child(1) { opacity:1;transform:translateY(0);transition-delay:0.05s; }
        .stagger-parent.is-visible .stagger-child:nth-child(2) { opacity:1;transform:translateY(0);transition-delay:0.15s; }
        .stagger-parent.is-visible .stagger-child:nth-child(3) { opacity:1;transform:translateY(0);transition-delay:0.25s; }
        .stagger-parent.is-visible .stagger-child:nth-child(4) { opacity:1;transform:translateY(0);transition-delay:0.35s; }
        .stagger-parent.is-visible .stagger-child:nth-child(5) { opacity:1;transform:translateY(0);transition-delay:0.45s; }
        .stagger-parent.is-visible .stagger-child:nth-child(6) { opacity:1;transform:translateY(0);transition-delay:0.55s; }
        .value-card { transition: transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s cubic-bezier(0.23,1,0.32,1); }
        .value-card:hover { transform: translateY(-8px); box-shadow: 0 24px 48px -12px rgba(60,36,21,0.18); }
        .team-card { transition: transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s cubic-bezier(0.23,1,0.32,1); }
        .team-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px -8px rgba(60,36,21,0.15); }
        .stat-badge { transition: transform 0.3s ease; }
        .stat-badge:hover { transform: scale(1.05); }
      `}</style>

      <div className="overflow-hidden">

        {/* ── Hero banner ── */}
        <div
          ref={heroRef}
          className="reveal relative flex min-h-[340px] md:min-h-[440px] items-end overflow-hidden bg-primary px-8 py-16"
        >
          {/* subtle grid texture */}
          <div className="pointer-events-none absolute inset-0 opacity-10"
            style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(221,217,206,.6) 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(221,217,206,.6) 40px)" }}
          />
          <div className="relative z-10 max-w-3xl">
            <Button asChild variant="ghost" size="sm" className="mb-6 text-primary-foreground/70 hover:text-primary-foreground">
              <Link href="/" className="flex items-center gap-1">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <h1 className="text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl">About Us</h1>
            <p className="mt-4 max-w-xl text-lg text-primary-foreground/70">
              Crafting exceptional spaces since 2005 — where quality, integrity, and innovation meet.
            </p>
          </div>
          {/* decorative circle */}
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary-foreground/5" />
          <div className="absolute -right-8 bottom-8 h-48 w-48 rounded-full bg-primary-foreground/5" />
        </div>

        <div className="container mx-auto px-4 py-16 grid gap-24">

          {/* ── Our Story ── */}
          <section
            ref={storyRef}
            className="stagger-parent grid gap-10 md:grid-cols-2 md:items-center"
          >
            <div className="stagger-child">
              <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">Our Story</span>
              <h2 className="mb-5 text-3xl font-bold tracking-tight md:text-4xl">Building Dreams Since 2005</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Founded in 2005, Modern Real Estate has grown from a small local builder to one of the region's most
                respected construction and real estate development companies. Our journey began with a simple mission: to
                create homes that combine innovative design, quality craftsmanship, and sustainable practices.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Over the years, we've completed more than 200 projects, ranging from luxury residential properties to
                commercial developments. Our team of architects, engineers, and construction professionals work together
                to ensure that every project meets our high standards of excellence.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {["Award-Winning Design", "Certified Builders", "Eco-Friendly Practices"].map(tag => (
                  <span key={tag} className="flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                    <CheckCircle className="h-3 w-3" /> {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="stagger-child relative aspect-video overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Company headquarters"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
          </section>

          {/* ── Stats ── */}
          <div
            ref={statsRef}
            className="stagger-parent grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="stagger-child stat-badge rounded-2xl bg-primary px-6 py-8 text-center text-primary-foreground shadow-lg">
                <div className="text-4xl font-bold tracking-tight">{value}</div>
                <div className="mt-1 text-sm text-primary-foreground/70">{label}</div>
              </div>
            ))}
          </div>

          <Separator />

          {/* ── Our Values ── */}
          <section
            ref={valuesRef}
            className="stagger-parent"
          >
            <div className="stagger-child mb-10 text-center">
              <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">What We Stand For</span>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Our Core Values</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="stagger-child value-card rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <Separator />

          {/* ── Our Team ── */}
          <section
            ref={teamRef}
            className="stagger-parent"
          >
            <div className="stagger-child mb-10 text-center">
              <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">The People Behind It</span>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Meet Our Team</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                A passionate group of professionals dedicated to crafting spaces you'll love for a lifetime.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <div key={member.name} className="stagger-child team-card rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={member.image} alt={member.name} fill className="object-cover transition-transform duration-500 hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="mb-3 mt-1 inline-block rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">{member.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Separator />

          {/* ── CTA ── */}
          <section
            ref={ctaRef}
            className="reveal rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground"
          >
            <div className="mx-auto max-w-2xl">
              <Star className="mx-auto mb-4 h-10 w-10 opacity-60" />
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">Ready to Work With Us?</h2>
              <p className="mb-8 text-lg text-primary-foreground/70">
                Whether you're looking for your dream home or planning a custom build, our team is here to help you every
                step of the way.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/properties">Explore Properties</Link>
                </Button>
                <Button asChild size="lg" className="border border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  )
}
