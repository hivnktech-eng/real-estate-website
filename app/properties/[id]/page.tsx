import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Bath, BedDouble, Calendar, Check, Maximize2, Navigation } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PropertyGallery } from "@/components/property-gallery"
import { PropertyMeasurements } from "@/components/property-measurements"
import { PropertySpecifications } from "@/components/property-specifications"

// In a real app, this would fetch data from an API based on the ID
const getPropertyData = (id: string) => {
  return {
    id,
    title: "Luxury Villa with Ocean View",
    description:
      "This stunning 4-bedroom villa offers panoramic ocean views and modern amenities. Featuring an open floor plan, gourmet kitchen, and spacious outdoor living areas, this property is perfect for those seeking luxury coastal living. The property includes a private pool, landscaped gardens, and direct beach access.",
    price: 1250000,
    location: "123 Oceanfront Drive, Beachfront",
    type: "house",
    bedrooms: 4,
    bathrooms: 3,
    area: 3200,
    lotSize: 0.5,
    yearBuilt: 2022,
    images: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    features: [
      "Ocean View",
      "Private Pool",
      "Gourmet Kitchen",
      "Smart Home System",
      "Home Theater",
      "Wine Cellar",
      "Outdoor Kitchen",
      "Landscaped Gardens",
    ],
    isNew: true,
  }
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = getPropertyData(params.id)

  return (
    <div className="container mx-auto px-4 py-8">
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link href="/properties" className="flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" />
          Back to Properties
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="mb-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{property.title}</h1>
                <div className="mt-2 flex items-center gap-1 text-muted-foreground">
                  <Navigation className="h-4 w-4" />
                  <span>{property.location}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">${property.price.toLocaleString()}</div>
                {property.isNew && (
                  <Badge className="mt-1" variant="secondary">
                    New
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <PropertyGallery images={property.images} />

          <Tabs defaultValue="overview" className="mt-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="measurements">Measurements</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-4">
              <div className="space-y-4">
                <p className="text-muted-foreground">{property.description}</p>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-4">
                      <BedDouble className="mb-2 h-5 w-5 text-primary" />
                      <span className="text-sm font-medium">{property.bedrooms} Bedrooms</span>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-4">
                      <Bath className="mb-2 h-5 w-5 text-primary" />
                      <span className="text-sm font-medium">{property.bathrooms} Bathrooms</span>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-4">
                      <Maximize2 className="mb-2 h-5 w-5 text-primary" />
                      <span className="text-sm font-medium">{property.area} sq ft</span>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-4">
                      <Calendar className="mb-2 h-5 w-5 text-primary" />
                      <span className="text-sm font-medium">Built {property.yearBuilt}</span>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="specifications" className="mt-4">
              <PropertySpecifications property={property} />
            </TabsContent>
            <TabsContent value="measurements" className="mt-4">
              <PropertyMeasurements />
            </TabsContent>
            <TabsContent value="features" className="mt-4">
              <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                {property.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-xl font-bold">Schedule a Viewing</h3>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="w-full">
                    In Person
                  </Button>
                  <Button variant="outline" className="w-full">
                    Virtual
                  </Button>
                </div>
                <Button className="w-full">Book Appointment</Button>
                <Separator />
                <Button variant="outline" className="w-full">
                  Request Information
                </Button>
                <Button variant="secondary" className="w-full">
                  Download Brochure
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-xl font-bold">Virtual Experience</h3>
              <div className="grid gap-4">
                <Button asChild className="w-full">
                  <Link href={`/virtual-tour?property=${property.id}`}>3D Virtual Tour</Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/virtual-tour?property=${property.id}&mode=walkthrough`}>Interactive Walkthrough</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-xl font-bold">Similar Properties</h3>
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="flex gap-4">
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                      <Image
                        src="/placeholder.svg?height=200&width=200"
                        alt="Similar property"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-medium">Modern {i === 1 ? "Beachfront" : "Downtown"} Property</h4>
                      <p className="text-sm text-muted-foreground">
                        {i === 1 ? "3 bed, 2 bath" : "2 bed, 2 bath"} • ${(i === 1 ? 950000 : 750000).toLocaleString()}
                      </p>
                      <Link href={`/properties/similar-${i}`} className="text-sm text-primary hover:underline">
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
