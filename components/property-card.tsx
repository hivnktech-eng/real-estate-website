"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Bath, BedDouble, Heart, Maximize2, Navigation, Eye, X, ChevronLeft, ChevronRight, Share2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useFavorites } from "@/hooks/use-favorites"

interface PropertyCardProps {
  property: {
    id: string
    title: string
    description: string
    price: number
    location: string
    type: string
    bedrooms: number
    bathrooms: number
    area: number
    image: string
    isNew?: boolean
    inspirationGallery?: string[]
  }
  variant?: "default" | "compact"
  index?: number
}

export function PropertyCard({ property, variant = "default", index = 0 }: PropertyCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [showGallery, setShowGallery] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const { toggleFavorite, isFavorite } = useFavorites()
  const [isShared, setIsShared] = useState(false)

  // Default inspiration gallery if not provided
  const inspirationImages = property.inspirationGallery || [
    property.image,
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800&auto=format&fit=crop",
  ]

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(property.id)
  }

  const handleShareClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    // In a real app, this would use the Web Share API or copy to clipboard
    setIsShared(true)
    setTimeout(() => setIsShared(false), 2000)
  }

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lac`
    } else {
      return `₹${price.toLocaleString()}`
    }
  }

  const nextGalleryImage = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setGalleryIndex((prev) => (prev + 1) % inspirationImages.length)
  }

  const prevGalleryImage = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setGalleryIndex((prev) => (prev - 1 + inspirationImages.length) % inspirationImages.length)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="h-full"
    >
      <Card
        className="overflow-hidden transition-all duration-700 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] group h-full glass-card rounded-2xl border-white/5"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative h-[200px] sm:h-[280px] w-full overflow-hidden">
          <AnimatePresence>
            {showGallery ? (
              <motion.div
                key="gallery"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-10"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={inspirationImages[galleryIndex] || "/placeholder.svg"}
                    alt={`Property inspiration ${galleryIndex + 1}`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60"></div>

                  <div className="absolute top-2 right-2 flex gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 rounded-full bg-white/80 text-foreground backdrop-blur-sm hover:bg-white"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setShowGallery(false)
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
                    {inspirationImages.map((_, idx) => (
                      <button
                        key={idx}
                        className={`h-2 rounded-full transition-all ${
                          idx === galleryIndex ? "bg-gold w-6" : "bg-white/60 w-2 hover:bg-white"
                        }`}
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          setGalleryIndex(idx)
                        }}
                      />
                    ))}
                  </div>

                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-white/80 text-foreground backdrop-blur-sm hover:bg-white"
                    onClick={prevGalleryImage}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>

                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-white/80 text-foreground backdrop-blur-sm hover:bg-white"
                    onClick={nextGalleryImage}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>

                  <div className="absolute bottom-12 left-4 right-4 text-center">
                    <span className="rounded-full bg-black/50 px-3 py-1 text-sm text-white backdrop-blur-sm">
                      Inspiration Gallery {galleryIndex + 1}/{inspirationImages.length}
                    </span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="main-image"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0"
              >
                <Image
                  src={property.image || "/placeholder.svg"}
                  alt={property.title}
                  fill
                  className="object-cover transition-transform duration-1000 ease-[0.23,1,0.32,1]"
                  style={{
                    transform: isHovered ? "scale(1.1)" : "scale(1)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3c2415]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.div>
            )}
          </AnimatePresence>

          {property.isNew && (
            <Badge className="absolute left-4 top-4 bg-gold hover:bg-gold/90 z-20 text-white" variant="secondary">
              New
            </Badge>
          )}

          <div className="absolute right-4 top-4 z-20 flex gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full bg-white/80 text-foreground backdrop-blur-sm transition-all hover:bg-white"
                    onClick={handleFavoriteClick}
                  >
                    <Heart
                      className={`h-4 w-4 ${isFavorite(property.id) ? "fill-gold text-gold" : ""} transition-colors`}
                    />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="glass-card">
                  <p>{isFavorite(property.id) ? "Remove from favorites" : "Add to favorites"}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full bg-white/80 text-foreground backdrop-blur-sm transition-all hover:bg-white"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      setShowGallery(!showGallery)
                    }}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="glass-card">
                  <p>View inspiration gallery</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full bg-white/80 text-foreground backdrop-blur-sm transition-all hover:bg-white"
                    onClick={handleShareClick}
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent className="glass-card">
                  <p>{isShared ? "Link copied!" : "Share property"}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  className="w-full bg-[#ddd9ce] hover:bg-white text-[#3c2415] py-6 font-bold uppercase tracking-widest transition-all"
                  onClick={(e) => e.stopPropagation()}
                >
                  Quick View
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] glass-card max-h-[90vh] overflow-auto">
                <div className="grid gap-4">
                  <div className="relative aspect-video overflow-hidden rounded-lg">
                    <Image
                      src={property.image || "/placeholder.svg"}
                      alt={property.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold">{property.title}</h3>
                    <p className="flex items-center gap-1 text-muted-foreground">
                      <Navigation className="h-3.5 w-3.5" />
                      {property.location}
                    </p>
                    <p className="mt-2 text-lg font-bold text-gold">{formatPrice(property.price)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <BedDouble className="h-4 w-4 text-gold" />
                      <span className="text-sm">{property.bedrooms} Beds</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="h-4 w-4 text-gold" />
                      <span className="text-sm">{property.bathrooms} Baths</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Maximize2 className="h-4 w-4 text-gold" />
                      <span className="text-sm">{property.area} sq ft</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{property.description}</p>
                  <div className="flex justify-between">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-gold/20 hover:text-gold hover:border-gold"
                    >
                      <Link href={`/properties/${property.id}`}>View Details</Link>
                    </Button>
                    <Button asChild size="sm" className="bg-gold hover:bg-gold/90 text-white">
                      <Link href={`/virtual-tour?property=${property.id}`}>Virtual Tour</Link>
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <CardHeader className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="line-clamp-1 text-lg sm:text-xl font-heading">{property.title}</CardTitle>
              <CardDescription className="flex items-center gap-1 mt-1">
                <Navigation className="h-3.5 w-3.5" />
                {property.location}
              </CardDescription>
            </div>
            <div className="text-right">
              <motion.span
                className="text-base sm:text-lg font-bold text-gold"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
              >
                {formatPrice(property.price)}
              </motion.span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 pt-0">
          <p className="line-clamp-2 text-sm text-muted-foreground">{property.description}</p>
          <div className="mt-4 flex items-center justify-between">
            <motion.div className="flex items-center gap-1" whileHover={{ scale: 1.05, color: "hsl(var(--gold))" }}>
              <BedDouble className="h-4 w-4 text-gold" />
              <span className="text-sm">{property.bedrooms} Beds</span>
            </motion.div>
            <motion.div className="flex items-center gap-1" whileHover={{ scale: 1.05, color: "hsl(var(--gold))" }}>
              <Bath className="h-4 w-4 text-gold" />
              <span className="text-sm">{property.bathrooms} Baths</span>
            </motion.div>
            <motion.div className="flex items-center gap-1" whileHover={{ scale: 1.05, color: "hsl(var(--gold))" }}>
              <Maximize2 className="h-4 w-4 text-gold" />
              <span className="text-sm">{property.area} sq ft</span>
            </motion.div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-between p-4 pt-0">
          <Button asChild variant="outline" size="sm" className="group border-gold/20 hover:border-gold">
            <Link href={`/properties/${property.id}`} className="flex items-center gap-1">
              <span className="group-hover:text-gold transition-colors">View Details</span>
              <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold" />
            </Link>
          </Button>
          <Button asChild size="sm" className="bg-gold hover:bg-gold/90 text-white">
            <Link href={`/contact?property=${property.id}`}>Inquire Now</Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
