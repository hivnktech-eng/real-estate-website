"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Grid, List, Filter, Search, X, Heart, Navigation, BedDouble, Bath, Maximize2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { PropertyCard } from "@/components/property-card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Sample property data - in a real app, this would come from an API
const properties = [
  {
    id: "prop1",
    title: "Luxury Villa in Satellite",
    description: "Spacious 4-bedroom villa with panoramic views and modern amenities in Ahmedabad's premium locality",
    price: 12500000,
    location: "Satellite, Ahmedabad",
    type: "house",
    bedrooms: 4,
    bathrooms: 3,
    area: 3200,
    image: "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?q=80&w=800&auto=format&fit=crop",
    isNew: true,
    inspirationGallery: [
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "prop2",
    title: "Modern Apartment in Navrangpura",
    description: "Stylish 2-bedroom apartment in the heart of the city with premium finishes and amenities",
    price: 6500000,
    location: "Navrangpura, Ahmedabad",
    type: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
    isNew: false,
    inspirationGallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "prop3",
    title: "Family Home in Bopal",
    description: "Comfortable 3-bedroom home in a quiet neighborhood with a spacious backyard and garden",
    price: 8500000,
    location: "Bopal, Ahmedabad",
    type: "house",
    bedrooms: 3,
    bathrooms: 2.5,
    area: 2400,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop",
    isNew: true,
    inspirationGallery: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "prop4",
    title: "Luxury Penthouse in Prahlad Nagar",
    description: "Exclusive 3-bedroom penthouse with private terrace and city skyline views",
    price: 18500000,
    location: "Prahlad Nagar, Ahmedabad",
    type: "penthouse",
    bedrooms: 3,
    bathrooms: 3.5,
    area: 2800,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop",
    isNew: false,
    inspirationGallery: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "prop5",
    title: "Countryside Villa in Thaltej",
    description: "Charming 4-bedroom house with large garden and mountain views",
    price: 9200000,
    location: "Thaltej, Ahmedabad",
    type: "house",
    bedrooms: 4,
    bathrooms: 3,
    area: 3600,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop",
    isNew: false,
    inspirationGallery: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "prop6",
    title: "Beachside Condo in Vastrapur",
    description: "Modern 2-bedroom condo steps away from the lake with beautiful views",
    price: 7800000,
    location: "Vastrapur, Ahmedabad",
    type: "condo",
    bedrooms: 2,
    bathrooms: 2,
    area: 1500,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
    isNew: true,
    inspirationGallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    ],
  },
]

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price)
}

const isFavorite = (propertyId: string) => {
  // Replace with your actual logic to check if the property is a favorite
  return false
}

