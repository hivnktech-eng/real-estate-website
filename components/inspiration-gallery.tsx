"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const inspirationImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
    title: "Modern Living Room",
    category: "Interior",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800&auto=format&fit=crop",
    title: "Luxury Villa Exterior",
    category: "Exterior",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
    title: "Contemporary Kitchen",
    category: "Interior",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    title: "Poolside Retreat",
    category: "Exterior",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=800&auto=format&fit=crop",
    title: "Elegant Bathroom",
    category: "Interior",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1600047509782-20d39509f26d?q=80&w=800&auto=format&fit=crop",
    title: "Modern Facade",
    category: "Exterior",
  },
]

export function InspirationGallery() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [hoveredImage, setHoveredImage] = useState<number | null>(null)

  const categories = ["All", "Interior", "Exterior"]

  const filteredImages =
    activeCategory === "All" ? inspirationImages : inspirationImages.filter((img) => img.category === activeCategory)

  return (
    <div className="space-y-8">
      <div className="flex justify-center space-x-4">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            onClick={() => setActiveCategory(category)}
            className="min-w-[100px]"
          >
            {category}
          </Button>
        ))}
      </div>

      <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" layout>
        {filteredImages.map((image) => (
          <motion.div
            key={image.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-xl"
            onMouseEnter={() => setHoveredImage(image.id)}
            onMouseLeave={() => setHoveredImage(null)}
          >
            <div className="relative aspect-square">
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-xs font-medium text-primary bg-primary/20 px-2 py-1 rounded-full">
                  {image.category}
                </span>
                <h3 className="text-xl font-bold text-white mt-2">{image.title}</h3>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="flex justify-center mt-8">
        <Button asChild variant="outline" className="group">
          <Link href="/properties" className="flex items-center">
            View All Inspirations
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
