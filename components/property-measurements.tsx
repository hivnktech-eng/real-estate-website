"use client"

import { useState } from "react"
import Image from "next/image"
import { Maximize2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function PropertyMeasurements() {
  const [showMeasurements, setShowMeasurements] = useState(true)

  const floorPlans = [
    { name: "Ground Floor", image: "/placeholder.svg?height=800&width=1200" },
    { name: "First Floor", image: "/placeholder.svg?height=800&width=1200" },
    { name: "Basement", image: "/placeholder.svg?height=800&width=1200" },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Floor Plans & Measurements</h3>
        <Button variant="outline" size="sm" onClick={() => setShowMeasurements(!showMeasurements)}>
          <Maximize2 className="mr-2 h-4 w-4" />
          {showMeasurements ? "Hide" : "Show"} Measurements
        </Button>
      </div>

      <Tabs defaultValue={floorPlans[0].name}>
        <TabsList>
          {floorPlans.map((floor) => (
            <TabsTrigger key={floor.name} value={floor.name}>
              {floor.name}
            </TabsTrigger>
          ))}
        </TabsList>
        {floorPlans.map((floor) => (
          <TabsContent key={floor.name} value={floor.name}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border">
              <Image
                src={floor.image || "/placeholder.svg"}
                alt={`${floor.name} floor plan`}
                fill
                className="object-contain"
              />
              {showMeasurements && (
                <div className="absolute inset-0">
                  {/* Living Room */}
                  <div className="absolute left-[20%] top-[30%] flex h-8 w-32 items-center justify-center rounded-md bg-primary/80 text-xs font-medium text-primary-foreground">
                    Living Room
                    <br />
                    20&apos; x 16&apos;
                  </div>

                  {/* Kitchen */}
                  <div className="absolute left-[60%] top-[30%] flex h-8 w-32 items-center justify-center rounded-md bg-primary/80 text-xs font-medium text-primary-foreground">
                    Kitchen
                    <br />
                    15&apos; x 12&apos;
                  </div>

                  {/* Master Bedroom */}
                  <div className="absolute left-[20%] top-[60%] flex h-8 w-32 items-center justify-center rounded-md bg-primary/80 text-xs font-medium text-primary-foreground">
                    Master Bedroom
                    <br />
                    18&apos; x 14&apos;
                  </div>

                  {/* Bathroom */}
                  <div className="absolute left-[60%] top-[60%] flex h-8 w-32 items-center justify-center rounded-md bg-primary/80 text-xs font-medium text-primary-foreground">
                    Bathroom
                    <br />
                    10&apos; x 8&apos;
                  </div>

                  {/* Horizontal measurement */}
                  <div className="absolute left-[10%] top-[10%] h-0.5 w-[80%] bg-primary">
                    <div className="absolute -top-6 left-0 right-0 text-center text-xs font-medium">60 feet</div>
                  </div>

                  {/* Vertical measurement */}
                  <div className="absolute bottom-[10%] left-[10%] top-[10%] w-0.5 bg-primary">
                    <div className="absolute -left-6 bottom-0 top-0 flex items-center text-xs font-medium">
                      <span className="-rotate-90">40 feet</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              <div className="rounded-md border p-3">
                <div className="text-sm font-medium">Total Area</div>
                <div className="text-lg font-bold">
                  {floor.name === "Ground Floor" ? "1,800" : floor.name === "First Floor" ? "1,400" : "1,000"} sq ft
                </div>
              </div>
              <div className="rounded-md border p-3">
                <div className="text-sm font-medium">Ceiling Height</div>
                <div className="text-lg font-bold">{floor.name === "Basement" ? "8" : "10"} ft</div>
              </div>
              <div className="rounded-md border p-3">
                <div className="text-sm font-medium">Room Count</div>
                <div className="text-lg font-bold">
                  {floor.name === "Ground Floor" ? "5" : floor.name === "First Floor" ? "4" : "3"} rooms
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
