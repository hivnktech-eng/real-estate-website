"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { PropertyCard } from "@/components/property-card"
import { Filter } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const featuredProperties = [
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
]

export function FeaturedProperties() {
  const [filter, setFilter] = useState("all")
  const [sortBy, setSortBy] = useState("featured")

  const filteredProperties = featuredProperties.filter((property) => {
    if (filter === "all") return true
    if (filter === "new" && property.isNew) return true
    return property.type === filter
  })

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price
    if (sortBy === "price-high") return b.price - a.price
    if (sortBy === "newest") return a.isNew && !b.isNew ? -1 : !a.isNew && b.isNew ? 1 : 0
    return 0 // featured
  })

  return (
    <div className="space-y-6">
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
            variant={filter === "new" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("new")}
            className="text-sm"
          >
            New Listings
          </Button>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              <span>Sort: {sortBy.replace("-", " ").replace(/^\w/, (c) => c.toUpperCase())}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setSortBy("featured")}>Featured</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("price-low")}>Price: Low to High</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("price-high")}>Price: High to Low</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy("newest")}>Newest First</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {sortedProperties.map((property, index) => (
          <PropertyCard key={property.id} property={property} index={index} />
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="mb-4 text-lg font-medium">No properties found matching your criteria</p>
            <Button onClick={() => setFilter("all")}>View All Properties</Button>
          </motion.div>
        </div>
      )}
    </div>
  )
}
