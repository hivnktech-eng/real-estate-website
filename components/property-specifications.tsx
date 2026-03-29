import { Separator } from "@/components/ui/separator"

interface PropertySpecificationsProps {
  property: {
    bedrooms: number
    bathrooms: number
    area: number
    lotSize: number
    yearBuilt: number
    type: string
  }
}

export function PropertySpecifications({ property }: PropertySpecificationsProps) {
  const specifications = [
    { label: "Property Type", value: property.type.charAt(0).toUpperCase() + property.type.slice(1) },
    { label: "Bedrooms", value: property.bedrooms },
    { label: "Bathrooms", value: property.bathrooms },
    { label: "Interior Area", value: `${property.area} sq ft` },
    { label: "Lot Size", value: `${property.lotSize} acres` },
    { label: "Year Built", value: property.yearBuilt },
    { label: "Garage", value: "2 Cars" },
    { label: "Heating", value: "Central" },
    { label: "Cooling", value: "Central A/C" },
    { label: "Water", value: "Municipal" },
    { label: "Sewer", value: "Municipal" },
    { label: "Internet", value: "Fiber Optic" },
    { label: "Roof", value: "Tile" },
    { label: "Foundation", value: "Concrete" },
    { label: "Floors", value: "Hardwood, Tile" },
    { label: "Windows", value: "Double Pane" },
    { label: "Energy Rating", value: "A+" },
    { label: "Construction", value: "Concrete, Steel" },
  ]

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {specifications.map((spec, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{spec.label}</span>
              <span className="font-medium">{spec.value}</span>
            </div>
            <Separator />
          </div>
        ))}
      </div>
    </div>
  )
}