export function PropertyGrid() {
  const [viewMode, setViewMode] = useState("grid")
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filter, setFilter] = useState("all")
  const [sortBy, setSortBy] = useState("featured")
  const [filteredProperties, setFilteredProperties] = useState(properties)

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  // Filter and sort properties
  useEffect(() => {
    let result = [...properties]

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      result = result.filter(
        (property) =>
          property.title.toLowerCase().includes(term) ||
          property.location.toLowerCase().includes(term) ||
          property.description.toLowerCase().includes(term),
      )
    }

    // Apply type filter
    if (filter !== "all") {
      if (filter === "new") {
        result = result.filter((property) => property.isNew)
      } else {
        result = result.filter((property) => property.type === filter)
      }
    }

    // Apply sorting
    result.sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price
      if (sortBy === "price-high") return b.price - a.price
      if (sortBy === "newest") return a.isNew ? -1 : b.isNew ? 1 : 0
      return 0 // featured
    })

    setFilteredProperties(result)
  }, [searchTerm, filter, sortBy])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
  }

  const clearSearch = () => {
    setSearchTerm("")
  }

  return (
    <div>
      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search properties by name, location, or features..."
            className="pl-10 pr-10"
            value={searchTerm}
            onChange={handleSearch}
          />
          {searchTerm && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 rounded-full"
              onClick={clearSearch}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
              className="text-sm"
            >
              All Properties
            </Button>
            <Button
              variant={filter === "house" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("house")}
              className="text-sm"
            >
              Houses
            </Button>
            <Button
              variant={filter === "apartment" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("apartment")}
              className="text-sm"
            >
              Apartments
            </Button>
            <Button
              variant={filter === "condo" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("condo")}
              className="text-sm"
            >
              Condos
            </Button>
            <Button
              variant={filter === "penthouse" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("penthouse")}
              className="text-sm"
            >
              Penthouses
            </Button>
            <Button
              variant={filter === "new" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("new")}
              className="text-sm"
            >
              New Listings
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Filter className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    Sort: {sortBy.replace("-", " ").replace(/^\w/, (c) => c.toUpperCase())}
                  </span>
                  <span className="sm:hidden">Sort</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setSortBy("featured")}>Featured</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("price-low")}>Price: Low to High</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("price-high")}>Price: High to Low</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("newest")}>Newest First</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <ToggleGroup type="single" value={viewMode} onValueChange={(value) => value && setViewMode(value)}>
              <ToggleGroupItem value="grid" aria-label="Grid view">
                <Grid className="h-4 w-4" />
              </ToggleGroupItem>
              <ToggleGroupItem value="list" aria-label="List view">
                <List className="h-4 w-4" />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredProperties.length} {filteredProperties.length === 1 ? "property" : "properties"}
          {searchTerm && <span> for "{searchTerm}"</span>}
          {filter !== "all" && <span> in {filter === "new" ? "new listings" : filter + "s"}</span>}
        </p>
      </div>

      {isLoading ? (
        viewMode === "grid" ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-video w-full rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-20 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col md:flex-row gap-4">
                <Skeleton className="h-[250px] w-full md:h-auto md:w-[350px] rounded-xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-20 w-full" />
                  <div className="flex gap-2 pt-2">
                    <Skeleton className="h-9 w-24" />
                    <Skeleton className="h-9 w-24" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : filteredProperties.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center py-12 text-center"
        >
          <p className="mb-4 text-lg font-medium">No properties found matching your criteria</p>
          <p className="mb-6 text-muted-foreground">
            Try adjusting your search or filters to find what you're looking for
          </p>
          <Button
            onClick={() => {
              setSearchTerm("")
              setFilter("all")
            }}
          >
            Reset Filters
          </Button>
        </motion.div>
      ) : viewMode === "grid" ? (
        <AnimatePresence>
          <motion.div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
              hidden: {},
            }}
          >
            {filteredProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      ) : (
        <AnimatePresence>
          <motion.div
            className="space-y-6"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
              hidden: {},
            }}
          >
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg group">
                  <div className="flex flex-col md:flex-row">
                    <div className="relative h-[250px] w-full md:h-auto md:w-[350px]">
                      <Image
                        src={property.image || "/placeholder.svg"}
                        alt={property.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {property.isNew && (
                        <Badge className="absolute left-4 top-4 bg-primary hover:bg-primary/90" variant="secondary">
                          New
                        </Badge>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-4 top-4 rounded-full bg-white/80 p-2 text-foreground backdrop-blur-sm transition-all hover:bg-white"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Heart className={`h-5 w-5 ${isFavorite(property.id) ? "fill-red-500 text-red-500" : ""}`} />
                      </Button>
                    </div>
                    <div className="flex flex-1 flex-col">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-xl">{property.title}</CardTitle>
                            <CardDescription className="flex items-center gap-1 mt-1">
                              <Navigation className="h-3.5 w-3.5" />
                              {property.location}
                            </CardDescription>
                          </div>
                          <div className="text-right">
                            <span className="text-lg font-bold text-primary">{formatPrice(property.price)}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{property.description}</p>
                        <div className="mt-4 flex items-center gap-6">
                          <div className="flex items-center gap-1">
                            <BedDouble className="h-4 w-4 text-primary" />
                            <span className="text-sm">{property.bedrooms} Beds</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Bath className="h-4 w-4 text-primary" />
                            <span className="text-sm">{property.bathrooms} Baths</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Maximize2 className="h-4 w-4 text-primary" />
                            <span className="text-sm">{property.area} sq ft</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-end gap-2 mt-auto">
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/properties/${property.id}`}>View Details</Link>
                        </Button>
                        <Button asChild size="sm">
                          <Link href={`/virtual-tour?property=${property.id}`}>Virtual Tour</Link>
                        </Button>
                        <Button asChild size="sm" variant="secondary">
                          <Link href={`/contact?property=${property.id}`}>Inquire Now</Link>
                        </Button>
                      </CardFooter>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  )
}
