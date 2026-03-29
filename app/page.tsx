"use client"

import Link from "next/link"
import Image from "next/image"
import { Building, Home, MapPin, Phone, ArrowRight, Check, Star, Award, Clock, Shield } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { FeaturedProperties } from "@/components/featured-properties"
import { Hero } from "@/components/hero"
import { PropertySearch } from "@/components/property-search"
import { TestimonialSection } from "@/components/testimonial-section"
import { InspirationGallery } from "@/components/inspiration-gallery"
import { Badge } from "@/components/ui/badge"
import { useMobile } from "@/hooks/use-mobile"
import { RevealSection } from "@/components/reveal-section"

export default function HomePage() {
  const isMobile = useMobile()

  return (
    <div className="flex min-h-screen flex-col">
      <Hero />

      {/* Property Search Section */}
      <RevealSection className="container mx-auto px-4 py-20 relative z-10 -mt-20">
        <div className="mb-16 text-center">
          <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl font-heading">
            <span className="text-reveal">
              <motion.span 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                viewport={{ once: true }}
                className="text-reveal-inner block"
              >
                Find Your Dream Property
              </motion.span>
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground font-light">
            Browse our exclusive collection of premium properties in Ahmedabad built with quality and precision
          </p>
        </div>
        <PropertySearch />
      </RevealSection>

      {/* Featured Properties Section */}
      <RevealSection className="container mx-auto px-4 py-20">
        <div className="mb-10 text-center">
          <div className="inline-block mb-6 px-4 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-[0.2em] uppercase">
            EXCLUSIVE LISTINGS
          </div>
          <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl font-heading">
            <span className="text-reveal">
              <motion.span 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                viewport={{ once: true }}
                className="text-reveal-inner block"
              >
                Featured Properties
              </motion.span>
            </span>
          </h2>
          <motion.p
            className="mx-auto max-w-2xl text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Explore our handpicked selection of premium properties in prime locations
          </motion.p>
        </div>
        <FeaturedProperties />
        <div className="mt-20 flex justify-center">
          <Button asChild size="lg" className="group h-auto py-5 px-10 text-lg bg-[#3c2415] text-[#ddd9ce] hover:bg-[#3c2415]/90 transition-all hover:scale-105 active:scale-95">
            <Link href="/properties" className="flex items-center">
              View All Properties
              <ArrowRight className="ml-3 h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </Button>
        </div>
      </RevealSection>

      {/* Stats Section */}
      <RevealSection className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { value: "200+", label: "Properties", icon: <Building className="h-8 w-8 text-primary" /> },
              { value: "15+", label: "Years Experience", icon: <Clock className="h-8 w-8 text-primary" /> },
              { value: "500+", label: "Happy Clients", icon: <Star className="h-8 w-8 text-primary" /> },
              { value: "20+", label: "Awards Won", icon: <Award className="h-8 w-8 text-primary" /> },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center text-center p-8 glass-effect border-none"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 shadow-inner">
                  {stat.icon}
                </div>
                <h3 className="text-5xl font-bold mb-2 font-heading tracking-tighter">{stat.value}</h3>
                <p className="text-muted-foreground uppercase tracking-widest text-xs font-semibold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Why Choose Us Section */}
      <RevealSection className="py-20 relative overflow-hidden" parallax>
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1920&auto=format&fit=crop"
            alt="Luxury interior"
            fill
            className="object-cover opacity-[0.05] grayscale"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-10 text-center">
            <div className="inline-block mb-6 px-4 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-[0.2em] uppercase">
              WHY CHOOSE US
            </div>
            <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl font-heading">
              <span className="text-reveal">
                <motion.span 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                  viewport={{ once: true }}
                  className="text-reveal-inner block"
                >
                  Unrivaled Excellence
                </motion.span>
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-xl text-muted-foreground font-light">
              We build more than just houses - we create homes with lasting value
            </p>
          </div>
          <div className="grid gap-12 md:grid-cols-3">
            {[
              {
                icon: <Building className="h-8 w-8 text-primary" />,
                title: "Quality Construction",
                description: "Our properties are built with premium materials and meticulous attention to detail.",
              },
              {
                icon: <Home className="h-8 w-8 text-primary" />,
                title: "Innovative Design",
                description: "We combine aesthetic appeal with functional layouts for modern lifestyles.",
              },
              {
                icon: <MapPin className="h-8 w-8 text-primary" />,
                title: "Prime Locations",
                description: "Strategically located in areas with excellent amenities and connectivity.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="rounded-2xl bg-background p-12 shadow-[0_10px_50px_-10px_rgba(0,0,0,0.05)] border border-muted/50"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ y: -15, transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] } }}
              >
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-primary/5">
                  {feature.icon}
                </div>
                <h3 className="mb-4 text-2xl font-bold font-heading">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Inspiration Gallery */}
      <RevealSection className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <div className="inline-block mb-6 px-4 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-[0.2em] uppercase">
              GET INSPIRED
            </div>
            <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl font-heading">
              <span className="text-reveal">
                <motion.span 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                  viewport={{ once: true }}
                  className="text-reveal-inner block"
                >
                  Architectural Art
                </motion.span>
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-xl text-muted-foreground font-light">
              Discover design ideas and architectural excellence from our portfolio
            </p>
          </div>
          <InspirationGallery />
        </div>
      </RevealSection>

      {/* Process Section */}
      <RevealSection className="py-20 bg-gradient-to-b from-background to-muted/10">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <div className="inline-block mb-6 px-4 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-[0.2em] uppercase">
              OUR PROCESS
            </div>
            <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl font-heading">
              <span className="text-reveal">
                <motion.span 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                  viewport={{ once: true }}
                  className="text-reveal-inner block"
                >
                  Seamless Journey
                </motion.span>
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-xl text-muted-foreground font-light">
              Our streamlined process ensures a smooth experience from consultation to completion
            </p>
          </div>

          <div className="relative">
            {!isMobile && (
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-primary/20 -translate-y-1/2 z-0"></div>
            )}
            <div className="grid gap-8 md:grid-cols-4 relative z-10">
              {[
                {
                  step: "01",
                  title: "Consultation",
                  description: "We begin with understanding your requirements and preferences.",
                  icon: <Phone className="h-6 w-6 text-primary" />,
                },
                {
                  step: "02",
                  title: "Property Selection",
                  description: "Explore our curated properties that match your criteria.",
                  icon: <Home className="h-6 w-6 text-primary" />,
                },
                {
                  step: "03",
                  title: "Virtual Tour",
                  description: "Experience properties remotely with our immersive virtual tours.",
                  icon: <Building className="h-6 w-6 text-primary" />,
                },
                {
                  step: "04",
                  title: "Finalization",
                  description: "Complete the process with our hassle-free documentation and support.",
                  icon: <Shield className="h-6 w-6 text-primary" />,
                },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-background border-2 border-primary/20 shadow-lg">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      {step.icon}
                    </div>
                  </div>
                  <div className="mb-2 text-xl font-bold text-primary">{step.step}</div>
                  <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Unique Selling Points */}
      <RevealSection className="container mx-auto px-4 py-20">
        <div className="grid gap-20 md:grid-cols-2 items-center">
          <div className="relative">
            <div className="relative h-[600px] w-full overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop"
                alt="Luxury property"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute -bottom-10 -right-10 bg-[#3c2415] p-10 rounded-2xl shadow-xl max-w-xs border border-white/10"
            >
              <p className="text-5xl font-bold text-[#ddd9ce] font-heading mb-2">15+</p>
              <p className="text-[#ddd9ce]/70 uppercase tracking-widest text-xs font-semibold">Years of Excellence</p>
            </motion.div>
          </div>

          <div className="space-y-8">
            <div className="inline-block mb-3 px-4 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-[0.2em] uppercase">
              OUR COMMITMENT
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter font-heading">
              Exceptional <br />
              Experiences
            </h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              At Priveda Estates, we believe that a home is more than just a building – it's where life's most precious
              moments unfold.
            </p>

            <div className="space-y-6 pt-4">
              {[
                "Sustainable building practices",
                "Smart home technology integration",
                "Personalized design consultations",
                "Exclusive locations with premium amenities",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-4 group"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="h-[1px] w-8 bg-primary/30 transition-all group-hover:w-12 group-hover:bg-primary" />
                  <p className="text-lg font-medium">{item}</p>
                </motion.div>
              ))}
            </div>

            <div className="pt-8">
              <Button asChild className="group h-auto py-4 px-8 border border-primary text-primary bg-transparent hover:bg-primary hover:text-white transition-all">
                <Link href="/about" className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Featured Locations */}
      <RevealSection className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <div className="inline-block mb-6 px-4 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-[0.2em] uppercase">
              PRIME LOCATIONS
            </div>
            <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl font-heading">
              <span className="text-reveal">
                <motion.span 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                  viewport={{ once: true }}
                  className="text-reveal-inner block"
                >
                  Ahmedabad's Finest
                </motion.span>
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-xl text-muted-foreground font-light">
              Explore our properties in the most sought-after neighborhoods
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Satellite",
                image: "https://images.unsplash.com/photo-1592595896551-12b371d546d5?q=80&w=1170&auto=format&fit=crop",
                properties: 12,
              },
              {
                name: "Bopal",
                image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=500&auto=format&fit=crop",
                properties: 8,
              },
              {
                name: "Prahlad Nagar",
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500&auto=format&fit=crop",
                properties: 15,
              },
              {
                name: "Navrangpura",
                image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=500&auto=format&fit=crop",
                properties: 10,
              },
            ].map((location, index) => (
              <motion.div
                key={index}
                className="group relative h-[400px] overflow-hidden rounded-2xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Image
                  src={location.image || "/placeholder.svg"}
                  alt={location.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-bold text-white font-heading mb-2">{location.name}</h3>
                  <p className="text-sm text-[#ddd9ce]/80 uppercase tracking-widest font-semibold">{location.properties} Locations</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Client Reviews */}
      <TestimonialSection />

      {/* Awards & Recognition */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <motion.div
              className="inline-block mb-3 px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              RECOGNITION
            </motion.div>
            <motion.h2
              className="mb-3 text-3xl font-bold tracking-tight md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Awards & Recognition
            </motion.h2>
            <motion.p
              className="mx-auto max-w-2xl text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Our commitment to excellence has been recognized by industry leaders
            </motion.p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                award: "Best Luxury Developer",
                year: "2023",
                organization: "Ahmedabad Real Estate Awards",
              },
              {
                award: "Sustainable Building Excellence",
                year: "2022",
                organization: "Green Building Council",
              },
              {
                award: "Customer Satisfaction",
                year: "2023",
                organization: "Property Buyers Choice",
              },
              {
                award: "Architectural Innovation",
                year: "2021",
                organization: "Design Excellence Awards",
              },
            ].map((award, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-sm border border-muted"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{
                  y: -5,
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                }}
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold">{award.award}</h3>
                <Badge className="my-2">{award.year}</Badge>
                <p className="text-sm text-muted-foreground">{award.organization}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <RevealSection className="bg-[#3c2415] text-[#ddd9ce] py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center gap-12">
            <div className="space-y-6 max-w-3xl">
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter font-heading leading-tight italic">
                Ready to Find Your <br />
                Masterpiece?
              </h2>
              <p className="text-xl text-[#ddd9ce]/70 font-light leading-relaxed">
                Our advisors are ready to guide you through the most exclusive collection of properties in Ahmedabad.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Button asChild size="lg" className="bg-[#ddd9ce] text-[#3c2415] hover:bg-white px-12 py-8 text-lg font-bold uppercase tracking-widest h-auto transition-all hover:scale-105 active:scale-95">
                <Link href="/contact" className="flex items-center gap-3">
                  <Phone className="h-5 w-5" />
                  Request Callback
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent border-[#ddd9ce]/20 text-[#ddd9ce] hover:bg-white/5 px-12 py-8 text-lg font-bold uppercase tracking-widest h-auto"
              >
                <Link href="/virtual-tour" className="flex items-center gap-3">
                  <Building className="h-5 w-5" />
                  View Portfolio
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  )
}
