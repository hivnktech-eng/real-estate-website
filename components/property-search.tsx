"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"

export function PropertySearch() {
  const router = useRouter()
  const [propertyType, setPropertyType] = useState("all")
  const [location, setLocation] = useState("all")
  const [priceRange, setPriceRange] = useState([0])
  const [bedrooms, setBedrooms] = useState("any")

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price * 10000)
  }

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (propertyType !== "all") params.append("type", propertyType)
    if (location !== "all") params.append("location", location)
    if (priceRange[0] > 0) params.append("price", (priceRange[0] * 10000).toString())
    if (bedrooms !== "any") params.append("bedrooms", bedrooms)

    router.push(`/properties?${params.toString()}`)
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Find Your Perfect Property</CardTitle>
        <CardDescription>Use the filters below to narrow your search</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-4">
          <div className="space-y-2">
            <label htmlFor="property-type" className="text-sm font-medium">
              Property Type
            </label>
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger id="property-type">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="house">House</SelectItem>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="condo">Condo</SelectItem>
                <SelectItem value="townhouse">Townhouse</SelectItem>
                <SelectItem value="commercial">Commercial</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label htmlFor="location" className="text-sm font-medium">
              Location
            </label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger id="location">
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="downtown">Downtown</SelectItem>
                <SelectItem value="suburban">Suburban</SelectItem>
                <SelectItem value="beachfront">Beachfront</SelectItem>
                <SelectItem value="countryside">Countryside</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label htmlFor="bedrooms" className="text-sm font-medium">
              Bedrooms
            </label>
            <Select value={bedrooms} onValueChange={setBedrooms}>
              <SelectTrigger id="bedrooms">
                <SelectValue placeholder="Select bedrooms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
                <SelectItem value="4">4+</SelectItem>
                <SelectItem value="5">5+</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="price-range" className="text-sm font-medium">
                Price Range
              </label>
              <span className="text-sm text-muted-foreground">{formatPrice(priceRange[0])}</span>
            </div>
            <Slider id="price-range" min={0} max={300} step={5} value={priceRange} onValueChange={setPriceRange} />
          </div>
        </div>
        <Button onClick={handleSearch} className="mt-6 w-full">
          <Search className="mr-2 h-4 w-4" />
          Search Properties
        </Button>
      </CardContent>
    </Card>
  )
}
