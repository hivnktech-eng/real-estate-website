"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PropertyVirtualTour } from "@/components/property-virtual-tour"
import { PropertyWalkthrough } from "@/components/property-walkthrough"

function VirtualTourContent() {
  const searchParams = useSearchParams()
  const propertyId = searchParams.get("property") || "default"
  const mode = searchParams.get("mode") || "tour"

  return (
    <div className="container mx-auto px-4 py-8">
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link href={`/properties/${propertyId}`} className="flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" />
          Back to Property
        </Link>
      </Button>

      <h1 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">Virtual Experience</h1>

      <Tabs defaultValue={mode} className="mb-8">
        <TabsList>
          <TabsTrigger value="tour">3D Virtual Tour</TabsTrigger>
          <TabsTrigger value="walkthrough">Interactive Walkthrough</TabsTrigger>
        </TabsList>
        <TabsContent value="tour">
          <PropertyVirtualTour propertyId={propertyId} />
        </TabsContent>
        <TabsContent value="walkthrough">
          <PropertyWalkthrough propertyId={propertyId} />
        </TabsContent>
      </Tabs>

      <div className="grid gap-6 lg:grid-cols-[3fr_1fr]">
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-bold">About This Virtual Experience</h2>
          <p className="mb-4 text-muted-foreground">
            Explore this property in immersive 3D with our state-of-the-art virtual tour technology. Navigate through
            each room, view detailed measurements, and get a real sense of the space before visiting in person.
          </p>
          <div className="space-y-2">
            <h3 className="font-medium">Features:</h3>
            <ul className="list-inside list-disc space-y-1 text-muted-foreground">
              <li>Fully interactive 3D environment</li>
              <li>Accurate room measurements and dimensions</li>
              <li>Detailed floor plans with room labels</li>
              <li>360° panoramic views of each room</li>
              <li>Realistic lighting and textures</li>
              <li>Mobile and desktop compatible</li>
            </ul>
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-medium">Navigation Tips</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <strong>Click and drag</strong> to look around
              </li>
              <li>
                <strong>Double-click</strong> to move to a location
              </li>
              <li>
                <strong>Scroll</strong> to zoom in and out
              </li>
              <li>
                <strong>Use arrow keys</strong> for keyboard navigation
              </li>
              <li>
                <strong>Click measurement icons</strong> to view dimensions
              </li>
            </ul>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-medium">Need Help?</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Having trouble with the virtual tour? Our team is here to help.
            </p>
            <Button className="w-full">Contact Support</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function VirtualTourPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#3c2415]">
          <div className="text-center">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#ddd9ce] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
            <p className="mt-4 text-[#ddd9ce] text-lg">Loading virtual tour...</p>
          </div>
        </div>
      }
    >
      <VirtualTourContent />
    </Suspense>
  )
}
