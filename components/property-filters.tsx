"use client"

import { Suspense, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"

function PropertyFiltersContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [priceRange, setPriceRange] = useState([0])
  const [propertyTypes, setPropertyTypes] = useState<string[]>([])
  const [bedrooms, setBedrooms] = useState<string>("")
  const [features, setFeatures] = useState<string[]>([])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price * 10000)
  }

  const handlePropertyTypeChange = (type: string) => {
    setPropertyTypes((prev) => {
      if (prev.includes(type)) {
        return prev.filter((t) => t !== type)
      } else {
        return [...prev, type]
      }
    })
  }

  const handleFeatureChange = (feature: string) => {
    setFeatures((prev) => {
      if (prev.includes(feature)) {
        return prev.filter((f) => f !== feature)
      } else {
        return [...prev, feature]
      }
    })
  }

  const handleApplyFilters = () => {
    const params = new URLSearchParams(searchParams.toString())

    // Update price
    if (priceRange[0] > 0) {
      params.set("price", (priceRange[0] * 10000).toString())
    } else {
      params.delete("price")
    }

    // Update property types
    if (propertyTypes.length > 0) {
      params.set("types", propertyTypes.join(","))
    } else {
      params.delete("types")
    }

    // Update bedrooms
    if (bedrooms) {
      params.set("bedrooms", bedrooms)
    } else {
      params.delete("bedrooms")
    }

    // Update features
    if (features.length > 0) {
      params.set("features", features.join(","))
    } else {
      params.delete("features")
    }

    router.push(`/properties?${params.toString()}`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filter Properties</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="search">Search</Label>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input id="search" type="text" placeholder="Search properties..." className="pl-8" />
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Price Range</Label>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Min</span>
              <span className="text-sm font-medium">{formatPrice(priceRange[0])}</span>
            </div>
            <Slider min={0} max={300} step={5} value={priceRange} onValueChange={setPriceRange} />
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Property Type</Label>
            <div className="grid gap-2">
              {["House", "Apartment", "Condo", "Townhouse", "Commercial"].map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={`type-${type.toLowerCase()}`}
                    checked={propertyTypes.includes(type.toLowerCase())}
                    onCheckedChange={() => handlePropertyTypeChange(type.toLowerCase())}
                  />
                  <label
                    htmlFor={`type-${type.toLowerCase()}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {type}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Bedrooms</Label>
            <RadioGroup value={bedrooms} onValueChange={setBedrooms}>
              {["Any", "1+", "2+", "3+", "4+", "5+"].map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.toLowerCase()} id={`bedrooms-${option.toLowerCase()}`} />
                  <Label htmlFor={`bedrooms-${option.toLowerCase()}`}>{option}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Features</Label>
            <div className="grid gap-2">
              {["Swimming Pool", "Garden", "Garage", "Air Conditioning", "Balcony", "Smart Home"].map((feature) => (
                <div key={feature} className="flex items-center space-x-2">
                  <Checkbox
                    id={`feature-${feature.toLowerCase().replace(/\s+/g, "-")}`}
                    checked={features.includes(feature.toLowerCase())}
                    onCheckedChange={() => handleFeatureChange(feature.toLowerCase())}
                  />
                  <label
                    htmlFor={`feature-${feature.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {feature}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <Button onClick={handleApplyFilters} className="w-full">
            Apply Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function PropertyFilters() {
  return (
    <Suspense
      fallback={
        <Card>
          <CardHeader>
            <CardTitle>Filter Properties</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">Loading filters...</div>
          </CardContent>
        </Card>
      }
    >
      <PropertyFiltersContent />
    </Suspense>
  )
}
