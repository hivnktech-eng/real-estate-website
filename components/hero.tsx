"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { Building, MousePointer2 } from "lucide-react"

import { Button } from "@/components/ui/button"

// High-quality images from Unsplash
const heroImages = [
  {
    url: "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?q=80&w=1920&auto=format&fit=crop",
    title: "Luxury Villas",
    subtitle: "Exclusive living spaces in prime locations",
    location: "Satellite, Ahmedabad",
  },
  {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop",
    title: "Modern Apartments",
    subtitle: "Contemporary designs with premium amenities",
    location: "Navrangpura, Ahmedabad",
  },
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1920&auto=format&fit=crop",
    title: "Premium Penthouses",
    subtitle: "Elevated living with panoramic city views",
    location: "Prahlad Nagar, Ahmedabad",
  },
]

// Featured properties for the interactive showcase
const featuredProperties = [
  {
    id: "prop1",
    title: "Riverside Mansion",
    price: "₹4.5 Cr",
    location: "Thaltej, Ahmedabad",
    bedrooms: 5,
    bathrooms: 6,
    area: "6,500 sq ft",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "prop2",
    title: "Skyline Penthouse",
    price: "₹3.2 Cr",
    location: "Bodakdev, Ahmedabad",
    bedrooms: 4,
    bathrooms: 4.5,
    area: "4,200 sq ft",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "prop3",
    title: "Garden Villa",
    price: "₹2.8 Cr",
    location: "Bopal, Ahmedabad",
    bedrooms: 4,
    bathrooms: 3,
    area: "3,800 sq ft",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=600&auto=format&fit=crop",
  },
]

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2])
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, 100])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  return (
    <section className="relative h-[200vh] lg:h-[150vh]" ref={containerRef}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ scale: bgScale }}>
          <Image
            src={heroImages[0].url || "/placeholder.svg"}
            alt="Luxury property"
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#3c2415]/80 via-transparent to-background"></div>
        </motion.div>

        {/* Cinematic Scroll Content */}
        <motion.div 
          className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4"
          style={{ opacity, scale, y: textY }}
        >
          <div className="max-w-4xl space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-effect border border-white/10"
            >
              <div className="h-2 w-2 rounded-full bg-[#ddd9ce] animate-pulse" />
              <span className="text-sm font-medium tracking-widest uppercase text-[#ddd9ce]">
                The Pinnacle of Luxury
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-9xl font-heading font-bold text-[#ddd9ce] leading-none tracking-tighter">
              Priveda <br />
              Estates
            </h1>

            <div className="pt-8">
              <Button size="lg" className="bg-[#ddd9ce] text-[#3c2415] hover:bg-white px-12 py-8 text-lg font-medium tracking-tight h-auto transition-transform hover:scale-105 active:scale-95">
                Explore The Collection
              </Button>
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <span className="text-[#ddd9ce]/40 text-xs tracking-[0.3em] uppercase rotate-90 origin-left translate-x-3 mb-12">
              Scroll to explore
            </span>
            <div className="w-[1px] h-24 bg-gradient-to-b from-[#ddd9ce] to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Transitional Spacer for push effect */}
      <div className="h-screen" />
    </section>
  )
}
